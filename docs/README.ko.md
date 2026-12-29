[English](./README.md) | 한국어

# scriptca 문서 안내

`scriptca`는 하나의 TypeScript 계산 코어(`src/core.ts`)를 네이티브 라이브러리(`.so`/`.dylib`/`.dll`/`.a`)와 WebAssembly(`.wasm`)로 컴파일하고, 웹·서버·데스크톱·모바일 호스트용 타입 클라이언트를 생성합니다.

웹 문서 및 라이브 데모: **[scriptca.ll3.kr/docs](https://scriptca.ll3.kr/docs)**

---

## 작업별 문서 찾기

| 하려는 작업 | 문서 | 다루는 내용 |
| --- | --- | --- |
| 첫 네이티브·WASM 코어 빌드와 실행 | [Getting started](./getting-started.md) | 저장소 체크아웃 기준 끝까지 검증된 실행 순서(`init`, `doctor`, `build`, `start`)와 npm 배포 후 경로 |
| 프레임워크·번들러·런타임 연결 | [Host & CI integration](./hosts.md) | Vite, Next.js(webpack/Turbopack), Astro·SvelteKit·Nuxt·SolidStart, Electron, Deno, Cloudflare Workers, React Native/Expo, Tauri, Lynx 연결 및 CI 계약 검사 |
| 설치·컴파일·링커·번들러 오류 해결 | [Troubleshooting](./troubleshooting.md) | 개발 중 실제로 발생한 오류 메시지와 검증된 해결책 |
| 호출 지연과 경계 비용 확인 | [BENCHMARK.md](../BENCHMARK.md) | N-API 애드온, `bun:ffi`, 브라우저 WASM, 문자열 마샬링, `batch()` 실측 수치 |
| 전체 패키지 구조와 제약 확인 | [README.ko.md](../README.ko.md) · [README.md](../README.md) | 공개 서브패스, 제로 설정 추론 규칙, `scriptc` 언어 제약 |

---

## 권장 진행 순서

1. **로컬에서 첫 코어 실행** — [Getting started](./getting-started.md)에서 툴체인 빌드 후 `init` → `doctor` → `build` → `start` 흐름을 확인합니다.
2. **호스트에 연결** — [Host & CI integration](./hosts.md)에서 사용 중인 번들러나 런타임을 골라 드롭인(`import { fn } from './src/core'`) 또는 `@unikit-bridge/scriptca-client` 조건 경로를 적용합니다.
3. **CI 계약 검사 추가** — [Host & CI integration › CI contract gate](./hosts.md#ci-contract-gate)의 `scriptca diff --fail-on-breaking`으로 배포 전 호환성 깨짐을 막습니다.
4. **문제 발생 시 진단** — 먼저 `scriptca doctor`를 실행하고, 출력된 오류를 [Troubleshooting](./troubleshooting.md)에서 찾습니다.

---

## UniKit 생태계와 UniKit Engine 구분

`scriptca`는 [UniKit](https://unikit.ll3.kr) 제품군에서 공유 TypeScript 계산 코어 컴파일과 호스트별 바인딩 생성을 담당합니다.

**기존 bare React Native 앱을 macOS나 Linux에서 웹뷰 없이 실행**하려는 경우라면 독립 제품인 **UniKit Engine**을 확인하세요.

- 제품 소개: [unikit.ll3.kr/engine](https://unikit.ll3.kr/engine)
- Engine 문서: [unikit.ll3.kr/docs?topic=engine](https://unikit.ll3.kr/docs?topic=engine)

> React Native나 Expo에서 사용한 브리지는 데스크톱으로 자동 이식되지 않습니다. Engine에서 필요한 코어 호출을 따로 검증하세요.

---

## 엔지니어링 기록 (일반 온보딩에는 필요 없음)

- [`research/`](./research/) — 날짜별 성능 및 런타임 조사 메모 (예: [브라우저 WASM vs JS 측정 결과](./research/2026-11-16-wasm-vs-js-engine-findings.md)).
- [`plans/`](./plans/) — `scriptca` 개발 과정에서 남긴 설계·구현 계획 문서.

---

## 다음 행동

- **처음 시작한다면** → [Getting started](./getting-started.md) 열기
- **기존 앱에 연결한다면** → [Host & CI integration](./hosts.md) 열기
- **오류가 났다면** → [Troubleshooting](./troubleshooting.md) 열기
- **웹에서 먼저 살펴보려면** → [scriptca.ll3.kr/docs](https://scriptca.ll3.kr/docs) 열기
