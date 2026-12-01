import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { deflateSync } from 'node:zlib';

import { createClient, createClientSync } from '../.scriptca/generated/node.js';

const spec = JSON.parse(await readFile(new URL('../src/demo/image-presets.json', import.meta.url), 'utf8'));
const out = new URL('../public/image-demo/', import.meta.url);
const { width, height, iterations, presets } = spec;
const native = createClientSync(); // No WASM fallback; the reference must come from native code.
const wasm = await createClient({ preferWasm: true });

function chunk(type, data) {
  const result = Buffer.allocUnsafe(data.length + 12);
  result.writeUInt32BE(data.length, 0);
  result.write(type, 4, 'ascii');
  data.copy(result, 8);
  let crc = 0xffffffff;
  for (let i = 4; i < result.length - 4; i++) {
    crc ^= result[i];
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  result.writeUInt32BE((crc ^ 0xffffffff) >>> 0, result.length - 4);
  return result;
}

// The host owns file encoding; the compiled core returns only RGBA pixels.
function encodePng(rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
}

await mkdir(out, { recursive: true });
const hashes = {};
for (const { id, centerX, centerY, scale } of presets) {
  const args = [width, height, centerX, centerY, scale, iterations];
  const rgba = Buffer.from(native.mandelbrotRgba(...args));
  assert.equal(rgba.length, width * height * 4, `${id}: incorrect RGBA length`);
  assert.ok(rgba.equals(Buffer.from(wasm.mandelbrotRgba(...args))), `${id}: native/WASM pixels differ`);
  hashes[id] = createHash('sha256').update(rgba).digest('hex');
  await writeFile(new URL(`${id}.png`, out), encodePng(rgba));
}
await writeFile(new URL('reference.json', out), `${JSON.stringify(hashes, null, 2)}\n`);
console.log(`image demo: native and WASM pixels match for all ${presets.length} presets`);
