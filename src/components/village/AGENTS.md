<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# village

## Purpose
Three.js(@react-three/fiber) 기반 3D 빌리지 체험의 모든 컴포넌트. 플레이어가 마을을 돌아다니며 건물에 접근하면 정보 패널이 열리는 인터랙티브 포트폴리오 경험을 제공한다.

## Key Files

| File | Description |
|------|-------------|
| `VillagePage.tsx` | 최상위 페이지 컴포넌트 — WebGL 게이트, 로딩, 씬, UI를 조합 |
| `VillageScene.tsx` | R3F `<Canvas>` 안의 3D 씬 루트 — Player, Building, Ground, Sky, Decorations 배치 |
| `VillageUI.tsx` | 씬 위에 오버레이되는 UI — 건물 근접 안내, 패널 열기, 네비게이션 |
| `Player.tsx` | 플레이어 캐릭터 메쉬 — `useFrame`에서 `usePlayerMovement.update()` 호출 |
| `Camera.tsx` | 카메라 컨트롤 — 플레이어를 따라가는 탑다운 뷰 |
| `Building.tsx` | 건물 메쉬 — `BuildingConfig` 기반 박스 + 지붕 + 라벨 렌더링 |
| `Ground.tsx` | 지면 — 잔디 + 도로 + 클릭-투-무브 레이캐스트 |
| `Sky.tsx` | 하늘 배경 — 그라디언트 + 구름 + 해/달 |
| `Decorations.tsx` | 장식물 — 나무, 울타리, 가로등, 꽃, 벤치, 바위, 관목, 표지판, 통, 상자, 버섯, 나비 |
| `InteractionZone.tsx` | 건물 주변 인터랙션 영역 시각화 |
| `SemanticLayer.tsx` | 접근성을 위한 시맨틱 HTML 레이어 (스크린리더 지원) |
| `WebGLGate.tsx` | WebGL 미지원 브라우저 감지 및 폴백 UI |
| `LoadingScreen.tsx` | 3D 에셋 로딩 중 표시되는 로딩 화면 |
| `MobileControls.tsx` | 모바일 터치 조이스틱 컨트롤 |

## For AI Agents

### Working In This Directory
- 모든 파일은 `"use client"` 컴포넌트
- R3F 컴포넌트(`<Canvas>` 내부)와 일반 DOM 컴포넌트가 혼재 — `VillageScene`, `Player`, `Camera`, `Building`, `Ground`, `Sky`, `Decorations`, `InteractionZone`은 R3F 컴포넌트
- `VillagePage`, `VillageUI`, `WebGLGate`, `LoadingScreen`, `MobileControls`, `SemanticLayer`는 일반 DOM 컴포넌트
- 건물 추가/수정 시 `src/lib/village-config.ts`의 `BUILDINGS` 배열과 `panels/` 디렉토리의 패널 컴포넌트를 함께 수정해야 함

### Common Patterns
- `useFrame` 훅으로 매 프레임 업데이트 (Player, Camera)
- `useRef`로 Three.js 메쉬/그룹 참조
- 건물 설정은 `BuildingConfig` 타입으로 `village-config.ts`에서 관리
- 장식물은 `DecorationConfig` 타입으로 type별 렌더링 분기

### Testing Requirements
- WebGL 지원/미지원 환경 모두 확인
- 모바일 터치 컨트롤 동작 확인
- 건물 충돌 및 근접 감지 정상 동작 확인

## Dependencies

### Internal
- `@/lib/village-config` — `BUILDINGS`, `DECORATIONS`, `PLAYER_START`, `CAMERA_HEIGHT`, `CAMERA_DISTANCE`, `INTERACTION_RADIUS`
- `@/hooks/usePlayerMovement` — 플레이어 이동 로직
- `@/hooks/useProximity` — 건물 근접 감지
- `@/hooks/useMobileDetect` — 모바일 감지
- `@/hooks/useWebGLSupport` — WebGL 지원 확인
- `../panels/` — 정보 패널 컴포넌트

### External
- `three` — 3D 수학/렌더링
- `@react-three/fiber` — React Three.js 바인딩 (`Canvas`, `useFrame`, `useThree`)
- `@react-three/drei` — 유틸리티 (Text, Html 등)

<!-- MANUAL: -->
