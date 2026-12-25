import { expect, it } from 'bun:test';
import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolveScriptc } from './toolchain.js';

it('prefers the scriptc 0.6 first-run launcher over an extensionless shim', async () => {
  const root = await mkdtemp(join(tmpdir(), 'scriptca-launcher-'));
  try {
    const pkg = join(root, 'node_modules', 'scriptc');
    const bin = join(root, 'node_modules', '.bin');
    await mkdir(pkg, { recursive: true });
    await mkdir(bin);
    await writeFile(join(pkg, 'package.json'), JSON.stringify({ bin: { scriptc: 'launcher.mjs' } }));
    await writeFile(join(pkg, 'launcher.mjs'), '');
    await writeFile(join(bin, 'scriptc'), '');
    expect(await realpath(await resolveScriptc(root))).toBe(await realpath(join(pkg, 'launcher.mjs')));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
