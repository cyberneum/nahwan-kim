<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# hooks

## Purpose
React 커스텀 훅 모음. 주로 3D 빌리지의 플레이어 이동, 근접 감지, 디바이스 감지 로직을 캡슐화한다.

## Key Files

| File | Description |
|------|-------------|
| `usePlayerMovement.ts` | 플레이어 이동 — 키보드/조이스틱/클릭 입력, AABB 충돌 검사, 건물 근접 감지 |
| `useProximity.ts` | 건물 근접 감지 — 플레이어 위치와 건물 거리 계산, 가장 가까운 건물 ID 반환 |
| `useMobileDetect.ts` | 모바일 디바이스 감지 — 터치 포인트 + 화면 크기 + UA 기반 판별 |
| `useWebGLSupport.ts` | WebGL 지원 여부 확인 — webgl2/webgl/experimental-webgl 컨텍스트 체크 |

## For AI Agents

### Working In This Directory
- 모든 훅은 `"use client"` 환경에서만 동작 (브라우저 API 의존)
- `usePlayerMovement`가 가장 복잡 — 매 프레임 `update(delta)` 호출로 위치 갱신
- 충돌 검사는 `BUILDINGS` 설정의 position/size 기반 AABB
- 월드 바운드: x [-28, 28], z [-22, 18]
- `INTERACTION_RADIUS`(기본 4)로 건물 상호작용 범위 결정

### Common Patterns
- `useRef`로 매 프레임 갱신되는 값을 관리 (리렌더 방지)
- `useCallback`으로 이벤트 핸들러와 프레임 업데이트 함수를 메모이제이션

## Dependencies

### Internal
- `@/lib/village-config` — `BUILDINGS`, `INTERACTION_RADIUS` 상수

### External
- `three` — `Vector3` 등 3D 수학 타입

<!-- MANUAL: -->
