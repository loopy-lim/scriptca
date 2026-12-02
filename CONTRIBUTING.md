# Contributing

## Setup

- Bun 1.2+
- zig 0.13.x on PATH (WASM)
- clang (native `.lib.a` on Linux)

```bash
bun install
bun run build
bun run --filter @scriptca/example-calculator-core build
bun run --filter @scriptca/example-node-app test
```

## Layout

- `packages/*` — publishable packages
- `examples/*` — runnable demos / bridge tests
- Core compile path always goes through `scriptc build --lib --profile`
- No Rust/C++ build steps in this repo — everything runs on Bun + scriptc

## Contracts

Breaking export signature changes must fail `scriptca diff`. Update the committed `.scriptca/contract.json` deliberately in the same PR when you intend a break (and bump major).

## scriptc upstream pins

`scriptc` and every `@scriptc/runtime-*` pack move as one version. The pins live in the root `package.json`, `site/`, each `examples/<app>/package.json`, the `resolveScriptc` auto-install floor (`packages/core/src/toolchain.ts`) and the `init` scaffold (`packages/cli/src/commands/init.ts`) — 23 lines today.

```bash
bun scripts/scriptc-bump.ts 0.4.18   # every pin + bun.lock, prints a summary for the PR body
bun scripts/scriptc-bump.ts --check  # CI fails on any drift from the root pin
```

`.github/workflows/scriptc-bump.yml` runs this on every upstream release (6-hourly check → PR → CI → squash merge) and `scriptc-perf.yml` records an old-vs-new perf comparison on the PR. Runtime packs (`@scriptc/runtime-wasm32-wasi`, `@scriptc/runtime-android-arm64`) are released with scriptc at the same version, so `ensureRuntimePack` stays consistent automatically.
