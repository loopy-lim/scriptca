← [Docs index](./README.md) · [한국어 문서 안내](./README.ko.md) · [Interactive web docs](https://scriptca.ll3.kr/docs?topic=hosts)

# Host & CI Integration

`scriptca` generates one client package (`node_modules/@unikit-bridge/scriptca-client`) with export conditions for every target runtime, plus optional bundler drop-in plugins that redirect existing `./src/core` imports onto the compiled client.

---

## Choose your integration path

| Path | Best for | Call site |
| --- | --- | --- |
| **Bundler drop-in** | Vite, Astro, SvelteKit, Nuxt, Remix/React Router, SolidStart, Webpack, Next.js (`--webpack`), React Native/Expo (Metro), Rollup | `import { add } from './src/core'` |
| **Export-conditions client** | Bun, Node, Next.js (Turbopack), Deno, Cloudflare Workers, Electron main, Lynx (Rspeedy) | `import { createClient } from '@unikit-bridge/scriptca-client'` |

> **Accuracy rule:** Drop-in interception activates only when the core entry exports ABI-mappable named functions. If the entry exports a class, non-function value, `default`, re-export, or pins a subset via `exports`, the plugin prints one warning line and leaves imports pointing to source. Opt out explicitly with `dropin: false`.

---

## Runtime & bundler recipes

### Bun & Node (native default)

```ts
import { createClient } from '@unikit-bridge/scriptca-client';

const client = await createClient();
const sum = client.add(20, 22);
client.dispose();
```

- **Bun** uses built-in `bun:ffi` (no extra dependency) and routes string/bytes calls through the typed N-API addon when available.
- **Plain Node** prefers the typed N-API addon (`<name>.node`). Install optional `koffi` only if you need the generic FFI fallback without the addon.

### Vite, Astro, SvelteKit, Nuxt, Remix, SolidStart

```ts
// vite.config.ts
import scriptca from '@unikit-bridge/scriptca/vite';

export default {
  plugins: [scriptca()],
  build: { target: 'es2022' }, // browser drop-in uses top-level await
};
```

- Run Vite with `bun --bun vite` so toolchain checks execute under Bun.
- **Nuxt 4** points Vite's root at `app/` — pass the project root explicitly: `scriptca({ root: import.meta.dirname })`.
- **SolidStart 2** requires `vite: ^8`.

### Next.js (webpack vs Turbopack)

```js
// next.config.mjs — webpack drop-in (run with `next dev` / `next build --webpack`)
import { withScriptca } from '@unikit-bridge/scriptca/next';
export default withScriptca({});
```

```js
// next.config.mjs — Turbopack (use `@unikit-bridge/scriptca-client` in app code)
import { withScriptcaAsync } from '@unikit-bridge/scriptca/next';
export default await withScriptcaAsync({});
```

Turbopack has no per-graph JS resolve hook, so `withScriptcaAsync()` builds artifacts and links `@unikit-bridge/scriptca-client` without faking an alias.

### Electron

- **Main process (Node):** import `createClient` from `@unikit-bridge/scriptca-client` (ships compiled `.js` for Electron's embedded Node).
- **Renderer process:** register the Vite or Webpack plugin as usual, and serve `dist/` over a privileged custom protocol so WASM `fetch()` works.

### Deno & Cloudflare Workers

Run the codegen CLI on Bun first (`scriptca build --target wasm --hosts deno` or `--hosts workers`), then import `@unikit-bridge/scriptca-client` with no bundler plugin:

- **Deno (`deno run -A src/main.ts`):** resolves the compiled `deno.js` flavor ahead of `node` and reads the `.wasm` from `.scriptca/generated/`.
- **Cloudflare Workers (`workerd`):** statically imports the `.wasm` via Wrangler's default `CompiledWasm` rule — no runtime `fetch()` and no top-level await.

### React Native & Expo

```js
// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const { withScriptcaMetro } = require('@unikit-bridge/scriptca/react-native/metro');
module.exports = withScriptcaMetro(getDefaultConfig(__dirname));
```

- Build the JS/native bridge surface: `scriptca build --hosts react-native`
- Prebuild Android arm64 `.so` + Kotlin module: `scriptca build --platform android`
- For Expo, add `"@unikit-bridge/scriptca/expo"` to `app.json` plugins and run `bunx expo prebuild -p android`.
- Never add a separate `externalNativeBuild` block to Android Gradle — RN's own Gradle plugin injects CMake for `libappmodules.so`.

> **Looking for a macOS/Linux desktop runtime for an existing bare React Native app?** **UniKit Engine** ([unikit.ll3.kr/engine](https://unikit.ll3.kr/engine) · [Engine docs](https://unikit.ll3.kr/docs?topic=engine)) is an independent non-WebView runtime product separate from `scriptca`. Do not assume compatibility between `scriptca`'s React Native/Expo bridge or compiled cores and UniKit Engine.

### Tauri & Lynx

- **Tauri:** link `lib{name}.a` in the Rust shell and wrap C ABI symbols with `#[tauri::command]`, or use `@unikit-bridge/scriptca/tauri`. A Vite frontend gets the browser drop-in normally.
- **Lynx (Rspeedy):** register `ScriptcaRspackPlugin` from `@unikit-bridge/scriptca/webpack` and import `@unikit-bridge/scriptca-client` (Rspack has no JS resolver hook).

---

## CI contract gate

Every `scriptca build` writes `.scriptca/contract.json`. Check it in CI to block breaking export removals or signature changes before release:

```bash
scriptca build
scriptca diff --fail-on-breaking
```

For hosts without a built-in watcher, run `scriptca build --watch` during development. Run `scriptca doctor` to verify Bun, `scriptc`, `clang`/`zig`, and the `node_modules/@unikit-bridge/scriptca-client` link.

---

## Next actions

- **Need first-time setup?** → [Getting started](./getting-started.md)
- **Hit a host-specific error?** → [Troubleshooting](./troubleshooting.md)
- **Compare call & marshaling costs** → [BENCHMARK.md](../BENCHMARK.md)
- **Back to task index** → [Docs index](./README.md)
