import type { HostCategory } from './types';

/**
 * Korean dictionary — the source of truth for the `Dict` shape.
 * Every key here must exist in `en.ts` with the same structure.
 */
const ko = {
  meta: {
    title: 'scriptca — TypeScript로 쓰는 빠른 WASM · 네이티브 코어',
    docsTitle: '문서 — scriptca',
  },
  nav: {
    why: '특징',
    usage: '빠른 시작',
    mainLabel: '주요 메뉴',
    menu: '모바일 메뉴',
    skip: '본문 바로 가기',
    demo: '데모',
    hosts: '호스트',
    bench: 'WASM 성능',
    docs: '문서',
    github: 'GitHub',
    langAria: '언어 전환 (현재: 한국어)',
    themeLightAria: '다크 모드 켜기',
    themeDarkAria: '라이트 모드 켜기',
  },
  hero: {
    title1: '한 번 쓴 계산식,',
    title2: '웹과 서버에서.',
    sub: 'TypeScript로 핵심 계산 로직을 작성하면 브라우저용 WASM과 서버용 네이티브 라이브러리, 호스트별 타입 클라이언트를 한 번에 만듭니다.',
    primaryCta: '문서에서 시작하기',
    pixels: '라이브 데모 보기',
    nextImage: '다른 그림 보기',
    facts: [
      '네이티브 기본 · WASM 선택',
      '제로 설정 타입 추론',
      'CI 계약 호환성 검사',
    ],
    workbench: {
      label: '실사용 코드 예제',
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
  // WASM과 네이티브가 실행하는 동일 커널
}`,
        },
        {
          id: 'browser',
          label: '브라우저',
          badge: 'WASM drop-in',
          code: `// Vite 플러그인이 기존 import를 WASM에 연결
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
      previewLabel: '실제 빌드 출력 미리보기',
      verifyLink: '픽셀 검증 데모',
    },
    proofLabel: '브라우저 실측',
    wasmWins: 'WASM이 더 빠름',
    proofNote: '같은 TypeScript 소스 · 5회 실행 중앙값 · 호출당 시간, 짧을수록 빠름',
    quickstartLabel: '소스에서 시작하기',
    quickstart: `git clone https://github.com/loopy-lim/scriptca
cd scriptca
bun install
bun run build
bun run --filter @scriptca/site dev`,
    quickstartNote: 'Bun과 네이티브 빌드 도구를 준비하고 데모를 로컬에서 실행하세요. scriptca CLI는 아직 npm에 공개되지 않았습니다.',
    router: {
      header: 'src/core.ts → 타깃 라우팅',
      badge: '1 core · N hosts',
      sourceLabel: '단일 입력 코어',
      sourceFile: 'src/core.ts',
      sourceCode: 'export function integrateSignal(a: number, b: number, tolerance: number): number',
      targetLabel: '타깃 호스트 선택',
      artifactLabel: '생성 산출물',
      callSiteLabel: '이 호스트의 호출부',
      targets: [
        {
          id: 'bun-node',
          label: 'Bun / Node',
          kind: 'NATIVE',
          artifact: 'libcore.so · core.node',
          wiring: 'Bun은 bun:ffi, Node는 타입 N-API 애드온을 우선 사용',
          callSiteCode: `import { createClient } from '@unikit-bridge/scriptca-client';
const core = await createClient();
core.integrateSignal(0, 1, 1e-13);`,
        },
        {
          id: 'browser',
          label: '브라우저',
          kind: 'WASM DROP-IN',
          artifact: 'core.wasm · browser.ts',
          wiring: 'Vite 또는 Next.js webpack 플러그인이 기존 import를 WASM에 연결',
          callSiteCode: `import { integrateSignal } from './src/core';
integrateSignal(0, 1, 1e-13);`,
        },
        {
          id: 'workers',
          label: 'Workers',
          kind: 'WORKERD',
          artifact: 'workers.ts · CompiledWasm',
          wiring: 'workerd export 조건으로 정적 WASM import 해석',
          callSiteCode: `import { createClient } from '@unikit-bridge/scriptca-client';
const core = await createClient();
core.integrateSignal(0, 1, 1e-13);`,
        },
        {
          id: 'mobile',
          label: 'RN / Expo',
          kind: 'BRIDGE',
          artifact: 'react-native.ts · libcore.a',
          wiring: 'Metro 플러그인이 기존 import를 비동기 네이티브 브리지에 연결',
          callSiteCode: `import { integrateSignal } from './src/core';
await integrateSignal(0, 1, 1e-13);`,
        },
      ],
    },
  },
  strengths: {
    title: '코어는 하나. 호스트별 연결은 자동으로.',
    sub: '브라우저와 서버가 같은 계산 규칙을 공유하고, 타입 선언과 런타임 연결 코드를 반복해서 작성하지 않습니다.',
    items: [
      { title: '같은 로직을 다시 쓰지 않습니다', body: '브라우저 미리보기는 WASM, 서버 파일 생성은 네이티브. 이미지, 검증 규칙, 계산 엔진의 소스는 하나로 유지합니다.', link: '픽셀 일치 데모' },
      { title: '타입이 있는 클라이언트를 생성합니다', body: '호환되는 named export에서 매개변수명, 타입, JSDoc을 읽어 호스트별 클라이언트를 만듭니다. 기본 경로에는 별도 ABI 선언이 필요 없습니다.', link: '타입 추론과 설정' },
      { title: '지원 번들러에서는 기존 import를 유지합니다', body: 'Vite나 Next.js webpack의 드롭인 플러그인이 기존 core import를 컴파일된 클라이언트에 연결합니다. Turbopack 등에서는 생성 패키지를 직접 가져옵니다.', link: '호스트별 연결 보기' },
      { title: '배포 전에 호환성 변경을 잡습니다', body: '생성된 계약을 CI에서 비교해 export 삭제나 시그니처 변경을 실패로 처리할 수 있습니다. 동작의 정확성은 별도 테스트로 확인합니다.', link: 'CI 계약 검사' },
      { title: '개발 중 같은 빌드를 반복하지 않습니다', body: 'build --watch로 코어 편집을 따라가고, 변경이 없으면 빌드 캐시를 사용합니다. doctor로 도구와 생성 클라이언트 연결 상태를 확인합니다.', link: '빠른 시작과 doctor' },
    ],
  },
  usage: {
    title: '언제, 어떻게 쓰나요',
    sub: '공유할 계산을 코어에 두고, UI·파일 인코딩·네트워크는 각 호스트에 남깁니다.',
    steps: [
      {
        title: '코어 작성',
        body: '무거운 연산을 src/core.ts에 평범한 TypeScript 함수로 작성합니다.',
        code: 'export function sumRange(count: number): number',
        lang: 'ts',
      },
      {
        title: '빌드 한 번',
        body: '네이티브 라이브러리·WASM·호스트별 클라이언트가 한 번에 생성됩니다.',
        code: 'scriptca build --target both',
        lang: 'bash',
      },
      {
        title: '호출부 그대로',
        body: "번들러 플러그인이 './core' import를 컴파일된 클라이언트로 이어줍니다.",
        code: "import { sumRange } from './src/core'",
        lang: 'ts',
      },
    ],
    stepsNote: '번들러 없는 호스트(Bun·Node·Deno·Workers)는 createClient() 하나면 충분합니다.',
    goodTitle: '코어에 넣기 좋은 작업',
    goodItems: [
      '재귀·탐색 등 호출이 많은 계산 — 트리 순회, 백트래킹',
      '패스마다 버퍼를 새로 만드는 파이프라인·시뮬레이션',
      '브라우저 미리보기와 서버 출력이 공유할 이미지 처리',
      '호스트 간 같은 결과가 필요한 검증·계산 규칙',
    ],
    badTitle: 'TS에 남겨두세요',
    badItems: [
      '짧은 문자열을 자주 주고받는 호출 — 변환 비용이 반복됨',
      '한 번뿐인 가벼운 연산 — 오버헤드가 이득보다 큼',
    ],
    badHint: '경계를 넘어야 한다면 여러 작업을 하나의 코어 함수로 묶으세요.',
    benchLink: '수치 근거는 성능 섹션에서',
    sourceGuide: '빠른 시작 문서 열기',
    tasksTitle: '작업별 문서 바로가기',
    tasksSub: '필요한 단계만 바로 열어 명령과 설정 스니펫을 복사하세요.',
    tasksAll: '전체 문서 보기',
    tasks: [
      { topic: 'quickstart' as const, title: '빠른 시작', desc: '체크아웃 빌드부터 init · doctor · build · start 검증까지' },
      { topic: 'core-abi' as const, title: '코어와 타입 추론', desc: '제로 설정 우선순위, 지원 ABI 타입, scriptca.config.ts' },
      { topic: 'hosts' as const, title: '호스트별 연결', desc: 'Vite·Next.js·Nuxt·Electron·RN·Deno·Workers 설정' },
      { topic: 'ci-contracts' as const, title: 'CI 계약과 진단', desc: 'diff --fail-on-breaking, --watch, doctor 복구' },
      { topic: 'performance' as const, title: '성능과 경계 비용', desc: '네이티브/WASM 호출 지연, 문자열 비용, client.batch()' },
      { topic: 'troubleshooting' as const, title: '문제 해결', desc: 'postinstall, clang/zig, Turbopack, Android 실제 오류 해결' },
    ],
  },
  demo: {
    title: '같은 코어가 만드는 같은 결과',
    sub: '브라우저 WASM과 Node 네이티브 빌드가 만든 픽셀과 수식 결과를 직접 확인하세요.',
    nextQuickstart: '내 프로젝트에 코어 붙이기',
    nextHosts: '호스트별 연결 보기',
    run: '실행',
    running: '측정 중…',
    result: '결과',
    wasmTime: 'WASM',
    jsTime: '순수 JS',
    avgOf: '라운드 절사평균',
    callsUnit: '회',
    faster: '빠름',
    nearTie: '비슷한 시간 (차이 5% 미만)',
    tabs: {
      image: {
        label: '이미지 생성',
        abi: 'RGBA → PNG',
        copyArgs: '입력값 복사',
        code: `// 브라우저: Vite 드롭인이 WASM 실행
import { mandelbrotRgba } from '../../core';
const preview = mandelbrotRgba(...args);

// Node: 같은 코어의 네이티브 빌드 실행
const native = createClientSync();
const reference = native.mandelbrotRgba(...args);`,
        source: 'site/src/core.ts · mandelbrotRgba',
        presetLabel: '이미지 프리셋',
        presets: { overview: '전체 보기', spiral: '소용돌이', valley: '골짜기' },
        canvasLabel: '브라우저 WASM이 생성한 만델브로 프랙털 이미지',
        browserLabel: '브라우저 WASM',
        browserPng: '브라우저 PNG',
        nativePng: 'Node 네이티브 PNG',
        sourceLink: '재현 방법',
        status: { loading: '픽셀 계산·검증 중…', match: '네이티브와 픽셀 일치', mismatch: '네이티브와 픽셀 불일치', unavailable: '기준값을 확인할 수 없음', renderError: '이미지 생성 실패' },
        note: '속도 비교가 아닙니다. 압축 전 RGBA의 SHA-256으로 두 실행 경로의 픽셀 일치를 확인합니다.',
      },
      calcium: {
        label: 'Calcium 계산 엔진',
        desc: '시트의 수식을 편집해 보세요. 같은 계산 코어를 브라우저와 서버에서 재사용하는 예제입니다.',
        abi: '수식 입력 · 증분 재계산',
        code: `const engine = await createClient();
engine.wbSetFormula(idx, enc('=SUM(A1:A5)'));
engine.wbRecalcDirty();
const value = engine.wbGet(idx);`,
        source: 'examples/calcium/src/core.ts',
        sheetTitle: '시트 · 8×15',
        fxLabel: '수식',
        gridLabel: 'calcium 시트',
        fxHint: 'Enter · Esc · 방향키 · #ERR!',
        functionsHint: 'SUM · AVERAGE · IF · LET · LAMBDA · …',
        loadingEngine: '엔진 로딩…',
        engineErrorTitle: '엔진을 불러오지 못했습니다',
        engineErrorBody: 'WASM 초기화에 실패했습니다. 다시 시도해 주세요.',
        raceTitle: '10만 셀 재계산',
        raceRun: '측정',
        stageBuilding: '북 빌드 중…',
        stageFull: '전체 재계산…',
        stageIncr: '증분 재계산…',
        fullLabel: '전체 · benchRecalc(1)',
        incrLabel: '증분 · benchRecalcDirty(1)',
        cells: '100,000셀',
        medianOf: '7회 중앙값',
        parityOk: '체크섬 일치',
        parityBad: '체크섬 불일치',
        faster: '더 빠름',
        raceNote: '증분은 전체 체크섬 스캔을 포함합니다. 실행 시간은 브라우저마다 달라집니다.',
      },
      signal: {
        label: '수치 적분',
        desc: '같은 적응형 심프슨 알고리즘으로 신호 아래 면적을 구합니다. 오차가 큰 구간만 재귀적으로 나누며, 0–1과 0–0.875 구간을 번갈아 측정합니다.',
        mismatch: 'WASM과 JS의 계산값이 일치하지 않아 속도 비교를 중단했습니다.',
      },
      pipeline: {
        label: '버퍼 파이프라인',
        desc: 'WASM과 JS 모두 세 패스마다 새 버퍼를 할당합니다. 환경에 따라 승자가 달라지며 버퍼 재사용 구현과의 비교는 아닙니다.',
        size: '크기 (64–2048 KB)',
      },
      fib: {
        label: '재귀 호출',
        desc: '같은 알고리즘을 비교합니다. 재귀는 호출이 많은 예제이며, 반복 구현이 문제 자체를 푸는 데 더 효율적입니다.',
        modeLabel: '구현',
        modeLabels: { iter: '반복', tree: '재귀' },
        n: 'n (10–78)',
        nTree: 'n (24–34)',
      },
    },
    errorTitle: '데모 코어를 불러오지 못했습니다',
    errorBody: 'WASM 모듈 초기화에 실패했습니다. 콘솔을 확인하거나 다시 시도하세요.',
    retry: '다시 시도',
    loading: '데모 로딩 중',
  },
  hosts: {
    title: '앱이 도는 곳 어디서나',
    sub: '번들러 플러그인 또는 export 조건으로 호스트별 클라이언트를 연결합니다.',
    routerLink: '호스트별 빌드와 호출 예제 보기',
    filters: [
      { id: 'all' as HostCategory, label: '전체 (11)' },
      { id: 'dropin' as HostCategory, label: '번들러 드롭인 (6)' },
      { id: 'conditions' as HostCategory, label: '조건 경로 (4)' },
      { id: 'native' as HostCategory, label: '네이티브 런타임 (1)' },
    ],
    columns: { host: '호스트', how: '연결 방식', verified: '검증 버전' },
    rows: [
      { host: 'Vite', category: 'dropin' as const, how: '자동 드롭인, resolveId가 내장 리졸버보다 먼저 실행', verified: 'Vite 6 dev + build' },
      { host: 'Next.js (webpack)', category: 'dropin' as const, how: '클라이언트 그래프는 브라우저 드롭인, 서버는 node 클라이언트', verified: 'Next 16.4.2' },
      { host: 'Next.js (Turbopack)', category: 'conditions' as const, how: 'resolve 훅이 없어 export 조건 경로 사용', verified: 'Next 16.4.2' },
      { host: 'React Native / Expo', category: 'dropin' as const, how: 'metro.config.js에 withScriptcaMetro()', verified: 'Metro 0.87 · RN 0.88 · Expo 58' },
      { host: 'Electron', category: 'dropin' as const, how: '메인은 네이티브, 렌더러는 WASM 드롭인', verified: 'Electron 33 실물 런타임' },
      { host: 'Astro · SvelteKit · Nuxt · SolidStart', category: 'dropin' as const, how: 'Vite 플러그인 등록 (@unikit-bridge/scriptca/vite)', verified: 'Astro 5.18 · Nuxt 4.6 등' },
      { host: 'Bun · Node', category: 'native' as const, how: '네이티브 공유 라이브러리, bun:ffi / 타입 N-API 애드온', verified: '실물 런타임 호출' },
      { host: 'Deno', category: 'conditions' as const, how: 'deno 플레이버(컴파일된 .js)가 node보다 먼저 해석', verified: 'Deno 2.9' },
      { host: 'Cloudflare Workers', category: 'conditions' as const, how: 'workerd 조건 — 정적 WASM import', verified: 'wrangler 4.151' },
      { host: 'Lynx (Rspeedy)', category: 'conditions' as const, how: 'Rspack 리졸버에 JS 훅이 없어 조건 경로 사용', verified: 'Rspeedy 0.18.2' },
      { host: 'Rollup', category: 'dropin' as const, how: '동일 플러그인, 표준 resolveId 훅', verified: 'rollup 4' },
    ],
  },
  bench: {
    title: 'WASM이 더 빠른 경우',
    sub: '동일 알고리즘과 입력으로 비교했습니다. 아래는 M1 Max · Chrome 158에서 확인한 결과이며, 직접 실행하면 내 브라우저의 수치를 볼 수 있습니다.',
    signal: { title: '적응형 수치 적분' },
    recursion: { title: '호출이 많은 재귀', scope: 'fib(30)과 fib(29)를 번갈아 실행한 실측입니다. 더 효율적인 반복 알고리즘과 비교한 수치는 아닙니다.' },
    liveNote: '작업을 고르고 실행하면 이 브라우저의 WASM과 JS 시간을 나란히 보여줍니다.',
    workloadLabel: '비교할 작업',
    caveatTitle: '환경과 작업에 따라 달라집니다',
    caveat: '파이프라인은 이전 Linux 실측에서 WASM이 앞섰지만 이번 Chrome에서는 JS가 빨랐습니다. 이미지 생성이나 작은 호출까지 WASM이 빠르다는 뜻은 아닙니다.',
    browserEvidence: '이전 브라우저별 결과와 측정 방법',
    method: '이번 측정값과 재현 방법',
    tryLive: '내 브라우저에서 성능 비교하기',
  },
  ecosystem: {
    eyebrow: 'UniKit 제품군 안내',
    title: '기존 bare React Native 앱을 macOS·Linux에서 실행하려는 경우',
    sub: '코어를 컴파일할 때와 앱을 실행할 때 쓰는 도구가 다릅니다.',
    scriptcaBadge: '이 프로젝트',
    scriptcaTitle: 'scriptca',
    scriptcaBody: 'TypeScript 계산 코어 하나를 네이티브 라이브러리와 WASM으로 컴파일하고, 웹·서버·모바일 호스트별 타입 클라이언트를 생성합니다.',
    scriptcaAction: 'scriptca 문서 보기',
    engineBadge: '독립 제품',
    engineTitle: 'UniKit Engine',
    engineBody: '기존 bare React Native 앱을 macOS와 Linux에서 웹뷰 없이 실행합니다.',
    engineDisclaimer: '모바일 브리지를 사용하는 앱이라면 데스크톱에서도 코어를 호출할 수 있는지 따로 확인하세요.',
    engineProductLink: 'UniKit Engine 소개',
    engineDocsLink: 'Engine 문서',
    engineBoundaryLink: '두 도구 비교',
  },
  docsPage: {
    eyebrow: 'scriptca 문서',
    title: '개발 문서',
    sub: '코어 작성, 호스트 연결, CI 계약 검사, 문제 해결까지 작업 순서대로 찾으세요.',
    searchPlaceholder: '문서 주제 필터…',
    markdownSource: 'GitHub docs/',
    tocLabel: '문서 목차',
    noResults: '일치하는 주제가 없습니다.',
    nextTitle: '다음 행동',
  },
  footer: {
    tagline: '하나의 TypeScript 코어, 모든 런타임.',
    links: {
      docs: '문서',
      github: 'GitHub',
      unikit: 'UniKit 포털',
      engine: 'UniKit Engine',
      engineDocs: 'Engine 문서',
      benchmarks: '벤치마크',
    },
    license: 'MIT License',
  },
  common: {
    copy: '복사',
    copyFailed: '직접 선택해 복사하세요',
    copied: '복사됨',
  },
};

export default ko;
