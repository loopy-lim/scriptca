/**
 * scriptc-bump — 업스트림 scriptc 핀 lockstep 도구.
 *
 * 런타임 팩(@scriptc/runtime-*)은 scriptc와 같은 버전으로 동반 릴리스되므로
 * 모든 핀을 한 버전으로 묶는다. 핀 위치:
 *   - package.json (root), site/package.json, examples/<example>/package.json, packages/<pkg>/package.json 의
 *     `scriptc`, `@scriptc/runtime-*` 키 (범위 접두사 ^ · ~ · exact 형태는 그대로 유지)
 *   - packages/core/src/toolchain.ts — resolveScriptc 자동설치 플로어 (`scriptc@^X`)
 *   - packages/cli/src/commands/init.ts — init 스캐폴드 핀
 *
 * 사용법 (cwd = 루트):
 *   bun scripts/scriptc-bump.ts 0.4.17          핀 전체를 0.4.17로(기존 ^ · ~ · exact 형태 유지), bun install로 bun.lock 재생성, 요약을 markdown으로 출력
 *   bun scripts/scriptc-bump.ts 0.4.16 --exact  핀을 exact 로 강제 — 범위(^)는 lock 의 더 높은 해석을 그대로 만족하므로 다운그레이드·고정이 필요한 측정용
 *   bun scripts/scriptc-bump.ts --check         모든 핀이 루트 devDependencies.scriptc와 같은지 검사 — 어긋나면 rc=1 (CI 가드)
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const SEMVER = String.raw`\d+\.\d+\.\d+`;
// 두 패턴 모두 (접두)(범위)(버전)(접미) 4그룹 — replacer·collector가 같은 모양으로 읽는다.
const MANIFEST_KEY = new RegExp(String.raw`("(?:scriptc|@scriptc/runtime-[a-z0-9-]+)"\s*:\s*")([\^~]?)(${SEMVER})(")`, 'g');
const SOURCE_PINS: Array<{ file: string; pattern: RegExp; label: string }> = [
  {
    file: 'packages/core/src/toolchain.ts',
    pattern: new RegExp(String.raw`(scriptc@)(\^)(${SEMVER})(')`, 'g'),
    label: 'resolveScriptc 자동설치 플로어',
  },
  {
    file: 'packages/cli/src/commands/init.ts',
    pattern: new RegExp(String.raw`((?:scriptc: '|'\] = '))(\^)(${SEMVER})(')`, 'g'),
    label: 'init 스캐폴드',
  },
];

type Pin = { file: string; key: string; range: string; version: string };
type Change = Pin & { to: string };

function manifests(): string[] {
  const list = ['package.json', 'site/package.json'];
  for (const dir of ['examples', 'packages']) {
    const base = join(ROOT, dir);
    if (!existsSync(base)) continue;
    for (const entry of readdirSync(base, { withFileTypes: true })) {
      if (entry.isDirectory() && existsSync(join(base, entry.name, 'package.json'))) {
        list.push(`${dir}/${entry.name}/package.json`);
      }
    }
  }
  return list;
}

function keyOf(prefix: string, fallback: string): string {
  const m = prefix.match(/"([^"]+)"\s*:\s*"$/);
  return m ? m[1]! : fallback;
}

function collect(): Pin[] {
  const pins: Pin[] = [];
  for (const m of manifests()) {
    const text = readFileSync(join(ROOT, m), 'utf8');
    for (const match of text.matchAll(MANIFEST_KEY)) {
      pins.push({ file: m, key: keyOf(match[1]!, m), range: match[2]!, version: match[3]! });
    }
  }
  for (const s of SOURCE_PINS) {
    const text = readFileSync(join(ROOT, s.file), 'utf8');
    for (const match of text.matchAll(s.pattern)) {
      pins.push({ file: s.file, key: s.label, range: match[2]!, version: match[3]! });
    }
  }
  return pins;
}

function setPins(version: string, exact: boolean): Change[] {
  const changes: Change[] = [];
  const apply = (file: string, pattern: RegExp, label: string) => {
    const abs = join(ROOT, file);
    const before = readFileSync(abs, 'utf8');
    const after = before.replace(pattern, (whole, pre: string, range: string, from: string, post: string) => {
      const to = exact ? '' : range;
      if (from === version && range === to) return whole;
      changes.push({ file, key: keyOf(pre, label), range, version: from, to: `${to}${version}` });
      return `${pre}${to}${version}${post}`;
    });
    if (after !== before) writeFileSync(abs, after);
  };
  for (const m of manifests()) apply(m, MANIFEST_KEY, m);
  for (const s of SOURCE_PINS) apply(s.file, s.pattern, s.label);
  return changes;
}

function refVersion(): string {
  const root = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')) as { devDependencies?: Record<string, string> };
  const ref = root.devDependencies?.scriptc;
  if (!ref) throw new Error('루트 package.json devDependencies.scriptc 가 없다');
  return ref.replace(/^[\^~]/, '');
}

// bun.lock 의 해석된 패키지 엔트리(`"scriptc@0.4.17"`, `"@scriptc/cli-linux-x64-gnu@0.4.17"`)만 센다 —
// 워크스페이스 매니페스트 복사본(`"scriptc": "^0.4.17"`)은 범위 접두사가 있어 걸리지 않는다.
function lockVersions(): Set<string> {
  const lock = readFileSync(join(ROOT, 'bun.lock'), 'utf8');
  return new Set([...lock.matchAll(new RegExp(String.raw`"(?:scriptc|@scriptc/(?:runtime|cli|llvm)-[^"@]+)@(${SEMVER})"`, 'g'))].map((m) => m[1]!));
}

function install(): void {
  const r = spawnSync('bun', ['install'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
  if (r.status !== 0) throw new Error('bun install 실패');
}

function check(): never | void {
  const ref = refVersion();
  const pins = collect();
  const drift = pins.filter((p) => p.version !== ref);
  const lockDrift = [...lockVersions()].filter((v) => v !== ref);
  for (const p of pins) console.log(`${p.version === ref ? 'ok   ' : 'DRIFT'} ${p.file}  ${p.key} ${p.range}${p.version}`);
  if (lockDrift.length) console.log(`DRIFT bun.lock  ${lockDrift.join(', ')}`);
  if (drift.length || lockDrift.length) {
    console.error(`\nscriptc 핀이 루트(^${ref})와 어긋난다 — bun scripts/scriptc-bump.ts ${ref}`);
    process.exit(1);
  }
  console.log(`\nscriptc 핀 ${pins.length}곳 + bun.lock 모두 ^${ref} — lockstep OK`);
}

function lockDrift(version: string): string[] {
  return [...lockVersions()].filter((v) => v !== version);
}

function bump(version: string, exact: boolean): void {
  const before = refVersion();
  const changes = setPins(version, exact);
  // 핀이 이미 맞아도 lock 이 옛 해석이면 재설치한다 (범위 핀은 lock 의 더 높은 해석을 그대로 만족한다).
  if (changes.length || lockDrift(version).length) install();
  const bad = lockDrift(version);
  if (bad.length) {
    console.error(`bun.lock에 다른 버전이 남아 있다: ${bad.join(', ')}`);
    process.exit(1);
  }
  const byFile = new Map<string, Change[]>();
  for (const c of changes) byFile.set(c.file, [...(byFile.get(c.file) ?? []), c]);
  console.log(`## 핀 갱신 — ${changes.length}줄 / ${byFile.size}파일`);
  for (const [file, cs] of byFile) {
    console.log(`- \`${file}\` — ${cs.map((c) => `${c.key} \`${c.range}${c.version}\` → \`${c.to}\``).join(', ')}`);
  }
  console.log(`\nscriptc ${before} → ${version}${exact ? ' (exact)' : ''} · bun.lock ${version}${changes.length ? '' : ' (변경 없음)'}`);
}

const args = process.argv.slice(2);
const exact = args.includes('--exact');
const [arg] = args.filter((a) => !a.startsWith('--'));
if (args.includes('--check')) {
  check();
} else if (arg && new RegExp(`^${SEMVER}$`).test(arg)) {
  bump(arg, exact);
} else {
  console.error('사용법: bun scripts/scriptc-bump.ts <version> [--exact] | --check');
  process.exit(2);
}
