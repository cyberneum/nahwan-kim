<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# lib

## Purpose
유틸리티 함수, 포트폴리오 데이터, 빌리지 설정 등 비-UI 로직의 중심. 컴포넌트와 데이터를 분리하는 역할을 한다.

## Key Files

| File | Description |
|------|-------------|
| `portfolio-data.ts` | 포트폴리오 데이터의 단일 소스 — 프로필, 스킬, 프로젝트, 테마, 가상 파일시스템, ASCII 배너, 명언, 해킹 라인 |
| `commands.ts` | CLI 터미널 명령어 정의 및 실행 엔진 — `executeCommand()`, `getCommandList()` |
| `ascii-helpers.ts` | ASCII 렌더링 유틸리티 — 시각 너비 계산(CJK 지원), 스킬바, 프로젝트 박스, fortune 박스 |
| `welcome.ts` | 터미널 환영 메시지 |
| `village-config.ts` | 3D 빌리지 설정 — 건물 배치/색상, 장식물 배치, 플레이어 시작 위치, 카메라/인터랙션 상수 |

## For AI Agents

### Working In This Directory
- **포트폴리오 내용 수정** → `portfolio-data.ts` 수정 (프로필, 스킬, 프로젝트, 이메일 등)
- **터미널 명령어 추가** → `commands.ts`에 핸들러 추가 + `COMMAND_LIST`에 등록
- **빌리지 건물/장식 수정** → `village-config.ts`의 `BUILDINGS`/`DECORATIONS` 배열 수정
- `ascii-helpers.ts`의 `visualWidth()`는 CJK 문자(한글, 한자, 일본어)의 더블 너비를 정확히 계산

### Common Patterns
- `as const` assertion으로 리터럴 타입 보존
- 가상 파일시스템(`VIRTUAL_FS`, `VIRTUAL_FILES`)으로 터미널 `ls`/`cat` 명령어 지원
- 테마는 CSS 변수 맵(`Record<string, Record<string, string>>`)으로 정의

### Testing Requirements
- `commands.ts`의 `executeCommand()` 수정 시 모든 명령어 동작 확인
- CJK 텍스트가 포함된 박스/테이블의 정렬 확인 (`visualWidth` 의존)

## Dependencies

### Internal
- 이 디렉토리의 파일들은 서로 import한다: `commands.ts` → `portfolio-data.ts`, `ascii-helpers.ts`, `welcome.ts`

<!-- MANUAL: -->
