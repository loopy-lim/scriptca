/**
 * scriptc-perf — scriptc 버전 간 성능 기록. 같은 머신에서 두 버전을 교차로(A B · B A) 잰다.
 *
 * 사용법 (cwd = 루트, bun install 된 작업 트리):
 *   bun scripts/scriptc-perf.ts compare --base 0.4.16 --version 0.4.17 [--rounds 2] [--runs 3] [--out-dir tmp/perf]
 *   → <out-dir>/perf-<base>.json · perf-<version>.json · perf.md (markdown 리포트, stdout에도 출력)
 *
 * 라운드마다 순서를 뒤집어 첫 패스가 느려지는 계통 편향을 상쇠하고 버전별로 중앙값을 취한다.
 * 각 단계는 `scriptc-bump.ts <v> --exact` 로 핀·lock을 강제 교체한 뒤 잰다(범위(^) 핀은 lock 의 더 높은
 * 해석을 만족해 다운그레이드가 안 된다).
 *
 * 항목:
 *   compile   — examples/calcium (2.4k줄 TS 코어, build:native) · examples/bench-core (build: native+wasm) 의
 *               cold build(.scriptca/ 삭제 후 scriptca build) N회 중앙값 ms. /usr/bin/time -v 가 있으면 peak RSS.
 *   callPath  — examples/bench-core/scripts/bench-gate.ts — add·ping·repeat·batch ns/call (Bun, 7배치 중앙값)
 *   nodeTiers — examples/bench-core/scripts/bench-node.ts — V8 string tiers. `js:repeat(100)` 은 순수 JS라 버전과
 *               무관한 지터 참조로 쓴다.
 *
 * 공용 러너는 ±10–20% 지터가 있다. 회귀 게이트는 CI의 bench-gate(×2.5)가 따로 맡고 여기는 기록용이다.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const CLI = join(ROOT, 'packages/cli/dist/index.js');
const TIME = '/usr/bin/time';
const BUMP = join(ROOT, 'scripts/scriptc-bump.ts');

const TARGETS = [
  { name: 'calcium build:native (2.4k줄 TS 코어)', cwd: 'examples/calcium', args: ['build', '--target', 'native'] },
  { name: 'bench-core build (native + wasm)', cwd: 'examples/bench-core', args: ['build', '--target', 'both', '--hosts', 'node,bun,browser'] },
];

type CompileRow = { name: string; wallMs: number; rssKb: number | null };
type Named = { name: string; ns: number };
type Measure = {
  label: string;
  platform: string;
  bun: string;
  node: string | null;
  compile: CompileRow[];
  callPath: Record<string, number>;
  nodeTiers: Named[];
};
type Options = { base: string; version: string; rounds: number; runs: number; outDir: string };

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor((s.length - 1) / 2)]!;
}

function flagArg<T extends string>(args: string[], name: string, fallback: T): string {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1]! : fallback;
}

function capture(cmd: string, args: string[], cwd: string): ReturnType<typeof spawnSync> {
  return spawnSync(cmd, args, { cwd, encoding: 'utf8' });
}

function pin(version: string): void {
  const r = spawnSync('bun', [BUMP, version, '--exact'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
  if (r.status !== 0) throw new Error(`scriptc-bump ${version} --exact 실패`);
}

function compileCold(runs: number): CompileRow[] {
  const rows: CompileRow[] = [];
  const hasTime = existsSync(TIME);
  for (const t of TARGETS) {
    const cwd = join(ROOT, t.cwd);
    const walls: number[] = [];
    let rssKb: number | null = null;
    for (let i = 0; i < runs; i++) {
      rmSync(join(cwd, '.scriptca'), { recursive: true, force: true });
      const t0 = process.hrtime.bigint();
      const r = hasTime
        ? capture(TIME, ['-v', 'bun', CLI, ...t.args], cwd)
        : capture('bun', [CLI, ...t.args], cwd);
      walls.push(Number(process.hrtime.bigint() - t0) / 1e6);
      if (r.status !== 0) throw new Error(`${t.name} 빌드 실패 (rc=${r.status}):\n${r.stderr}`);
      const m = r.stderr.match(/Maximum resident set size \(kbytes\): (\d+)/);
      if (m) rssKb = Math.max(rssKb ?? 0, Number(m[1]));
    }
    rows.push({ name: t.name, wallMs: Math.round(median(walls)), rssKb });
  }
  return rows;
}

function callPath(): Record<string, number> {
  const r = capture('bun', ['examples/bench-core/scripts/bench-gate.ts'], ROOT);
  if (!r.stdout.includes('bench-gate')) throw new Error(`bench-gate 실패:\n${r.stderr}`);
  const out: Record<string, number> = {};
  for (const m of r.stdout.matchAll(/^bench-gate \S+\/([\w-]+): (\d+) ns\/call/gm)) out[m[1]!] = Number(m[2]);
  if (!Object.keys(out).length) throw new Error(`bench-gate 출력을 못 읽었다:\n${r.stdout}`);
  return out;
}

function nodeTiers(): { node: string | null; rows: Named[] } {
  const v = spawnSync('node', ['--version'], { encoding: 'utf8' });
  if (v.status !== 0) return { node: null, rows: [] };
  const out = join(tmpdir(), `scriptc-perf-node-${process.pid}.json`);
  const r = capture('node', ['examples/bench-core/scripts/bench-node.ts', '--out', out], ROOT);
  if (r.status !== 0 || !existsSync(out)) throw new Error(`bench-node 실패:\n${r.stderr}`);
  return { node: v.stdout.trim(), rows: (JSON.parse(readFileSync(out, 'utf8')) as { rows: Named[] }).rows };
}

type Sample = { compile: CompileRow[]; callPath: Record<string, number>; nodeTiers: Named[]; node: string | null };

function sample(runs: number): Sample {
  const compile = compileCold(runs);
  const cp = callPath();
  const nt = nodeTiers();
  return { compile, callPath: cp, nodeTiers: nt.rows, node: nt.node };
}

function merge(label: string, samples: Sample[]): Measure {
  const first = samples[0]!;
  return {
    label,
    platform: `${process.platform}-${process.arch}`,
    bun: process.versions.bun ?? '',
    node: first.node,
    compile: first.compile.map((c, i) => ({
      name: c.name,
      wallMs: Math.round(median(samples.map((s) => s.compile[i]!.wallMs))),
      rssKb: samples.some((s) => s.compile[i]!.rssKb)
        ? Math.max(...samples.map((s) => s.compile[i]!.rssKb ?? 0))
        : null,
    })),
    callPath: Object.fromEntries(
      Object.entries(first.callPath).map(([k]) => [k, Math.round(median(samples.map((s) => s.callPath[k]!)))]),
    ),
    nodeTiers: first.nodeTiers.map((r) => ({
      name: r.name,
      ns: Math.round(median(samples.map((s) => s.nodeTiers.find((x) => x.name === r.name)?.ns ?? r.ns))),
    })),
  };
}

function report(a: Measure, b: Measure, rounds: number, runs: number): string {
  const pct = (o: number, n: number): number => (o ? ((n - o) / o) * 100 : 0);
  const delta = (o: number, n: number): string => {
    const p = pct(o, n);
    return `${p >= 0 ? '+' : ''}${p.toFixed(1)}%${p > 25 ? ' ⚠️' : p < -15 ? ' ✅' : ''}`;
  };
  const mb = (kb: number): string => `${Math.round(kb / 1024)} MB`;
  const jsA = a.nodeTiers.find((r) => r.name === 'js:repeat(100)')?.ns;
  const jsB = b.nodeTiers.find((r) => r.name === 'js:repeat(100)')?.ns;
  const L: string[] = [
    `<!-- scriptc-perf ${a.label}→${b.label} -->`,
    `## scriptc 성능 — ${a.label} → ${b.label}`,
    '',
    `${b.platform} · bun ${b.bun}${b.node ? ` · ${b.node}` : ''} · 같은 러너에서 ${rounds}라운드 교차 측정(라운드마다 순서 반전)·버전별 중앙값. ` +
      `Δ는 음수면 빨라진 것. ⚠️ +25% 초과, ✅ −15% 초과.${jsA && jsB ? ` 순수 JS 기준선 \`js:repeat(100)\` Δ ${delta(jsA, jsB).replace(/ [⚠️✅]$/, '')} — 이만큼은 버전과 무관한 지터다.` : ''} 회귀 게이트는 CI의 bench-gate(×2.5)가 따로 맡는다.`,
    '',
    `### Compile (cold build, 라운드당 ${runs}회 → 라운드 중앙값)`,
    `| 타깃 | ${a.label} | ${b.label} | Δ wall | peak RSS ${a.label} → ${b.label} |`,
    '| --- | ---: | ---: | ---: | ---: |',
  ];
  for (const n of b.compile) {
    const o = a.compile.find((c) => c.name === n.name);
    if (!o) continue;
    const rss = o.rssKb && n.rssKb ? `${mb(o.rssKb)} → ${mb(n.rssKb)} (${delta(o.rssKb, n.rssKb).replace(/ [⚠️✅]$/, '')})` : '—';
    L.push(`| ${n.name} | ${o.wallMs} ms | ${n.wallMs} ms | ${delta(o.wallMs, n.wallMs)} | ${rss} |`);
  }
  L.push('', '### 호출 경로 (ns/call — bench-gate, Bun)', `| 워크로드 | ${a.label} | ${b.label} | Δ |`, '| --- | ---: | ---: | ---: |');
  for (const [k, v] of Object.entries(b.callPath)) {
    const o = a.callPath[k];
    if (o !== undefined) L.push(`| ${k} | ${o} | ${v} | ${delta(o, v)} |`);
  }
  if (b.nodeTiers.length) {
    L.push('', `### Node string tiers (ns/op — bench-node, ${b.node})`, `| 워크로드 | ${a.label} | ${b.label} | Δ |`, '| --- | ---: | ---: | ---: |');
    for (const n of b.nodeTiers) {
      const o = a.nodeTiers.find((r) => r.name === n.name);
      if (o) L.push(`| ${n.name} | ${o.ns} | ${n.ns} | ${delta(o.ns, n.ns)} |`);
    }
  }
  return L.join('\n') + '\n';
}

function compare(args: string[]): void {
  const opts: Options = {
    base: flagArg(args, '--base', ''),
    version: flagArg(args, '--version', ''),
    rounds: Number(flagArg(args, '--rounds', '2')),
    runs: Number(flagArg(args, '--runs', '3')),
    outDir: flagArg(args, '--out-dir', 'tmp/perf'),
  };
  if (!opts.base || !opts.version) {
    console.error('compare 에는 --base <version> --version <version> 이 필요하다');
    process.exit(2);
  }
  const build = spawnSync('bun', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
  if (build.status !== 0) throw new Error('bun run build 실패');

  const samples: Record<string, Sample[]> = { [opts.base]: [], [opts.version]: [] };
  for (let round = 1; round <= opts.rounds; round++) {
    const order = round % 2 ? [opts.base, opts.version] : [opts.version, opts.base];
    for (const v of order) {
      console.error(`[round ${round}/${opts.rounds}] scriptc ${v} — pin → compile ×${opts.runs} → bench-gate → bench-node`);
      pin(v);
      samples[v]!.push(sample(opts.runs));
    }
  }
  const a = merge(opts.base, samples[opts.base]!);
  const b = merge(opts.version, samples[opts.version]!);
  mkdirSync(opts.outDir, { recursive: true });
  writeFileSync(join(opts.outDir, `perf-${opts.base}.json`), JSON.stringify(a, null, 2) + '\n');
  writeFileSync(join(opts.outDir, `perf-${opts.version}.json`), JSON.stringify(b, null, 2) + '\n');
  const md = report(a, b, opts.rounds, opts.runs);
  writeFileSync(join(opts.outDir, 'perf.md'), md);
  process.stdout.write(md);
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'compare') compare(rest);
else {
  console.error('사용법: bun scripts/scriptc-perf.ts compare --base <v> --version <v> [--rounds 2] [--runs 3] [--out-dir .perf]');
  process.exit(2);
}
