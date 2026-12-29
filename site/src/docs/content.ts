import type { Lang } from '../i18n/types';
import { GITHUB_URL, UNIKIT_ENGINE_DOCS_URL, UNIKIT_ENGINE_URL, UNIKIT_URL } from '../site';

export const DOC_TOPIC_IDS = [
  'overview',
  'quickstart',
  'core-abi',
  'hosts',
  'ci-contracts',
  'performance',
  'troubleshooting',
  'unikit-engine',
] as const;

export type DocTopicId = (typeof DOC_TOPIC_IDS)[number];
export type DocGroup = 'workflow' | 'reference';

export type DocCallout = {
  tone: 'note' | 'boundary';
  title: string;
  body: string;
  links?: { label: string; href: string; external?: boolean; topic?: DocTopicId }[];
};

export type DocCodeSample = {
  title: string;
  lang: string;
  code: string;
};

export type DocTable = {
  headers: string[];
  rows: string[][];
};

export type DocSection = {
  id: string;
  title: string;
  body?: string[];
  bullets?: string[];
  code?: DocCodeSample[];
  table?: DocTable;
  callout?: DocCallout;
  embedTargetRouter?: boolean;
};

export type DocNextAction =
  | { kind: 'topic'; topic: DocTopicId; label: string; hint: string }
  | { kind: 'home'; hash: string; label: string; hint: string }
  | { kind: 'external'; href: string; label: string; hint: string };

export type DocTopic = {
  id: DocTopicId;
  group: DocGroup;
  navLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  callout?: DocCallout;
  sections: DocSection[];
  nextActions: DocNextAction[];
};

const koTopics: DocTopic[] = [
  {
    id: 'overview',
    group: 'workflow',
    navLabel: '문서 안내',
    eyebrow: '시작하기 전에',
    title: '작업에 맞는 경로 고르기',
    lead: 'scriptca는 TypeScript 계산 코어 하나를 네이티브 라이브러리(.so/.dylib/.dll/.a)와 WebAssembly(.wasm)로 컴파일하고 호스트별 타입 클라이언트를 생성합니다.',
    callout: {
      tone: 'boundary',
      title: '기존 bare React Native 앱을 macOS·Linux에서 실행하려는 경우',
      body: '기존 bare React Native 앱을 macOS나 Linux에서 웹뷰 없이 열려면 별도 런타임인 UniKit Engine을 사용하세요. scriptca 코어 연결은 따로 검증해야 합니다.',
      links: [
        { label: 'UniKit Engine 소개', href: UNIKIT_ENGINE_URL, external: true },
        { label: 'Engine 문서 보기', href: UNIKIT_ENGINE_DOCS_URL, external: true },
        { label: '제품 구분 자세히 보기', href: '/docs?topic=unikit-engine', topic: 'unikit-engine' },
      ],
    },
    sections: [
      {
        id: 'what-scriptca-does',
        title: '1. scriptca가 맡는 범위',
        body: [
          'UI, 파일 인코딩, 네트워크는 각 호스트에 남기고, 여러 플랫폼이 같은 결과를 내야 하는 계산·검증·이미지 커널·스프레드시트 엔진만 src/core.ts에 둡니다.',
          '기본 타깃은 네이티브(lib{name}.a → 공유 라이브러리 + 타입 N-API 애드온)이며, 브라우저나 엣지 런타임에서는 --target wasm 또는 --target both로 WASM을 함께 생성합니다.',
        ],
        table: {
          headers: ['하려는 작업', '바로 갈 문서', '결과물'],
          rows: [
            ['로컬 체크아웃에서 첫 코어 빌드·실행', '빠른 시작', 'init → doctor → build → start 검증 경로'],
            ['코어 함수 시그니처와 타입 제약 확인', '코어와 타입 추론', '제로 설정 추론 규칙과 scriptca.config.ts'],
            ['Vite·Next.js·Electron·RN·Deno·Workers 연결', '호스트별 연결', '드롭인 플러그인 vs export 조건 경로'],
            ['CI에서 API 깨짐 차단과 상태 진단', 'CI 계약과 진단', 'contract.json diff · build --watch · doctor'],
            ['호출 지연·문자열 비용·배치 호출 이해', '성능과 경계 비용', '실측 수치와 경계 설계 원칙'],
            ['설치·링커·번들러·안드로이드 오류 해결', '문제 해결', '실제 발생한 오류 메시지와 검증된 해결책'],
          ],
        },
      },
      {
        id: 'install-state',
        title: '2. 현재 배포 상태와 권장 흐름',
        body: [
          '@unikit-bridge/scriptca CLI는 아직 npm 공개 전이므로, 지금 바로 실행하려면 저장소를 받아 한 번 빌드한 뒤 --from 옵션으로 앱을 스캐폴드합니다.',
          '툴체인과 CLI는 Bun ≥ 1.2에서 실행됩니다. 생성된 클라이언트는 Node, 브라우저, Deno, Cloudflare Workers, Electron, React Native 등에서 Bun 없이 동작합니다.',
        ],
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'quickstart', label: '빠른 시작', hint: '저장소 체크아웃에서 첫 코어 실행하기' },
      { kind: 'home', hash: '#demo', label: '라이브 데모 보기', hint: '브라우저 WASM과 Node 네이티브 픽셀 비교' },
      { kind: 'external', href: `${GITHUB_URL}/blob/main/docs/README.ko.md`, label: 'GitHub docs/README.ko.md', hint: '저장소 마크다운 문서 색인 열기' },
    ],
  },
  {
    id: 'quickstart',
    group: 'workflow',
    navLabel: '빠른 시작',
    eyebrow: '5분 실행 경로',
    title: '첫 네이티브·WASM 코어 실행하기',
    lead: '저장소 체크아웃에서 툴체인을 한 번 빌드하고, 별도 앱 폴더를 생성해 doctor → build → start까지 끝까지 확인합니다.',
    sections: [
      {
        id: 'requirements',
        title: '1. 준비 도구 확인',
        bullets: [
          'Bun ≥ 1.2 (툴체인·CLI 실행 환경)',
          'clang 또는 gcc의 cc (macOS: xcode-select --install, Debian/Ubuntu: sudo apt install clang)',
          'WASM(--target wasm) 및 Android 크로스 빌드용 zig 0.13.x는 미설치 시 첫 빌드에서 사용자 캐시에 자동 설치됩니다(CI에서 끄려면 SCRIPTCA_NO_AUTO_TOOLS=1).',
        ],
      },
      {
        id: 'path-a',
        title: '2. 저장소 체크아웃에서 앱 만들기 (현재 동작 경로)',
        body: [
          '먼저 모노레포를 한 번 빌드해 조립된 @unikit-bridge/scriptca 패키지를 만듭니다.',
        ],
        code: [
          {
            title: '1) 툴체인 빌드 (최초 1회)',
            lang: 'bash',
            code: `git clone https://github.com/loopy-lim/scriptca
cd scriptca
bun install
bun run build`,
          },
          {
            title: '2) 새 앱 스캐폴드와 실행',
            lang: 'bash',
            code: `bun <checkout-path>/packages/cli/dist/index.js init demo --host bun --from <checkout-path>
cd demo
bun install
bun run doctor
bun run build
bun start
# → {"sum":42,"hi":"hello, bun"}`,
          },
        ],
      },
      {
        id: 'edit-loop',
        title: '3. 코어 수정 → 자동 추론 → 재빌드',
        body: [
          'src/core.ts에 호환되는 TypeScript 함수를 추가하면 exports를 따로 적지 않아도 타입에서 자동 추론합니다. 입력이 변하지 않으면 빌드 캐시가 적용됩니다(콜드 ~1.1초 → 캐시 ~166ms).',
        ],
        code: [
          {
            title: 'src/core.ts',
            lang: 'ts',
            code: `/** 두 수를 곱합니다. */
export function mul(a: number, b: number): number {
  return a * b;
}`,
          },
          {
            title: 'src/main.ts',
            lang: 'ts',
            code: `import { createClient } from '@unikit-bridge/scriptca-client';

const client = await createClient();
console.log(client.add(20, 22), client.mul(20, 22));
client.dispose();`,
          },
        ],
      },
      {
        id: 'path-b',
        title: '4. npm 공개 후 경로',
        body: [
          '@unikit-bridge/scriptca가 npm에 배포된 뒤에는 체크아웃 빌드 없이 아래 한 줄로 바로 스캐폴드할 수 있습니다.',
        ],
        code: [
          {
            title: 'Terminal (npm 배포 후)',
            lang: 'bash',
            code: `bunx @unikit-bridge/scriptca init demo --host bun
cd demo && bun install && bun run doctor && bun run build && bun start`,
          },
        ],
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'core-abi', label: '코어와 타입 추론', hint: '지원 타입과 제로 설정 규칙 보기' },
      { kind: 'topic', topic: 'hosts', label: '호스트별 연결', hint: 'Vite·Next.js·RN·Workers에 붙이기' },
      { kind: 'topic', topic: 'troubleshooting', label: '문제 해결', hint: 'clang·zig·postinstall 오류 대응' },
    ],
  },
  {
    id: 'core-abi',
    group: 'workflow',
    navLabel: '코어와 타입 추론',
    eyebrow: '제로 설정 · ABI 규칙',
    title: '코어 작성과 자동 추론 규칙',
    lead: '별도 설정 파일 없이도 package.json과 src/core.ts에서 이름·진입점·exports를 추론합니다. 필요한 값만 scriptca.config.ts로 고정하세요.',
    sections: [
      {
        id: 'zero-config',
        title: '1. 제로 설정 추론 우선순위',
        body: ['명시적 설정이 항상 추론보다 우선합니다. 설정 파일이 없어도 표준 위치에 코어가 있으면 바로 빌드됩니다.'],
        table: {
          headers: ['항목', '자동 추론 기준'],
          rows: [
            ['exports', '진입점 파일에서 ABI로 매핑 가능한 exported 함수의 TS 타입·매개변수명·JSDoc'],
            ['name', 'package.json의 name(@scope/pkg → scope_pkg), 없으면 디렉터리명'],
            ['entry', 'src/core.ts → core.ts → src/index.ts → index.ts 순서로 첫 존재 파일'],
            ['prefix', 'name + "_"'],
            ['outDir', '.scriptca'],
            ['target', 'native (브라우저·엣지용 WASM은 --target wasm 또는 --target both로 선택)'],
          ],
        },
        code: [
          {
            title: 'scriptca.config.ts (선택 사항)',
            lang: 'ts',
            code: `import { defineConfig } from '@unikit-bridge/scriptca/core';

export default defineConfig({
  name: 'mycore',
  entry: 'src/core.ts',
});`,
          },
        ],
      },
      {
        id: 'abi-types',
        title: '2. 지원하는 ABI 타입과 제약',
        bullets: [
          '기본 지원 타입: number(→ f64), string, boolean(→ bool), Uint8Array(→ bytes)',
          '64비트 정수(i64/u64): scriptc ≥ 0.4에서 scriptca.json에 "params": ["i64"]로 선언하고 TS 타입은 number를 유지합니다. 컴파일러가 ±(2^53 − 1) 범위를 증명할 수 있어야 합니다.',
          'bigint는 지원하지 않습니다(SC4003). type Hex = u32 같은 별칭 대신 일반 number를 사용하세요.',
          '네이티브 경계에서 string과 Uint8Array는 (ptr, len) 입력과 (out_ptr, out_len) 출력으로 전달됩니다.',
        ],
      },
      {
        id: 'what-belongs',
        title: '3. 코어에 둘 작업 vs TS에 남길 작업',
        table: {
          headers: ['코어(src/core.ts)에 적합', '일반 TypeScript에 유지'],
          rows: [
            ['브라우저 미리보기와 서버 산출물이 픽셀·결과까지 일치해야 하는 계산', '짧은 문자열을 잘게 자주 주고받는 호출(마샬링 비용 누적)'],
            ['재귀·탐색·수치 적분·수식 재계산처럼 호출당 연산량이 큰 로직', '한 번 실행되는 단순 사칙연산·가벼운 포맷팅'],
            ['여러 호스트가 공유하는 검증·규칙 엔진', 'DOM, HTTP, 파일 시스템, PNG 인코딩 등 호스트 종속 I/O'],
          ],
        },
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'hosts', label: '호스트별 연결', hint: '생성된 클라이언트를 앱에 연결하기' },
      { kind: 'topic', topic: 'performance', label: '성능과 경계 비용', hint: '문자열 마샬링과 batch() 비용 확인' },
      { kind: 'topic', topic: 'ci-contracts', label: 'CI 계약과 진단', hint: 'contract.json으로 API 변경 막기' },
    ],
  },
  {
    id: 'hosts',
    group: 'workflow',
    navLabel: '호스트별 연결',
    eyebrow: '드롭인 · 조건 경로',
    title: '프레임워크와 런타임별 연결',
    lead: '모든 빌드는 node_modules/@unikit-bridge/scriptca-client 패키지를 연결합니다. 지원하는 번들러에서는 플러그인으로 기존 ./src/core import를 그대로 유지할 수 있습니다.',
    sections: [
      {
        id: 'interactive-router',
        title: '1. 타깃별 산출물과 호출부 미리보기',
        body: ['호스트를 골라 생성되는 파일과 실제 호출 코드를 확인하세요.'],
        embedTargetRouter: true,
      },
      {
        id: 'vite-meta',
        title: '2. Vite · Astro · SvelteKit · Nuxt · Remix · SolidStart',
        body: [
          'Vite 계열 프레임워크는 @unikit-bridge/scriptca/vite 플러그인을 등록하면 기존 core import를 브라우저 WASM 드롭인으로 전환합니다. 브라우저 드롭인은 top-level await을 쓰므로 build.target을 es2022로 맞추세요.',
        ],
        code: [
          {
            title: 'vite.config.ts (Vite / Astro / SvelteKit / SolidStart)',
            lang: 'ts',
            code: `import scriptca from '@unikit-bridge/scriptca/vite';

export default {
  plugins: [scriptca()],
  build: { target: 'es2022' },
};`,
          },
          {
            title: 'nuxt.config.ts (Nuxt 4는 root 명시 필요)',
            lang: 'ts',
            code: `import scriptca from '@unikit-bridge/scriptca/vite';

export default defineNuxtConfig({
  ssr: false,
  vite: {
    plugins: [scriptca({ root: import.meta.dirname })],
    build: { target: 'es2022' },
  },
});`,
          },
        ],
      },
      {
        id: 'nextjs',
        title: '3. Next.js (webpack vs Turbopack)',
        body: [
          'webpack 경로에서는 클라이언트 그래프에 브라우저 드롭인을, 서버 그래프에 node 클라이언트를 자동 연결합니다. Turbopack에는 JS resolve 훅이 없으므로 withScriptcaAsync()로 빌드·링크한 뒤 @unikit-bridge/scriptca-client를 직접 import합니다.',
        ],
        code: [
          {
            title: 'next.config.mjs (webpack 드롭인)',
            lang: 'js',
            code: `import { withScriptca } from '@unikit-bridge/scriptca/next';
export default withScriptca({}); // next dev / next build --webpack`,
          },
          {
            title: 'next.config.mjs (Turbopack 조건 경로)',
            lang: 'js',
            code: `import { withScriptcaAsync } from '@unikit-bridge/scriptca/next';
export default await withScriptcaAsync({}); // import { createClient } from '@unikit-bridge/scriptca-client'`,
          },
        ],
      },
      {
        id: 'deno-workers-electron',
        title: '4. Deno · Cloudflare Workers · Electron',
        bullets: [
          'Deno: Bun에서 scriptca build --target wasm --hosts deno를 실행한 뒤, deno run -A로 컴파일된 deno.js 조건 경로를 사용합니다.',
          'Cloudflare Workers: --hosts workers 빌드 후 workerd 조건이 정적 CompiledWasm import를 사용하므로 fetch나 top-level await이 필요 없습니다.',
          'Electron: 메인 프로세스는 @unikit-bridge/scriptca-client(컴파일된 node .js)를 호출하고, 렌더러는 Vite/Webpack 드롭인과 커스텀 프로토콜로 WASM을 불러옵니다.',
        ],
      },
      {
        id: 'rn-expo-tauri-lynx',
        title: '5. React Native · Expo · Tauri · Lynx',
        body: [
          'React Native와 Expo는 Metro 플러그인(withScriptcaMetro)으로 드롭인을 연결합니다. Android에서는 scriptca build --platform android가 arm64 .so와 Kotlin 모듈을 미리 생성하며, Expo config plugin(@unikit-bridge/scriptca/expo)이 별도 CMake 없이 jniLib으로 연결합니다.',
          'Tauri는 Rust 셸에 lib{name}.a를 링크하고 @unikit-bridge/scriptca/tauri 브리지를 사용합니다. Lynx(Rspeedy)는 ScriptcaRspackPlugin과 @unikit-bridge/scriptca-client 조건 경로를 사용합니다.',
        ],
        code: [
          {
            title: 'metro.config.js (React Native / Expo)',
            lang: 'js',
            code: `const { getDefaultConfig } = require('expo/metro-config');
const { withScriptcaMetro } = require('@unikit-bridge/scriptca/react-native/metro');

module.exports = withScriptcaMetro(getDefaultConfig(__dirname));`,
          },
        ],
        callout: {
          tone: 'boundary',
          title: 'macOS·Linux 데스크톱에서 기존 bare RN 앱을 돌리려는 경우',
          body: 'UniKit Engine은 macOS와 Linux용 데스크톱 런타임입니다. 아래 모바일 브리지 설정은 Engine에 적용되지 않습니다.',
          links: [
            { label: 'UniKit Engine 소개', href: UNIKIT_ENGINE_URL, external: true },
            { label: 'Engine 문서', href: UNIKIT_ENGINE_DOCS_URL, external: true },
          ],
        },
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'ci-contracts', label: 'CI 계약과 진단', hint: 'diff와 doctor로 배포 안전장치 추가' },
      { kind: 'home', hash: '#hosts', label: '호스트 매트릭스 보기', hint: '11개 호스트 검증 현황 필터링' },
      { kind: 'external', href: `${GITHUB_URL}/blob/main/docs/hosts.md`, label: 'GitHub docs/hosts.md', hint: '저장소 호스트 문서 원문 보기' },
    ],
  },
  {
    id: 'ci-contracts',
    group: 'workflow',
    navLabel: 'CI 계약과 진단',
    eyebrow: '운영 · 안전장치',
    title: 'CI 계약 검사, 워치 모드, doctor 진단',
    lead: '빌드마다 생성되는 contract.json을 비교해 배포 전 호환성 깨짐을 차단하고, 개발 중에는 watch와 doctor로 링크 상태를 유지합니다.',
    sections: [
      {
        id: 'contract-gate',
        title: '1. CI에서 브레이킹 변경 차단',
        body: [
          'scriptca build는 .scriptca/contract.json에 현재 export 시그니처와 해시를 기록합니다. CI에서 scriptca diff --fail-on-breaking을 실행하면 export 삭제나 시그니처 변경 시 종료 코드 1로 실패합니다.',
        ],
        code: [
          {
            title: 'CI 검증 명령',
            lang: 'bash',
            code: `scriptca build
scriptca diff --fail-on-breaking`,
          },
        ],
      },
      {
        id: 'watch-and-doctor',
        title: '2. 개발 루프: --watch와 doctor',
        bullets: [
          'scriptca build --watch: Turbopack·Bun·Node 등 자체 번들러 훅이 없는 환경에서 코어와 설정 변경을 감지해 재빌드합니다. 오류가 나도 워처는 종료되지 않습니다.',
          'scriptca build --force: 빌드 캐시나 .scriptca/addon-failed 마커를 무시하고 처음부터 다시 컴파일합니다.',
          'scriptca doctor: Bun, scriptc, clang/zig 및 node_modules/@unikit-bridge/scriptca-client 링크 상태를 점검하고 깨진 링크를 복구합니다.',
        ],
        code: [
          {
            title: '로컬 진단과 워치',
            lang: 'bash',
            code: `scriptca doctor
scriptca build --watch`,
          },
        ],
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'performance', label: '성능과 경계 비용', hint: '호출당 지연과 배치 호출 기준 보기' },
      { kind: 'topic', topic: 'troubleshooting', label: '문제 해결', hint: '실제 빌드·실행 오류 해결책 찾기' },
    ],
  },
  {
    id: 'performance',
    group: 'reference',
    navLabel: '성능과 경계 비용',
    eyebrow: '측정 근거 · 트레이드오프',
    title: '성능 수치와 경계 비용의 정직한 기준',
    lead: '숫자 계산 호출은 수십 나노초 수준이지만, 문자열 왕복은 복사와 UTF-8 인코딩 비용이 발생합니다. 경계를 한 번 넘을 때 충분한 계산을 묶으세요.',
    sections: [
      {
        id: 'headline-numbers',
        title: '1. 측정된 호출·빌드 지표',
        table: {
          headers: ['항목', '측정값', '비고'],
          rows: [
            ['Node 타입 N-API 애드온', '~24.5 ns/call', 'M1 Max 기준, 생성된 .node 직접 바인딩'],
            ['Bun 네이티브 호출', '~47 ns/call', '숫자 호출은 bun:ffi, 문자열/바이트는 애드온 C 경로'],
            ['브라우저 WASM 호출', '~48 ns/call', '초기화 이후 warm 호출 기준'],
            ['문자열 왕복 호출', '~0.66–1.0 µs', '복사 1회 + UTF-8 인코딩/디코딩 포함(linux-x64)'],
            ['빌드 시간 (콜드 → 캐시)', '~1.1 s → ~166 ms', '입력 변경 없을 때 6.4× 단축'],
          ],
        },
      },
      {
        id: 'batch-api',
        title: '2. 작은 호출이 많을 때: client.batch()',
        body: [
          '짧은 문자열 호출을 수천 번 따로 넘기면 일반 TypeScript보다 약 2배 느려질 수 있습니다. 가능하면 여러 단계를 하나의 코어 함수로 합치거나 client.batch()로 한 번의 경계 통과에 묶으세요.',
        ],
        code: [
          {
            title: '배치 호출 예시',
            lang: 'ts',
            code: `const results = client.batch([
  ['normalize', inputA],
  ['normalize', inputB],
  ['normalize', inputC],
]);`,
          },
        ],
      },
    ],
    nextActions: [
      { kind: 'home', hash: '#benchmarks', label: '브라우저 실측 돌려보기', hint: '수치 적분·재귀·파이프라인 직접 비교' },
      { kind: 'external', href: `${GITHUB_URL}/blob/main/BENCHMARK.md`, label: 'BENCHMARK.md 열기', hint: '전체 벤치마크 방법과 플랫폼별 결과' },
    ],
  },
  {
    id: 'troubleshooting',
    group: 'reference',
    navLabel: '문제 해결',
    eyebrow: '실제 오류와 해결책',
    title: '자주 만나는 빌드·런타임 오류',
    lead: '먼저 scriptca doctor를 실행해 도구와 링크 상태를 확인하세요. 아래는 개발 중 실제로 겪고 검증한 오류별 해결책입니다.',
    sections: [
      {
        id: 'install-errors',
        title: '1. 설치·스캐폴드 오류',
        table: {
          headers: ['증상 / 오류 메시지', '원인과 해결'],
          rows: [
            ['Blocked 1 postinstall (scriptc)', 'package.json에 "trustedDependencies": ["scriptc"]를 추가하고 bun install을 다시 실행합니다.'],
            ['@unikit-bridge/scriptca failed to resolve', 'npm 공개 전에는 저장소 빌드 후 --from <checkout-path> 옵션으로 스캐폴드하세요.'],
            ['Bun 1.4+ 업그레이드 후 워크스페이스 해석 실패', 'bunfig.toml에 [install] linker = "hoisted"를 유지하고 node_modules를 정리한 뒤 재설치합니다.'],
          ],
        },
      },
      {
        id: 'build-errors',
        title: '2. 컴파일·링커 오류',
        table: {
          headers: ['증상 / 오류 메시지', '원인과 해결'],
          rows: [
            ['clang (or cc) is required', 'macOS는 xcode-select --install, Debian/Ubuntu는 sudo apt install clang(또는 gcc)를 설치합니다.'],
            ['SC4003: bigint does not fit i64', 'bigint 대신 TS number를 유지하고 scriptca.json에 "params": ["i64"]를 선언한 뒤 범위를 ±(2^53 − 1) 이내로 제한하세요.'],
            ['SC4001: symbol declared twice', '충돌하는 export 이름이나 스킵된 함수의 중복 심볼을 정리합니다.'],
            ['addon: skipped', '치명적 오류가 아니며 일반 FFI 라이브러리로 계속 빌드됩니다. 원인 해결 후 scriptca build --force로 애드온을 다시 생성하세요.'],
          ],
        },
      },
      {
        id: 'host-errors',
        title: '3. 번들러·호스트별 주의사항',
        bullets: [
          'Turbopack에서 ./core가 TS 원본으로 남을 때: Turbopack은 JS resolve 훅이 없으므로 @unikit-bridge/scriptca-client를 직접 import하거나 next build --webpack을 사용하세요.',
          'Nuxt 4에서 src/core.ts를 못 찾을 때: Nuxt가 Vite root를 app/으로 옮기므로 scriptca({ root: import.meta.dirname })를 넘기세요.',
          'Deno에서 ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING: --hosts deno로 재빌드해 컴파일된 deno.js 조건이 node보다 앞에 오도록 갱신하세요.',
          'Android Expo 앱 실행 시 PlatformConstants 오류: 앱 Gradle에 별도 externalNativeBuild 블록을 추가하지 마세요. @unikit-bridge/scriptca/expo 플러그인은 사전 빌드된 .so를 jniLib으로만 배치합니다.',
        ],
      },
    ],
    nextActions: [
      { kind: 'external', href: `${GITHUB_URL}/blob/main/docs/troubleshooting.md`, label: '전체 troubleshooting.md 보기', hint: 'Electron WSL·Workers·Android 상세 항목 포함' },
      { kind: 'topic', topic: 'hosts', label: '호스트별 연결 다시 확인', hint: '프레임워크별 설정 스니펫 비교' },
    ],
  },
  {
    id: 'unikit-engine',
    group: 'reference',
    navLabel: 'UniKit Engine 안내',
    eyebrow: '데스크톱 앱 개발',
    title: 'scriptca와 UniKit Engine의 차이',
    lead: '계산 코드를 여러 앱에서 공유하려면 scriptca를, 기존 React Native 앱을 데스크톱에서 열려면 UniKit Engine을 사용하세요.',
    callout: {
      tone: 'boundary',
      title: '모바일 브리지를 사용 중이라면',
      body: 'Engine은 앱을 웹뷰 없이 실행하지만 모바일용 네이티브 모듈을 자동으로 옮겨 주지는 않습니다. 데스크톱에서 필요한 코어 호출을 별도로 확인하세요.',
      links: [
        { label: 'UniKit Engine 제품 페이지', href: UNIKIT_ENGINE_URL, external: true },
        { label: 'UniKit Engine 문서', href: UNIKIT_ENGINE_DOCS_URL, external: true },
      ],
    },
    sections: [
      {
        id: 'product-comparison',
        title: '1. 역할 구분',
        table: {
          headers: ['구분', 'scriptca (이 프로젝트)', 'UniKit Engine (독립 제품)'],
          rows: [
            ['핵심 역할', 'TypeScript 계산 코어를 네이티브·WASM으로 컴파일하고 호스트별 클라이언트를 생성', '기존 bare React Native 앱을 macOS·Linux에서 웹뷰 없이 실행하는 데스크톱 런타임'],
            ['주요 대상', '웹·서버·엣지·데스크톱·모바일에서 공유할 계산 로직(이미지, 수치, 수식 등)', '이미 운영 중인 bare React Native 앱의 macOS·Linux 비웹뷰 실행'],
            ['함께 쓰기', '별도 레이어의 독립 제품이며 상호 호환성을 전제하지 않습니다', 'Engine 관련 요구사항·제약은 UniKit Engine 문서를 직접 확인하세요'],
          ],
        },
      },
      {
        id: 'engine-links',
        title: '2. UniKit 공식 경로',
        bullets: [
          `UniKit Engine 소개: ${UNIKIT_ENGINE_URL}`,
          `UniKit Engine 문서: ${UNIKIT_ENGINE_DOCS_URL}`,
          `UniKit 전체 포털: ${UNIKIT_URL}`,
        ],
      },
    ],
    nextActions: [
      { kind: 'external', href: UNIKIT_ENGINE_URL, label: 'UniKit Engine 열기', hint: 'unikit.ll3.kr/engine' },
      { kind: 'external', href: UNIKIT_ENGINE_DOCS_URL, label: 'UniKit Engine 문서 열기', hint: 'unikit.ll3.kr/docs?topic=engine' },
      { kind: 'topic', topic: 'quickstart', label: 'scriptca 빠른 시작', hint: 'TypeScript 코어 컴파일부터 해보기' },
    ],
  },
];

const enTopics: DocTopic[] = [
  {
    id: 'overview',
    group: 'workflow',
    navLabel: 'Overview',
    eyebrow: 'Start here',
    title: 'Choose the right guide for your task',
    lead: 'scriptca compiles one TypeScript compute core (src/core.ts) into a native library (.so/.dylib/.dll/.a) and WebAssembly (.wasm), then generates typed per-host clients.',
    callout: {
      tone: 'boundary',
      title: 'Looking to run an existing bare React Native app on macOS or Linux?',
      body: 'UniKit Engine is an independent product — a non-WebView macOS/Linux runtime for existing bare React Native apps. It is a separate layer from scriptca; do not assume scriptca’s React Native/Expo bridge or compiled cores are compatible with UniKit Engine.',
      links: [
        { label: 'UniKit Engine overview', href: UNIKIT_ENGINE_URL, external: true },
        { label: 'UniKit Engine docs', href: UNIKIT_ENGINE_DOCS_URL, external: true },
        { label: 'Product boundary details', href: '/docs?topic=unikit-engine', topic: 'unikit-engine' },
      ],
    },
    sections: [
      {
        id: 'what-scriptca-does',
        title: '1. What scriptca owns',
        body: [
          'Keep UI, file encoding, and networking in each host. Move only the shared computation — image kernels, validation rules, numerical integration, spreadsheet engines — into src/core.ts.',
          'The default output is native (lib{name}.a → shared library + typed N-API addon). Add --target wasm or --target both when browsers or edge runtimes need WebAssembly.',
        ],
        table: {
          headers: ['Task', 'Guide', 'What you get'],
          rows: [
            ['Build and run your first core locally', 'Quick start', 'End-to-end checkout flow: init → doctor → build → start'],
            ['Learn type inference and ABI limits', 'Core & ABI', 'Zero-config inference table and scriptca.config.ts'],
            ['Wire Vite, Next.js, Electron, RN, Deno, Workers', 'Host integration', 'Bundler drop-in plugins vs export-conditions path'],
            ['Block breaking API changes in CI', 'CI & contracts', 'contract.json diff, build --watch, and doctor'],
            ['Understand call latency and marshaling cost', 'Performance', 'Measured native/WASM timings and batch() trade-offs'],
            ['Resolve install, linker, or bundler errors', 'Troubleshooting', 'Real error messages and verified fixes'],
          ],
        },
      },
      {
        id: 'install-state',
        title: '2. Current distribution status',
        body: [
          '@unikit-bridge/scriptca is not published to npm yet. To run it today, build the monorepo once and scaffold an app with --from <checkout-path>.',
          'The codegen CLI runs on Bun ≥ 1.2. Generated clients run on Node, browsers, Deno, Cloudflare Workers, Electron, and React Native without requiring Bun at runtime.',
        ],
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'quickstart', label: 'Quick start', hint: 'Build and run your first core from source' },
      { kind: 'home', hash: '#demo', label: 'Open live demo', hint: 'Compare browser WASM and native Node pixels' },
      { kind: 'external', href: `${GITHUB_URL}/blob/main/docs/README.md`, label: 'GitHub docs/README.md', hint: 'Browse the repository markdown docs index' },
    ],
  },
  {
    id: 'quickstart',
    group: 'workflow',
    navLabel: 'Quick start',
    eyebrow: '5-minute setup',
    title: 'Build and run your first core',
    lead: 'Build the workspace toolchain once, scaffold a standalone app outside the repo, and verify doctor → build → start end to end.',
    sections: [
      {
        id: 'requirements',
        title: '1. Prerequisites',
        bullets: [
          'Bun ≥ 1.2 (runs the CLI and codegen toolchain)',
          'clang or gcc’s cc (macOS: xcode-select --install, Debian/Ubuntu: sudo apt install clang)',
          'zig 0.13.x for --target wasm and Android cross-builds is auto-provisioned into your user cache on first run (opt out in CI with SCRIPTCA_NO_AUTO_TOOLS=1).',
        ],
      },
      {
        id: 'path-a',
        title: '2. From a checkout of this repo (works today)',
        body: ['Assemble the workspace packages once so packages/scriptca/dist exists, then scaffold with --from.'],
        code: [
          {
            title: '1) Build the toolchain once',
            lang: 'bash',
            code: `git clone https://github.com/loopy-lim/scriptca
cd scriptca
bun install
bun run build`,
          },
          {
            title: '2) Scaffold and run a standalone app',
            lang: 'bash',
            code: `bun <checkout-path>/packages/cli/dist/index.js init demo --host bun --from <checkout-path>
cd demo
bun install
bun run doctor
bun run build
bun start
# → {"sum":42,"hi":"hello, bun"}`,
          },
        ],
      },
      {
        id: 'edit-loop',
        title: '3. Edit → rebuild → run',
        body: [
          'Add any ABI-mappable exported function to src/core.ts and re-run build — exports are inferred from TypeScript types with nothing to declare. Unchanged inputs hit the build cache (~1.1 s cold → ~166 ms warm).',
        ],
        code: [
          {
            title: 'src/core.ts',
            lang: 'ts',
            code: `/** Multiplies two numbers. */
export function mul(a: number, b: number): number {
  return a * b;
}`,
          },
          {
            title: 'src/main.ts',
            lang: 'ts',
            code: `import { createClient } from '@unikit-bridge/scriptca-client';

const client = await createClient();
console.log(client.add(20, 22), client.mul(20, 22));
client.dispose();`,
          },
        ],
      },
      {
        id: 'path-b',
        title: '4. From npm (after publish)',
        body: ['Once @unikit-bridge/scriptca is published to npm, steps 1–2 collapse to a single command:'],
        code: [
          {
            title: 'Terminal (post-publish)',
            lang: 'bash',
            code: `bunx @unikit-bridge/scriptca init demo --host bun
cd demo && bun install && bun run doctor && bun run build && bun start`,
          },
        ],
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'core-abi', label: 'Core & ABI', hint: 'Check supported types and zero-config rules' },
      { kind: 'topic', topic: 'hosts', label: 'Host integration', hint: 'Wire Vite, Next.js, RN, or Workers' },
      { kind: 'topic', topic: 'troubleshooting', label: 'Troubleshooting', hint: 'Fix clang, zig, or postinstall issues' },
    ],
  },
  {
    id: 'core-abi',
    group: 'workflow',
    navLabel: 'Core & ABI',
    eyebrow: 'Zero-config · Type inference',
    title: 'Writing cores and ABI inference',
    lead: 'With a package.json and a core at a standard path, scriptca infers name, entry, and exports automatically. Add scriptca.config.ts only to override defaults.',
    sections: [
      {
        id: 'zero-config',
        title: '1. Zero-config inference priority',
        body: ['Explicit configuration always wins over inference.'],
        table: {
          headers: ['Field', 'Inferred from'],
          rows: [
            ['exports', 'TS types, parameter names, and JSDoc of ABI-mappable exported functions'],
            ['name', 'package.json name (@scope/pkg → scope_pkg), else directory name'],
            ['entry', 'First existing file of src/core.ts, core.ts, src/index.ts, index.ts'],
            ['prefix', 'name + "_"'],
            ['outDir', '.scriptca'],
            ['target', 'native (opt into WASM via --target wasm or --target both)'],
          ],
        },
        code: [
          {
            title: 'scriptca.config.ts (optional)',
            lang: 'ts',
            code: `import { defineConfig } from '@unikit-bridge/scriptca/core';

export default defineConfig({
  name: 'mycore',
  entry: 'src/core.ts',
});`,
          },
        ],
      },
      {
        id: 'abi-types',
        title: '2. Supported ABI types and limits',
        bullets: [
          'Default inferred types: number (→ f64), string, boolean (→ bool), Uint8Array (→ bytes).',
          'Wider integers (i64/u64): on scriptc ≥ 0.4, declare "params": ["i64"] in scriptca.json while keeping TS type number; scriptc proves values stay within ±(2^53 − 1).',
          'bigint is unsupported (SC4003). Avoid alias types like type Hex = u32 in core signatures; use plain number.',
          'Strings and byte buffers cross the native boundary via (ptr, len) in and (out_ptr, out_len) out.',
        ],
      },
      {
        id: 'what-belongs',
        title: '3. Put in the core vs keep in TypeScript',
        table: {
          headers: ['Good fit for src/core.ts', 'Keep in plain TypeScript'],
          rows: [
            ['Image kernels and rules that must match across browser preview and native server', 'Frequent tiny string round-trips where copy/UTF-8 cost dominates'],
            ['Call-heavy recursion, search, adaptive integration, formula recalculation', 'One-shot trivial arithmetic or light formatting'],
            ['Shared validation or domain engines across multiple hosts', 'DOM, HTTP, filesystem, and PNG/video encoding'],
          ],
        },
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'hosts', label: 'Host integration', hint: 'Connect the compiled client to your framework' },
      { kind: 'topic', topic: 'performance', label: 'Performance', hint: 'Review boundary costs and batch()' },
      { kind: 'topic', topic: 'ci-contracts', label: 'CI & contracts', hint: 'Enforce API compatibility in CI' },
    ],
  },
  {
    id: 'hosts',
    group: 'workflow',
    navLabel: 'Host integration',
    eyebrow: 'Drop-in · Export conditions',
    title: 'Connect frameworks and runtimes',
    lead: 'Every build links node_modules/@unikit-bridge/scriptca-client with per-environment export conditions. Supported bundlers can also redirect ./src/core imports directly.',
    sections: [
      {
        id: 'interactive-router',
        title: '1. Inspect build artifacts and call sites',
        body: ['Pick a target host below to inspect its emitted artifacts and call-site code.'],
        embedTargetRouter: true,
      },
      {
        id: 'vite-meta',
        title: '2. Vite, Astro, SvelteKit, Nuxt, Remix, SolidStart',
        body: [
          'Register @unikit-bridge/scriptca/vite to redirect core imports onto the browser WASM drop-in. Because browser drop-ins use top-level await, set build.target to es2022.',
        ],
        code: [
          {
            title: 'vite.config.ts (Vite / Astro / SvelteKit / SolidStart)',
            lang: 'ts',
            code: `import scriptca from '@unikit-bridge/scriptca/vite';

export default {
  plugins: [scriptca()],
  build: { target: 'es2022' },
};`,
          },
          {
            title: 'nuxt.config.ts (Nuxt 4 requires explicit root)',
            lang: 'ts',
            code: `import scriptca from '@unikit-bridge/scriptca/vite';

export default defineNuxtConfig({
  ssr: false,
  vite: {
    plugins: [scriptca({ root: import.meta.dirname })],
    build: { target: 'es2022' },
  },
});`,
          },
        ],
      },
      {
        id: 'nextjs',
        title: '3. Next.js (webpack vs Turbopack)',
        body: [
          'Next’s webpack path routes client graphs to the browser drop-in and server graphs to the node client. Turbopack lacks a per-graph JS resolve hook, so withScriptcaAsync() builds and links @unikit-bridge/scriptca-client for direct import.',
        ],
        code: [
          {
            title: 'next.config.mjs (webpack drop-in)',
            lang: 'js',
            code: `import { withScriptca } from '@unikit-bridge/scriptca/next';
export default withScriptca({}); // next dev / next build --webpack`,
          },
          {
            title: 'next.config.mjs (Turbopack conditions path)',
            lang: 'js',
            code: `import { withScriptcaAsync } from '@unikit-bridge/scriptca/next';
export default await withScriptcaAsync({}); // import { createClient } from '@unikit-bridge/scriptca-client'`,
          },
        ],
      },
      {
        id: 'deno-workers-electron',
        title: '4. Deno, Cloudflare Workers, Electron',
        bullets: [
          'Deno: build on Bun with scriptca build --target wasm --hosts deno, then run deno run -A using the compiled deno.js export condition.',
          'Cloudflare Workers: build with --hosts workers; the workerd flavor statically imports the WASM via Wrangler’s CompiledWasm rule (no fetch, no top-level await).',
          'Electron: main imports @unikit-bridge/scriptca-client (compiled .js for embedded Node); renderer uses the Vite/Webpack drop-in over a privileged custom protocol.',
        ],
      },
      {
        id: 'rn-expo-tauri-lynx',
        title: '5. React Native, Expo, Tauri, Lynx',
        body: [
          'React Native and Expo wire drop-in imports through withScriptcaMetro(). On Android, scriptca build --platform android prebuilds the arm64 .so and Kotlin module; @unikit-bridge/scriptca/expo wires them as jniLibs without adding a second CMake block.',
          'Tauri links lib{name}.a in Rust and exposes it via @unikit-bridge/scriptca/tauri. Lynx (Rspeedy) uses ScriptcaRspackPlugin alongside @unikit-bridge/scriptca-client export conditions.',
        ],
        code: [
          {
            title: 'metro.config.js (React Native / Expo)',
            lang: 'js',
            code: `const { getDefaultConfig } = require('expo/metro-config');
const { withScriptcaMetro } = require('@unikit-bridge/scriptca/react-native/metro');

module.exports = withScriptcaMetro(getDefaultConfig(__dirname));`,
          },
        ],
        callout: {
          tone: 'boundary',
          title: 'Running an existing bare RN app on macOS/Linux?',
          body: 'UniKit Engine is an independent non-WebView macOS/Linux runtime for existing bare React Native apps. Do not assume compatibility between scriptca’s RN/Expo bridge or compiled cores and UniKit Engine.',
          links: [
            { label: 'UniKit Engine overview', href: UNIKIT_ENGINE_URL, external: true },
            { label: 'Engine docs', href: UNIKIT_ENGINE_DOCS_URL, external: true },
          ],
        },
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'ci-contracts', label: 'CI & contracts', hint: 'Add diff checks and doctor verification' },
      { kind: 'home', hash: '#hosts', label: 'View host matrix', hint: 'Filter all 11 verified host targets' },
      { kind: 'external', href: `${GITHUB_URL}/blob/main/docs/hosts.md`, label: 'GitHub docs/hosts.md', hint: 'Read the markdown host guide in the repo' },
    ],
  },
  {
    id: 'ci-contracts',
    group: 'workflow',
    navLabel: 'CI & contracts',
    eyebrow: 'Reliability · Automation',
    title: 'CI contract gate, watch mode, and doctor',
    lead: 'Compare generated contract.json snapshots in CI to catch breaking export changes before release, and keep local builds fast with watch mode and doctor.',
    sections: [
      {
        id: 'contract-gate',
        title: '1. Block breaking changes in CI',
        body: [
          'Every scriptca build emits .scriptca/contract.json. Run scriptca diff --fail-on-breaking in CI to fail with exit code 1 whenever an export is removed or its signature changes.',
        ],
        code: [
          {
            title: 'CI contract check',
            lang: 'bash',
            code: `scriptca build
scriptca diff --fail-on-breaking`,
          },
        ],
      },
      {
        id: 'watch-and-doctor',
        title: '2. Day-to-day loop: --watch and doctor',
        bullets: [
          'scriptca build --watch: watches the core entry, sibling files, and config for hosts without a bundler watcher; build errors never kill the watcher.',
          'scriptca build --force: bypasses the build cache and clears .scriptca/addon-failed markers.',
          'scriptca doctor: verifies Bun, scriptc, clang/zig, and repairs the node_modules/@unikit-bridge/scriptca-client link.',
        ],
        code: [
          {
            title: 'Local diagnostics and watch',
            lang: 'bash',
            code: `scriptca doctor
scriptca build --watch`,
          },
        ],
      },
    ],
    nextActions: [
      { kind: 'topic', topic: 'performance', label: 'Performance', hint: 'Inspect call timings and batching' },
      { kind: 'topic', topic: 'troubleshooting', label: 'Troubleshooting', hint: 'Look up exact build or runtime errors' },
    ],
  },
  {
    id: 'performance',
    group: 'reference',
    navLabel: 'Performance',
    eyebrow: 'Measured data · Trade-offs',
    title: 'Call latency and boundary costs',
    lead: 'Numeric calls take tens of nanoseconds, while string round-trips pay a copy plus UTF-8 encode/decode. Design coarse-grained exports so each boundary crossing does real work.',
    sections: [
      {
        id: 'headline-numbers',
        title: '1. Measured timings',
        table: {
          headers: ['Path', 'Measured', 'Notes'],
          rows: [
            ['Node typed N-API addon', '~24.5 ns/call', 'M1 Max, generated .node direct binding'],
            ['Bun native path', '~47 ns/call', 'Numbers via bun:ffi; string/bytes via addon C'],
            ['Browser WASM', '~48 ns/call', 'Warm calls after initialization'],
            ['String round-trip', '~0.66–1.0 µs', 'Includes copy + UTF-8 encode/decode (linux-x64)'],
            ['Core build (cold → warm)', '~1.1 s → ~166 ms', '6.4× faster on cache hit'],
          ],
        },
      },
      {
        id: 'batch-api',
        title: '2. Batching many small calls',
        body: [
          'An API made of many tiny string calls can run ~2× slower than plain TypeScript. Group multi-step logic into one export, or dispatch multiple operations across one boundary with client.batch().',
        ],
        code: [
          {
            title: 'Batch dispatch example',
            lang: 'ts',
            code: `const results = client.batch([
  ['normalize', inputA],
  ['normalize', inputB],
  ['normalize', inputC],
]);`,
          },
        ],
      },
    ],
    nextActions: [
      { kind: 'home', hash: '#benchmarks', label: 'Run browser benchmarks', hint: 'Compare integration, recursion, and pipeline live' },
      { kind: 'external', href: `${GITHUB_URL}/blob/main/BENCHMARK.md`, label: 'Open BENCHMARK.md', hint: 'Full benchmark methodology and platform tables' },
    ],
  },
  {
    id: 'troubleshooting',
    group: 'reference',
    navLabel: 'Troubleshooting',
    eyebrow: 'Real errors & fixes',
    title: 'Common build and runtime fixes',
    lead: 'Run scriptca doctor first to verify your toolchain and client link. Below are real errors encountered during development and their verified fixes.',
    sections: [
      {
        id: 'install-errors',
        title: '1. Install and scaffold issues',
        table: {
          headers: ['Error / symptom', 'Fix'],
          rows: [
            ['Blocked 1 postinstall (scriptc)', 'Add "trustedDependencies": ["scriptc"] to package.json and re-run bun install.'],
            ['@unikit-bridge/scriptca failed to resolve', 'Before npm publish, build the checkout first and scaffold with --from <checkout-path>.'],
            ['Workspace imports break on Bun 1.4+', 'Keep linker = "hoisted" in bunfig.toml, remove node_modules, and re-run bun install.'],
          ],
        },
      },
      {
        id: 'build-errors',
        title: '2. Compile and linker errors',
        table: {
          headers: ['Error / symptom', 'Fix'],
          rows: [
            ['clang (or cc) is required', 'Install Xcode CLT on macOS or sudo apt install clang (or gcc) on Debian/Ubuntu.'],
            ['SC4003: bigint does not fit i64', 'Use TS number instead of bigint, declare "params": ["i64"] in scriptca.json, and bound values within ±(2^53 − 1).'],
            ['SC4001: symbol declared twice', 'Rename colliding exports or remove unmappable duplicate functions.'],
            ['addon: skipped', 'Non-fatal — builds continue with the FFI shared library. Fix the cause and run scriptca build --force.'],
          ],
        },
      },
      {
        id: 'host-errors',
        title: '3. Bundler and host caveats',
        bullets: [
          'Turbopack leaves ./core pointing at TS source: import @unikit-bridge/scriptca-client directly or run next build --webpack.',
          'Nuxt 4 cannot find src/core.ts: pass scriptca({ root: import.meta.dirname }) because Nuxt moves Vite’s root to app/.',
          'Deno ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING: rebuild with --hosts deno so the compiled deno.js condition resolves ahead of node.',
          'Android Expo crash on PlatformConstants: never add an externalNativeBuild block to Gradle; @unikit-bridge/scriptca/expo ships the prebuilt .so as a plain jniLib.',
        ],
      },
    ],
    nextActions: [
      { kind: 'external', href: `${GITHUB_URL}/blob/main/docs/troubleshooting.md`, label: 'Full troubleshooting.md', hint: 'Includes Electron WSL, Workers, and Android details' },
      { kind: 'topic', topic: 'hosts', label: 'Review host integration', hint: 'Check per-framework setup snippets' },
    ],
  },
  {
    id: 'unikit-engine',
    group: 'reference',
    navLabel: 'UniKit Engine',
    eyebrow: 'Independent product',
    title: 'How scriptca and UniKit Engine differ',
    lead: 'Both live in the UniKit family, but they solve different problems at different layers. If your goal is running an existing bare React Native app on macOS or Linux without a WebView, see UniKit Engine.',
    callout: {
      tone: 'boundary',
      title: 'Using the mobile bridge?',
      body: 'Engine runs the app without a WebView. It does not port your mobile native modules to the desktop. Test each call to your compiled core on the target system.',
      links: [
        { label: 'UniKit Engine product page', href: UNIKIT_ENGINE_URL, external: true },
        { label: 'UniKit Engine docs', href: UNIKIT_ENGINE_DOCS_URL, external: true },
      ],
    },
    sections: [
      {
        id: 'product-comparison',
        title: '1. Product scope comparison',
        table: {
          headers: ['Dimension', 'scriptca (this project)', 'UniKit Engine (independent product)'],
          rows: [
            ['Primary role', 'Compile a TypeScript compute core to native/WASM and generate typed host clients', 'Run an existing bare React Native app on macOS and Linux without a WebView'],
            ['Target use case', 'Shared computation (image kernels, math, formulas, validation) across hosts', 'Desktop execution of an existing bare React Native application'],
            ['Compatibility', 'Separate layer — compatibility with UniKit Engine is not assumed or claimed', 'Check UniKit Engine documentation for its own runtime requirements'],
          ],
        },
      },
      {
        id: 'engine-links',
        title: '2. Official UniKit links',
        bullets: [
          `UniKit Engine overview: ${UNIKIT_ENGINE_URL}`,
          `UniKit Engine documentation: ${UNIKIT_ENGINE_DOCS_URL}`,
          `UniKit portal: ${UNIKIT_URL}`,
        ],
      },
    ],
    nextActions: [
      { kind: 'external', href: UNIKIT_ENGINE_URL, label: 'Visit UniKit Engine', hint: 'unikit.ll3.kr/engine' },
      { kind: 'external', href: UNIKIT_ENGINE_DOCS_URL, label: 'Read Engine docs', hint: 'unikit.ll3.kr/docs?topic=engine' },
      { kind: 'topic', topic: 'quickstart', label: 'scriptca Quick start', hint: 'Build your first compiled TS core' },
    ],
  },
];

export const DOC_TOPICS: Record<Lang, DocTopic[]> = {
  ko: koTopics,
  en: enTopics,
};
