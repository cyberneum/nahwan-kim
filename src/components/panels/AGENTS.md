<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# panels

## Purpose
3D 빌리지에서 건물에 진입할 때 오버레이로 표시되는 정보 패널 컴포넌트 모음. 각 건물(about, byteria, skills, projects, coffee, arcade)에 대응하는 패널이 있다.

## Key Files

| File | Description |
|------|-------------|
| `PanelOverlay.tsx` | 패널 컨테이너/라우터 — `panelType`에 따라 적절한 패널 컴포넌트를 선택하여 오버레이 렌더링 |
| `AboutPanel.tsx` | 자기소개 패널 — 프로필, 경력, 철학 |
| `ByteriaPanel.tsx` | Byteria 스튜디오 소개 패널 |
| `SkillsPanel.tsx` | 기술 스택 패널 — 카테고리별 스킬 바 |
| `ProjectsPanel.tsx` | 프로젝트 쇼케이스 패널 |
| `CoffeePanel.tsx` | 커피숍/소셜 패널 |
| `ArcadePanel.tsx` | 오락실/게임 관련 패널 |

## For AI Agents

### Working In This Directory
- 새 건물 추가 시: (1) `village-config.ts`에 `BuildingConfig` 추가 (2) 해당 패널 컴포넌트 생성 (3) `PanelOverlay.tsx`에 라우팅 추가
- `panelType` 값은 `village-config.ts`의 `BuildingConfig.panelType`과 일치해야 함
- 유효한 panelType: `'about' | 'byteria' | 'skills' | 'projects' | 'coffee' | 'arcade'`

### Common Patterns
- 각 패널은 독립적인 컴포넌트로, `PanelOverlay`가 타입에 따라 동적 렌더링
- 패널 데이터는 `@/lib/portfolio-data.ts`에서 가져옴

## Dependencies

### Internal
- `@/lib/portfolio-data` — 포트폴리오 데이터 (스킬, 프로젝트 등)
- `@/lib/village-config` — 건물 설정 (panelType 매핑)

<!-- MANUAL: -->
