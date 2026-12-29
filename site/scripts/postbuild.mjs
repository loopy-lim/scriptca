/**
 * Post-build:
 * 1. Mirror compiled WASM files next to emitted JS chunks (`dist/assets/`).
 * 2. Mirror `dist/index.html` to `dist/docs.html` and `dist/docs/index.html`
 *    so direct `/docs` and `/docs?topic=...` loads resolve cleanly with 200
 *    on Cloudflare Pages, `vite preview`, and static hosts.
 */
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
const assets = join(dist, 'assets');

const wasmFiles = (await readdir(dist)).filter((f) => f.endsWith('.wasm'));
if (wasmFiles.length === 0) {
  throw new Error('postbuild: no .wasm in dist/ — did the core build run?');
}
for (const f of wasmFiles) {
  await copyFile(join(dist, f), join(assets, f));
  console.log(`postbuild: ${f} → assets/${f}`);
}

const indexHtml = join(dist, 'index.html');
await copyFile(indexHtml, join(dist, 'docs.html'));
await mkdir(join(dist, 'docs'), { recursive: true });
await copyFile(indexHtml, join(dist, 'docs', 'index.html'));
console.log('postbuild: index.html → docs.html, docs/index.html');
