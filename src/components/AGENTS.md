<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# components

## Purpose
모든 React UI 컴포넌트를 포함. 터미널 컴포넌트(Terminal.tsx)와 3D 빌리지 컴포넌트(village/), 정보 패널 컴포넌트(panels/)로 구성된다.

## Key Files

| File | Description |
|------|-------------|
| `Terminal.tsx` | CLI 터미널 UI — 입력, 히스토리, 자동완성, matrix/glitch/hack 이펙트, 테마 전환 |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `village/` | 3D 빌리지 씬의 모든 컴포넌트 (see `village/AGENTS.md`) |
| `panels/` | 건물 진입 시 표시되는 정보 패널 오버레이 (see `panels/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- `Terminal.tsx`는 `"use client"` 컴포넌트로, 모든 터미널 로직(입력 처리, 히스토리 탐색, 특수 이펙트)을 포함
- 터미널 명령어 자체는 `src/lib/commands.ts`에서 정의됨
- 터미널 테마 색상은 CSS 변수(`--bg`, `--text`, `--green`, `--cyan`, `--purple`)로 제어
- 빌리지/패널 컴포넌트 수정 시 해당 하위 AGENTS.md 참조

### Common Patterns
- 이펙트(matrix, glitch, hack)는 `useCallback`으로 메모이제이션
- 키보드 이벤트: Enter(실행), Tab(자동완성), ↑↓(히스토리), Ctrl+L(클리어)

## Dependencies

### Internal
- `@/lib/commands` — 명령어 실행 로직, 환영 메시지
- `@/lib/portfolio-data` — 테마, 해킹 라인 데이터

<!-- MANUAL: -->
