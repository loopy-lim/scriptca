# scriptca intro site

React + Tailwind CSS v4 + [@unikit-bridge/ui](https://github.com/loopy-lim/UniKit) + Vite. The site builds `src/core.ts` for both the browser and Node, then uses the Vite drop-in to keep the browser call site importing the core directly.

## Commands

```bash
bun install                              # from the repo root
bun run build                            # assemble the workspace packages
bun run --filter @scriptca/site dev      # dev server (builds both targets first)
bun run --filter @scriptca/site verify   # build + drop-in assertions (the gate)
bun run --filter @scriptca/site typecheck
```

`verify` checks the production bundle: the drop-in client and WASM are present, the native image references ship, and both integration backends match the analytic result.

## WASM performance

The homepage leads with measured WASM wins. These are warm, in-browser timings; they exclude startup and do not predict other engines or devices. Measured on Apple M1 Max · Chrome 158.0.8127.88 · scriptc 0.4.16:

| Workload | WASM | JS | Result |
| --- | ---: | ---: | --- |
| Adaptive Simpson integration, alternating [0, 1] and [0, 0.875] | 28.39 µs | 68.84 µs | WASM 2.42× faster |
| Recursive Fibonacci, alternating 30 and 29 | 3.61 ms | 6.27 ms | WASM 1.74× faster |
| Buffer pipeline, 256 KiB, fresh buffers in three passes | 3.04 ms | 1.33 ms | JS 2.29× faster |

To reproduce, run `bun run --filter @scriptca/site build`, preview `site/dist` on localhost (`cd site && bun --bun vite preview`), and run each benchmark five times. The table uses the median of those five displayed per-call numbers. Each run warms both paths, alternates their order over five timed samples, and reports a trimmed mean. Both integration paths use `src/signal.ts` and the same error tolerance (1e-13); the browser stops the comparison if the values differ beyond 1e-12. The build verifies both paths against the analytic result. Fibonacci compares the recursive algorithms, not recursion against the faster iterative algorithm. The buffer pipeline can flip by engine or machine; see the [earlier Linux browser measurements](../docs/research/2026-11-16-wasm-vs-js-engine-findings.md).

## Image demo

Run `bun run --filter @scriptca/site build:core` to reproduce the Node-native PNGs under `site/public/image-demo/`. Both targets compile `site/src/core.ts`; `site/scripts/render-image-reference.mjs` opens Node's **native-only** client, generates PNGs from its RGBA bytes, and fails if the WASM output differs byte-for-byte for any shared preset. The browser renders each preset separately via the Vite WASM drop-in and compares its live RGBA SHA-256 with the published native reference. This compares pixels, not PNG encodings or render speeds.

The core stops at RGBA. Node uses `node:zlib` to encode the reference PNGs; the browser uses its canvas. A video host can call the same kernel with changing inputs and send the frames to a separate encoder such as FFmpeg.

## Deploy

- `.github/workflows/site.yml` builds and deploys to **Cloudflare Pages** on pushes to `main` touching `site/**`.
- Requires repo secrets `CLOUDFLARE_API_TOKEN` (Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`.
- Custom domain `scriptca.ll3.kr` is bound in the Pages dashboard.

## Structure

- `src/core.ts` — shared image renderer and browser performance exports; `src/signal.ts` supplies the identical integration algorithm to both benchmarks
- `src/i18n/` — `ko.ts` (source of the `Dict` shape), `en.ts`, `types.ts`, `index.tsx` (language provider)
- `src/demo/` — image and Calcium product demos, plus the optional pipeline and recursion benchmark panels
- `src/components/` — introduction, evidence-backed strengths, live demos, host matrix, and scoped performance results
- `src/styles.css` — Tailwind v4 + UniKit zinc tokens + Geist fonts
- `wrangler.toml` — Pages project config (`dist`)

Note: `react-hook-form` looks unused in site source — it satisfies `@unikit-bridge/ui`'s barrel, which statically imports `form.tsx` (TS-source distribution), so `tsc --noEmit` fails without it even though the web runtime never touches it.
