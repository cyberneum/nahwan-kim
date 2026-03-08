<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# src

## Purpose
애플리케이션의 전체 소스 코드. Next.js App Router 구조를 따르며, 3D 빌리지와 CLI 터미널 두 가지 체험 모드의 UI/로직을 포함한다.

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `app/` | Next.js App Router 페이지 및 레이아웃 (see `app/AGENTS.md`) |
| `components/` | React 컴포넌트 — Terminal, Village, Panels (see `components/AGENTS.md`) |
| `hooks/` | React 커스텀 훅 (see `hooks/AGENTS.md`) |
| `lib/` | 유틸리티, 데이터, 설정 (see `lib/AGENTS.md`) |
| `fonts/` | JetBrains Mono 커스텀 폰트 (woff2) |

## For AI Agents

### Working In This Directory
- `@/*` path alias를 사용하여 import (예: `@/components/Terminal`)
- 클라이언트 컴포넌트는 반드시 `"use client"` 지시문 필요
- 3D 관련 코드는 `components/village/`에, 터미널 관련 코드는 `components/Terminal.tsx`와 `lib/`에 집중

### Common Patterns
- 데이터/설정은 `lib/` 디렉토리에 분리하여 컴포넌트와 데이터의 관심사를 분리
- 커스텀 훅은 `hooks/` 디렉토리에 독립적으로 관리

<!-- MANUAL: -->
