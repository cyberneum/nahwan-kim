<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# cli

## Purpose
`/cli` 라우트 — 텍스트 기반 터미널 인터페이스 페이지. `Terminal` 컴포넌트를 래핑한다.

## Key Files

| File | Description |
|------|-------------|
| `page.tsx` | CLI 페이지 — Terminal 컴포넌트 렌더링, 고유 메타데이터 |

## For AI Agents

### Working In This Directory
- 서버 컴포넌트로 메타데이터만 정의하고, 실제 로직은 `@/components/Terminal`에 위임
- 터미널 명령어 추가/수정은 `src/lib/commands.ts`에서 수행

## Dependencies

### Internal
- `@/components/Terminal` — 터미널 UI 컴포넌트

<!-- MANUAL: -->
