/**
 * Site build assertions — the REAL `vite build` output must:
 *   1. contain the drop-in browser client chain ("profile_format" is the
 *      embedded profile JSON — minify-safe, symbol names get mangled),
 *   2. NOT contain the TypeScript entry source (the greet template literal
 *      only exists in the original core),
 *   3. ship the compiled WASM as a static asset (copied into public/ by the
 *      plugin, emitted into dist/ by vite),
 *   4. contain the entry HTML, favicon, and native image references.
 */
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

import { createClient } from '../.scriptca/generated/node.js';
import { integrateSignal } from '../src/signal.ts';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const files = [];
for await (const p of walk(dist)) files.push(p);

const code = (
  await Promise.all(files.filter((f) => /\.(js|mjs|css)$/.test(f)).map((f) => readFile(f, 'utf8')))
).join('\n');

if (!code.includes('profile_format')) {
  throw new Error('site drop-in OFF — no drop-in client in the bundle');
}
if (code.includes('hello, ${name}')) {
  throw new Error('site drop-in OFF — the TS entry source is in the bundle');
}
// Check both engines and their module-relative copies: an SPA fallback
// might otherwise return index.html with status 200 for a missing asset.
for (const name of ['scriptca_site.wasm', 'calcium.wasm']) {
  for (const path of [join(dist, name), join(dist, 'assets', name)]) {
    const magic = (await readFile(path)).subarray(0, 4);
    if (!magic.equals(Buffer.from([0, 97, 115, 109]))) throw new Error(`site: invalid WASM at ${path}`);
  }
}
const { presets } = JSON.parse(await readFile(join(root, 'src/demo/image-presets.json'), 'utf8'));
const hashes = JSON.parse(await readFile(join(dist, 'image-demo/reference.json'), 'utf8'));
for (const { id } of presets) {
  if (typeof hashes[id] !== 'string' || !/^[a-f0-9]{64}$/.test(hashes[id])) {
    throw new Error(`site: missing native pixel hash for ${id}`);
  }
  const png = await readFile(join(dist, `image-demo/${id}.png`));
  if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error(`site: invalid native PNG for ${id}`);
}
const html = files.find((f) => f.endsWith('index.html'));
if (!html) throw new Error('site: dist/index.html missing');
for (const docEntry of [join(dist, 'docs.html'), join(dist, 'docs', 'index.html')]) {
  const content = await readFile(docEntry, 'utf8');
  if (!content.includes('<div id="root">')) throw new Error(`site: invalid docs entry at ${docEntry}`);
}
const favicon = files.find((f) => f.endsWith('favicon.svg'));
if (!favicon) throw new Error('site: dist/favicon.svg missing');

const wasm = await createClient({ preferWasm: true });
for (const end of [1, 0.875]) {
  // Analytic integral of the signal. Check correctness independently of lane parity.
  const exact = (Math.atan(19.9 * end - 7) - Math.atan(-7)) / 19.9
    + (Math.atan(70.2 * end - 21) - Math.atan(-21)) / 140.4
    + end ** 4 / 12;
  for (const [name, result] of [
    ['JS', integrateSignal(0, end, 1e-13)],
    ['WASM', wasm.integrateSignal(0, end, 1e-13)],
  ]) {
    assert.ok(Math.abs(result - exact) < 1e-12, `${name} integration failed on [0, ${end}]: ${result}`);
  }
}
console.log('signal benchmark: JS and WASM match the analytic integral for both inputs');
const kb = (await stat(join(dist, 'scriptca_site.wasm'))).size / 1024;
console.log(`site drop-in smoke OK — scriptca_site.wasm (${kb.toFixed(1)} KiB), Calcium and ${presets.length} native PNGs shipped`);
