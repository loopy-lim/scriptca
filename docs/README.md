English | [한국어](./README.ko.md)

# scriptca Documentation

`scriptca` compiles one TypeScript compute core (`src/core.ts`) into a native library (`.so`/`.dylib`/`.dll`/`.a`) and WebAssembly (`.wasm`), then generates typed per-host clients so web, server, desktop, and mobile apps share the same logic.

Interactive web docs & live demos: **[scriptca.ll3.kr/docs](https://scriptca.ll3.kr/docs)**

---

## Choose a task

| What you want to do | Guide | What you get |
| --- | --- | --- |
| Build and run your first native or WASM core | [Getting started](./getting-started.md) | End-to-end verified commands from a checkout (`init`, `doctor`, `build`, `start`) and post-publish npm flow |
| Connect a framework, bundler, or runtime | [Host & CI integration](./hosts.md) | Setup for Vite, Next.js (webpack & Turbopack), Astro/SvelteKit/Nuxt/SolidStart, Electron, Deno, Cloudflare Workers, React Native/Expo, Tauri, Lynx, and CI contract diffs |
| Fix an install, compile, linker, or bundler error | [Troubleshooting](./troubleshooting.md) | Real errors encountered in development and their verified fixes |
| Inspect call latency and boundary costs | [BENCHMARK.md](../BENCHMARK.md) | Measured native N-API, `bun:ffi`, browser WASM, string marshaling, and `batch()` numbers |
| Read the full package & CLI overview | [README.md](../README.md) · [README.ko.md](../README.ko.md) | Package subpaths, zero-config inference rules, and `scriptc` limitations |

---

## Recommended reading path

1. **Start small** — follow [Getting started](./getting-started.md) to build the toolchain and run your first core under Bun or Node.
2. **Wire your host** — pick your bundler or runtime in [Host & CI integration](./hosts.md) to decide between a drop-in plugin (`import { fn } from './src/core'`) and the `@unikit-bridge/scriptca-client` export-conditions path.
3. **Lock your API in CI** — add `scriptca diff --fail-on-breaking` from [Host & CI integration](./hosts.md#ci-contract-gate) before shipping breaking export changes.
4. **Diagnose issues quickly** — run `scriptca doctor` first, then look up the exact message in [Troubleshooting](./troubleshooting.md).

---

## UniKit ecosystem & UniKit Engine

`scriptca` is part of the [UniKit](https://unikit.ll3.kr) family, focused specifically on compiling shared TypeScript compute cores and generating typed multi-host bindings.

If you are looking to run an **existing bare React Native app on macOS or Linux without a WebView**, see **UniKit Engine**:

- Product overview: [unikit.ll3.kr/engine](https://unikit.ll3.kr/engine)
- Engine documentation: [unikit.ll3.kr/docs?topic=engine](https://unikit.ll3.kr/docs?topic=engine)

> **Product boundary:** UniKit Engine is an **independent product** (a non-WebView macOS/Linux runtime for existing bare React Native apps). It is a separate layer from `scriptca` — do not assume that `scriptca`'s React Native/Expo bridge or compiled cores are compatible with UniKit Engine.

---

## Engineering archive (not required for onboarding)

- [`research/`](./research/) — dated performance and runtime findings (for example, [browser WASM vs JS measurements](./research/2026-11-16-wasm-vs-js-engine-findings.md)).
- [`plans/`](./plans/) — historical design and implementation plans recorded while building `scriptca`.

---

## Next actions

- **New to scriptca?** → Open [Getting started](./getting-started.md)
- **Integrating into an existing app?** → Open [Host & CI integration](./hosts.md)
- **Hit a specific error?** → Open [Troubleshooting](./troubleshooting.md)
- **Try live browser demos first?** → Visit [scriptca.ll3.kr](https://scriptca.ll3.kr)
