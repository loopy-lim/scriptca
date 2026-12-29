import type { Dict } from './index';

/** English dictionary — must mirror every key in `ko.ts`. */
const en: Dict = {
  meta: {
    title: 'scriptca — fast WASM & native cores in TypeScript',
    docsTitle: 'Docs — scriptca',
  },
  nav: {
    why: 'Why',
    usage: 'Quick start',
    mainLabel: 'Main navigation',
    menu: 'Mobile menu',
    skip: 'Skip to content',
    demo: 'Demo',
    hosts: 'Hosts',
    bench: 'WASM performance',
    docs: 'Docs',
    github: 'GitHub',
    langAria: 'Switch language (current: English)',
    themeLightAria: 'Switch to dark mode',
    themeDarkAria: 'Switch to light mode',
  },
  hero: {
    title1: 'One TS core.',
    title2: 'Web and server.',
    sub: 'Write shared compute logic once in TypeScript. Compile it to WebAssembly for browsers and a native library for servers with typed per-host clients.',
    primaryCta: 'Start in docs',
    pixels: 'Live demo',
    nextImage: 'Try another image',
    facts: [
      'Native default · WASM opt-in',
      'Zero-config TS inference',
      'CI contract diff gate',
    ],
    workbench: {
      label: 'Real-world usage example',
      tabs: [
        {
          id: 'core',
          label: 'src/core.ts',
          badge: '1 core',
          code: `export function mandelbrotRgba(
  width: number, height: number,
  centerX: number, centerY: number,
  scale: number, iterations: number,
): Uint8Array {
  // Same kernel compiled to browser WASM & Node native
}`,
        },
        {
          id: 'browser',
          label: 'Browser',
          badge: 'WASM drop-in',
          code: `// Vite plugin routes existing import to WASM
import { mandelbrotRgba } from './src/core';

const rgba = mandelbrotRgba(
  480, 270, -0.5, 0, 3.2, 200,
);`,
        },
        {
          id: 'server',
          label: 'Bun / Node',
          badge: 'Native .so / .node',
          code: `import { createClient } from '@unikit-bridge/scriptca-client';

const core = await createClient();
const rgba = core.mandelbrotRgba(
  480, 270, -0.5, 0, 3.2, 200,
);`,
        },
      ],
      buildCmd: 'scriptca build --target both',
      previewLabel: 'Compiled kernel output',
      verifyLink: 'Verify pixel parity',
    },
    proofLabel: 'Measured in browser',
    wasmWins: 'faster in WASM',
    proofNote: 'Same TypeScript source · median of five runs · time per call, lower is better',
    quickstartLabel: 'Start from source',
    quickstart: `git clone https://github.com/loopy-lim/scriptca
cd scriptca
bun install
bun run build
bun run --filter @scriptca/site dev`,
    quickstartNote: 'Use Bun and a native toolchain to run the demos locally. The scriptca CLI is not on npm yet.',
    router: {
      header: 'src/core.ts → target routing',
      badge: '1 core · N hosts',
      sourceLabel: 'Single input core',
      sourceFile: 'src/core.ts',
      sourceCode: 'export function integrateSignal(a: number, b: number, tolerance: number): number',
      targetLabel: 'Select target host',
      artifactLabel: 'Emitted artifact',
      callSiteLabel: 'Call site on this host',
      targets: [
        {
          id: 'bun-node',
          label: 'Bun / Node',
          kind: 'NATIVE',
          artifact: 'libcore.so · core.node',
          wiring: 'Bun prefers bun:ffi; Node prefers the typed N-API addon',
          callSiteCode: `import { createClient } from '@unikit-bridge/scriptca-client';
const core = await createClient();
core.integrateSignal(0, 1, 1e-13);`,
        },
        {
          id: 'browser',
          label: 'Browser',
          kind: 'WASM DROP-IN',
          artifact: 'core.wasm · browser.ts',
          wiring: 'The Vite or Next.js webpack plugin routes the existing import to WASM',
          callSiteCode: `import { integrateSignal } from './src/core';
integrateSignal(0, 1, 1e-13);`,
        },
        {
          id: 'workers',
          label: 'Workers',
          kind: 'WORKERD',
          artifact: 'workers.ts · CompiledWasm',
          wiring: 'The workerd export condition resolves a static WASM import',
          callSiteCode: `import { createClient } from '@unikit-bridge/scriptca-client';
const core = await createClient();
core.integrateSignal(0, 1, 1e-13);`,
        },
        {
          id: 'mobile',
          label: 'RN / Expo',
          kind: 'BRIDGE',
          artifact: 'react-native.ts · libcore.a',
          wiring: 'The Metro plugin routes the existing import to an async native bridge',
          callSiteCode: `import { integrateSignal } from './src/core';
await integrateSignal(0, 1, 1e-13);`,
        },
      ],
    },
  },
  strengths: {
    title: 'One core. Generated connections for each host.',
    sub: 'Share the same rules across browser and server without rewriting type declarations or runtime bindings.',
    items: [
      { title: 'Reuse the logic, not just the idea', body: 'Preview in browser WASM and generate files natively on the server. Keep one source for image processing, validation, or calculation.', link: 'See the pixel match' },
      { title: 'Generate typed clients', body: 'Generate per-host clients from supported named exports, preserving parameter names, types, and JSDoc. No separate ABI declaration is needed on the default path.', link: 'Type inference & config' },
      { title: 'Keep imports on supported bundlers', body: 'Vite and Next.js webpack can route existing core imports to the compiled client. On hosts such as Turbopack, import the generated package instead.', link: 'Host integration guide' },
      { title: 'Catch API changes before release', body: 'Compare generated contracts in CI to reject removed exports and changed signatures. Test behavior separately.', link: 'CI contract checks' },
      { title: 'Skip redundant builds', body: 'Watch rebuilds when the core changes; the build cache skips compilation when inputs stay the same. Doctor checks the toolchain and generated client link.', link: 'Quick start & doctor' },
    ],
  },
  usage: {
    title: 'When to use it, and how',
    sub: 'Put shared calculation in the core; keep UI, file encoding, and networking in each host.',
    steps: [
      {
        title: 'Write the core',
        body: 'Put the heavy work in src/core.ts as plain TypeScript functions.',
        code: 'export function sumRange(count: number): number',
        lang: 'ts',
      },
      {
        title: 'Build once',
        body: 'One command emits the native library, WASM, and per-host clients.',
        code: 'scriptca build --target both',
        lang: 'bash',
      },
      {
        title: 'Call as-is',
        body: "The bundler plugin routes your './core' import to the compiled client.",
        code: "import { sumRange } from './src/core'",
        lang: 'ts',
      },
    ],
    stepsNote: 'Bundler-less hosts (Bun, Node, Deno, Workers) need only createClient().',
    goodTitle: 'Put in the core',
    goodItems: [
      'Call-heavy recursion and search — tree walks, backtracking',
      'Pipelines and simulations that build fresh buffers per pass',
      'Image processing shared by browser previews and server output',
      'Validation and calculation rules that must agree across hosts',
    ],
    badTitle: 'Keep in TypeScript',
    badItems: [
      'Frequent small string calls that repeatedly pay conversion costs',
      'One-shot trivial math — overhead outweighs the win',
    ],
    badHint: 'If you must cross the boundary, group several operations into one core function.',
    benchLink: 'See the measured numbers',
    sourceGuide: 'Open Quick start docs',
    tasksTitle: 'Browse docs by task',
    tasksSub: 'Jump directly to the guide you need with copyable commands and host recipes.',
    tasksAll: 'Open full docs',
    tasks: [
      { topic: 'quickstart' as const, title: 'Quick start', desc: 'Checkout build through init, doctor, build, and start' },
      { topic: 'core-abi' as const, title: 'Core & ABI', desc: 'Zero-config inference, supported ABI types, scriptca.config.ts' },
      { topic: 'hosts' as const, title: 'Host integration', desc: 'Vite, Next.js, Nuxt, Electron, RN, Deno, and Workers recipes' },
      { topic: 'ci-contracts' as const, title: 'CI & contracts', desc: 'diff --fail-on-breaking, --watch, and doctor link repair' },
      { topic: 'performance' as const, title: 'Performance', desc: 'Native/WASM call latencies, string costs, and client.batch()' },
      { topic: 'troubleshooting' as const, title: 'Troubleshooting', desc: 'Verified fixes for postinstall, clang/zig, Turbopack, Android' },
    ],
  },
  demo: {
    title: 'Same core, same result',
    sub: 'Compare the browser WASM image and spreadsheet outputs with the same compiled core.',
    nextQuickstart: 'Add a core to your app',
    nextHosts: 'Browse host recipes',
    run: 'Run',
    running: 'measuring…',
    result: 'Result',
    wasmTime: 'WASM',
    jsTime: 'plain JS',
    avgOf: 'round trimmed mean',
    callsUnit: 'calls',
    faster: 'faster',
    nearTie: 'Comparable times (under 5% apart)',
    tabs: {
      image: {
        label: 'Image generation',
        abi: 'RGBA → PNG',
        copyArgs: 'Copy inputs',
        code: `// Browser: the Vite drop-in runs WASM
import { mandelbrotRgba } from '../../core';
const preview = mandelbrotRgba(...args);

// Node: run the native build of the same core
const native = createClientSync();
const reference = native.mandelbrotRgba(...args);`,
        source: 'site/src/core.ts · mandelbrotRgba',
        presetLabel: 'Image presets',
        presets: { overview: 'Overview', spiral: 'Spiral', valley: 'Valley' },
        canvasLabel: 'Mandelbrot fractal rendered by browser WASM',
        browserLabel: 'Browser WASM',
        browserPng: 'Browser PNG',
        nativePng: 'Node native PNG',
        sourceLink: 'Reproduce it',
        status: { loading: 'Rendering and checking pixels…', match: 'Pixels match native', mismatch: 'Pixels differ from native', unavailable: 'Reference unavailable', renderError: 'Image rendering failed' },
        note: 'This is not a speed comparison. SHA-256 of the uncompressed RGBA checks whether both execution paths return the same pixels.',
      },
      calcium: {
        label: 'Calcium calc engine',
        desc: 'Edit a spreadsheet formula. This is an example of sharing one calculation core between browser and server.',
        abi: 'formulas · incremental recalculation',
        code: `const engine = await createClient();
engine.wbSetFormula(idx, enc('=SUM(A1:A5)'));
engine.wbRecalcDirty();
const value = engine.wbGet(idx);`,
        source: 'examples/calcium/src/core.ts',
        sheetTitle: 'Sheet · 8×15',
        fxLabel: 'formula',
        gridLabel: 'calcium sheet',
        fxHint: 'Enter · Esc · arrows · #ERR!',
        functionsHint: 'SUM · AVERAGE · IF · LET · LAMBDA · …',
        loadingEngine: 'loading engine…',
        engineErrorTitle: 'Could not load the engine',
        engineErrorBody: 'WASM init failed. Retry below.',
        raceTitle: '100k-cell recalc',
        raceRun: 'Measure',
        stageBuilding: 'building books…',
        stageFull: 'full recalc…',
        stageIncr: 'incremental…',
        fullLabel: 'full · benchRecalc(1)',
        incrLabel: 'incremental · benchRecalcDirty(1)',
        cells: '100,000 cells',
        medianOf: 'median of 7',
        parityOk: 'checksums match',
        parityBad: 'checksum mismatch',
        faster: 'faster',
        raceNote: 'Incremental timings include a full checksum scan. Numbers vary by browser.',
      },
      signal: {
        label: 'Numerical integration',
        desc: 'Both paths use adaptive Simpson integration to find the area under a signal. Only intervals with a high error are subdivided. Timings alternate between [0, 1] and [0, 0.875].',
        mismatch: 'The WASM and JS results differ. No speed comparison was made.',
      },
      pipeline: {
        label: 'Buffer pipeline',
        desc: 'Both WASM and JS allocate a fresh buffer on each of three passes. The winner can vary by environment; this is not a comparison with a buffer-reusing implementation.',
        size: 'size (64–2048 KB)',
      },
      fib: {
        label: 'Recursive calls',
        desc: 'Compare identical algorithms. Recursion is the call-heavy example; the loop is a faster algorithm for the problem itself.',
        modeLabel: 'impl',
        modeLabels: { iter: 'loop', tree: 'tree' },
        n: 'n (10–78)',
        nTree: 'n (24–34)',
      },
    },
    errorTitle: 'Could not load the demo core',
    errorBody: 'WASM module initialization failed. Check the console, or retry below.',
    retry: 'Retry',
    loading: 'Loading the demo',
  },
  hosts: {
    title: 'Runs wherever your app runs',
    sub: 'Bundler plugins or export conditions wire the compiled client.',
    routerLink: 'See build targets and call sites',
    filters: [
      { id: 'all' as const, label: 'All (11)' },
      { id: 'dropin' as const, label: 'Bundler drop-in (6)' },
      { id: 'conditions' as const, label: 'Conditions path (4)' },
      { id: 'native' as const, label: 'Native runtime (1)' },
    ],
    columns: { host: 'Host', how: 'How it wires up', verified: 'Verified against' },
    rows: [
      { host: 'Vite', category: 'dropin' as const, how: 'automatic drop-in: resolveId runs before the builtin resolver', verified: 'Vite 6 dev + build' },
      { host: 'Next.js (webpack)', category: 'dropin' as const, how: 'client graphs get the browser drop-in, server the node client', verified: 'Next 16.4.2' },
      { host: 'Next.js (Turbopack)', category: 'conditions' as const, how: 'no resolve hook, conditions path', verified: 'Next 16.4.2' },
      { host: 'React Native / Expo', category: 'dropin' as const, how: 'withScriptcaMetro() in metro.config.js', verified: 'Metro 0.87 · RN 0.88 · Expo 58' },
      { host: 'Electron', category: 'dropin' as const, how: 'main runs native, renderer gets the WASM drop-in', verified: 'Electron 33 real runtime' },
      { host: 'Astro · SvelteKit · Nuxt · SolidStart', category: 'dropin' as const, how: 'register the Vite plugin (@unikit-bridge/scriptca/vite)', verified: 'Astro 5.18 · Nuxt 4.6 …' },
      { host: 'Bun · Node', category: 'native' as const, how: 'native shared library: bun:ffi / typed N-API addon', verified: 'real runtime calls' },
      { host: 'Deno', category: 'conditions' as const, how: 'deno flavor (compiled .js) resolves ahead of node', verified: 'Deno 2.9' },
      { host: 'Cloudflare Workers', category: 'conditions' as const, how: 'workerd condition — static WASM import', verified: 'wrangler 4.151' },
      { host: 'Lynx (Rspeedy)', category: 'conditions' as const, how: 'Rspack resolver has no JS hooks, conditions path', verified: 'Rspeedy 0.18.2' },
      { host: 'Rollup', category: 'dropin' as const, how: 'same plugin: standard resolveId hook', verified: 'rollup 4' },
    ],
  },
  bench: {
    title: 'Where WASM runs faster',
    sub: 'Same algorithms and inputs. These wins were measured on M1 Max · Chrome 158. Run the live comparisons for results in your own browser.',
    signal: { title: 'Adaptive numerical integration' },
    recursion: { title: 'Call-heavy recursion', scope: 'Measured by alternating recursive fib(30) and fib(29), not against the more efficient iterative algorithm.' },
    liveNote: 'Pick a workload and run it to compare WASM and JS timings in this browser.',
    workloadLabel: 'Benchmark workload',
    caveatTitle: 'Workload and runtime matter',
    caveat: 'The buffer pipeline favored WASM in earlier Linux runs and JS in this Chrome run. These results do not imply faster image generation or small calls.',
    browserEvidence: 'Earlier browser results and methods',
    method: 'Current timings and how to reproduce them',
    tryLive: 'Run benchmarks in this browser',
  },
  ecosystem: {
    eyebrow: 'UniKit Family',
    title: 'Running an existing bare React Native app on macOS or Linux?',
    sub: 'scriptca and UniKit Engine belong to the UniKit family, but they are independent products at different layers.',
    scriptcaBadge: 'This project',
    scriptcaTitle: 'scriptca',
    scriptcaBody: 'Compiles one TypeScript compute core into native libraries and WebAssembly with typed clients for web, server, and mobile hosts.',
    scriptcaAction: 'Open scriptca docs',
    engineBadge: 'Independent product',
    engineTitle: 'UniKit Engine',
    engineBody: 'A non-WebView macOS and Linux desktop runtime built for existing bare React Native applications.',
    engineDisclaimer: 'If your app uses the mobile bridge, test calls to your compiled core separately on the desktop.',
    engineProductLink: 'UniKit Engine overview',
    engineDocsLink: 'Engine docs',
    engineBoundaryLink: 'Compare the two tools',
  },
  docsPage: {
    eyebrow: 'scriptca Docs',
    title: 'Documentation',
    sub: 'Task-oriented guides from writing your first core to wiring hosts, CI contract gates, and troubleshooting.',
    searchPlaceholder: 'Filter topics…',
    markdownSource: 'GitHub docs/',
    tocLabel: 'Topics',
    noResults: 'No matching topics.',
    nextTitle: 'Next actions',
  },
  footer: {
    tagline: 'One TypeScript core, every runtime.',
    links: {
      docs: 'Docs',
      github: 'GitHub',
      unikit: 'UniKit Portal',
      engine: 'UniKit Engine',
      engineDocs: 'Engine Docs',
      benchmarks: 'Benchmarks',
    },
    license: 'MIT License',
  },
  common: {
    copy: 'Copy',
    copyFailed: 'Select and copy manually',
    copied: 'Copied',
  },
};

export default en;
