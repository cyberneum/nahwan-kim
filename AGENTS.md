<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# nahwan-kim

## Purpose
김나환(Nahwan Kim)의 인터랙티브 포트폴리오 웹사이트. 두 가지 체험 모드를 제공한다: (1) Three.js 기반 3D 빌리지 모드 — 마을을 돌아다니며 건물에 접근해 정보를 확인, (2) CLI/터미널 모드 — 텍스트 기반 인터페이스에서 명령어로 포트폴리오 탐색. Next.js 16 + React 19 + TypeScript로 구축되었으며, Docker/Caddy를 통해 OCI 서버에 배포된다.

## Key Files

| File | Description |
|------|-------------|
| `package.json` | 프로젝트 의존성 및 스크립트 (`dev`, `build`, `start`, `lint`) |
| `next.config.ts` | Next.js 설정 — `output: "standalone"` 모드 |
| `tsconfig.json` | TypeScript 설정 — strict mode, `@/*` path alias |
| `Dockerfile` | 멀티스테이지 Docker 빌드 (node:22-alpine) |
| `docker-compose.yml` | app + Caddy 리버스 프록시 구성 |
| `Caddyfile` | Caddy HTTPS/리버스 프록시 설정 |
| `postcss.config.mjs` | PostCSS (Tailwind CSS 4) 설정 |
| `eslint.config.mjs` | ESLint 설정 |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `src/` | 애플리케이션 소스 코드 (see `src/AGENTS.md`) |
| `.github/` | CI/CD 워크플로우 (see `.github/AGENTS.md`) |
| `public/` | 정적 에셋 (favicon 등) |

## For AI Agents

### Working In This Directory
- `@/*` path alias는 `./src/*`를 가리킨다
- Tailwind CSS v4 사용 — `@tailwindcss/postcss` 플러그인 방식
- React 19 + Next.js 16 (App Router) 사용
- `output: "standalone"` 모드이므로 Docker 빌드 시 `.next/standalone` 출력을 사용한다
- 한국어(ko) 기본 언어

### Testing Requirements
- `npm run lint` — ESLint 검사
- `npm run build` — 빌드 성공 여부 확인
- 테스트 프레임워크는 아직 설정되지 않음

### Common Patterns
- 모든 컴포넌트는 TypeScript (.tsx)
- `"use client"` 지시문으로 클라이언트 컴포넌트 명시
- 포트폴리오 데이터는 `src/lib/portfolio-data.ts`에 단일 소스로 관리

## Dependencies

### External
- `next` 16.1.6 — App Router 프레임워크
- `react` / `react-dom` 19.2.3 — UI 라이브러리
- `three` 0.183.2 — 3D 렌더링
- `@react-three/fiber` 9.x — React Three.js 바인딩
- `@react-three/drei` 10.x — Three.js 유틸리티/헬퍼
- `tailwindcss` 4.x — CSS 프레임워크

<!-- MANUAL: -->
