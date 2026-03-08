<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# app

## Purpose
Next.js App Router의 라우팅 및 레이아웃 정의. 루트 페이지(`/`)는 3D 빌리지, `/cli` 페이지는 터미널 인터페이스를 렌더링한다.

## Key Files

| File | Description |
|------|-------------|
| `layout.tsx` | 루트 레이아웃 — JetBrains Mono(로컬) + Nunito(Google) 폰트, 메타데이터, `lang="ko"` |
| `page.tsx` | `/` 랜딩 — `VillagePage` 컴포넌트 렌더링 |
| `globals.css` | 글로벌 스타일 (Tailwind + 터미널 테마 CSS 변수) |
| `favicon.ico` | 파비콘 |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `cli/` | `/cli` 터미널 페이지 (see `cli/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- `layout.tsx`에서 두 개의 폰트를 CSS 변수로 주입: `--font-mono` (JetBrains Mono), `--font-sans` (Nunito)
- 메타데이터(OG tags)는 각 페이지에서 개별 정의
- `page.tsx`는 서버 컴포넌트로, `VillagePage`만 렌더링하는 thin wrapper

### Common Patterns
- 각 라우트 디렉토리에 `page.tsx`와 선택적 metadata export

## Dependencies

### Internal
- `@/components/village/VillagePage` — 메인 페이지
- `@/components/Terminal` — CLI 페이지
- `../fonts/` — 로컬 폰트 파일

<!-- MANUAL: -->
