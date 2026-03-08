export interface BuildingConfig {
  id: string;
  label: string;
  position: [number, number, number];
  size: [number, number, number]; // width, height, depth
  color: string;
  roofColor: string;
  accentColor: string;
  panelType: 'about' | 'byteria' | 'skills' | 'projects' | 'coffee' | 'arcade';
}

export interface DecorationConfig {
  type: 'tree' | 'fence' | 'lamp' | 'flower' | 'bench' | 'rock' | 'bush' | 'sign' | 'barrel' | 'crate' | 'mushroom' | 'butterfly';
  position: [number, number, number];
  rotation?: number;
  scale?: number;
  color?: string;
}

export const VILLAGE_COLORS = {
  // Muted warm palette
  cream: '#F5E6CC',
  softBlue: '#A8D8EA',
  sage: '#B5C99A',
  terracotta: '#E07A5F',
  dustyRose: '#D4A5A5',
  lavender: '#C3B1E1',
  warmGray: '#B8B8AA',
  // Environment
  ground: '#8DB255',
  road: '#D4C5A9',
  darkOutline: '#1a1a2e',
  treeGreen: '#6B8E4E',
  treeDark: '#4A6741',
  treeLight: '#9DC183',
  treeTrunk: '#8B6F47',
  water: '#4FC3F7',
  stone: '#9E9E9E',
  wood: '#A1887F',
  flowerPink: '#F48FB1',
  flowerYellow: '#FFD54F',
  flowerPurple: '#CE93D8',
  flowerWhite: '#F5F5F5',
} as const;

export const BUILDINGS: BuildingConfig[] = [
  {
    id: 'about',
    label: '소개',
    position: [-8, 0, 6],
    size: [5, 4, 4],
    color: VILLAGE_COLORS.cream,
    roofColor: VILLAGE_COLORS.terracotta,
    accentColor: '#C96A50',
    panelType: 'about',
  },
  {
    id: 'byteria',
    label: '바이테리아',
    position: [8, 0, 6],
    size: [5, 5, 4],
    color: VILLAGE_COLORS.softBlue,
    roofColor: '#6BAED6',
    accentColor: '#4292C6',
    panelType: 'byteria',
  },
  {
    id: 'skills',
    label: '기술 스택',
    position: [-8, 0, -6],
    size: [5, 4, 4],
    color: VILLAGE_COLORS.sage,
    roofColor: '#7A9E6A',
    accentColor: '#5A7E4A',
    panelType: 'skills',
  },
  {
    id: 'projects',
    label: '프로젝트',
    position: [8, 0, -6],
    size: [5, 4.5, 4],
    color: VILLAGE_COLORS.lavender,
    roofColor: '#9B85CC',
    accentColor: '#7B65AC',
    panelType: 'projects',
  },
  {
    id: 'coffee',
    label: '커피숍',
    position: [-14, 0, 0],
    size: [4, 3.5, 4],
    color: '#C4A882',
    roofColor: '#7A5C3A',
    accentColor: '#5D3E22',
    panelType: 'coffee',
  },
  {
    id: 'arcade',
    label: '오락실',
    position: [14, 0, 0],
    size: [4, 4, 4],
    color: VILLAGE_COLORS.dustyRose,
    roofColor: '#B88080',
    accentColor: '#9A6060',
    panelType: 'arcade',
  },
];

export const DECORATIONS: DecorationConfig[] = [
  // ═══════════════════════════════════════════════════
  // About Me (house) [-8, 0, 6] — 정원이 있는 따뜻한 집
  // ═══════════════════════════════════════════════════
  { type: 'tree', position: [-11.5, 0, 7], scale: 0.9, color: VILLAGE_COLORS.treeGreen },    // 마당 나무
  { type: 'bush', position: [-10.5, 0, 4.5], scale: 0.7, color: VILLAGE_COLORS.treeGreen },   // 울타리 옆 관목
  { type: 'bush', position: [-5.5, 0, 4.5], scale: 0.65, color: VILLAGE_COLORS.treeDark },    // 반대편 관목
  { type: 'flower', position: [-10, 0, 7.5], color: VILLAGE_COLORS.flowerPink },               // 마당 꽃밭
  { type: 'flower', position: [-9.5, 0, 8], color: VILLAGE_COLORS.flowerWhite },
  { type: 'flower', position: [-6, 0, 7.5], color: VILLAGE_COLORS.flowerPurple },
  { type: 'flower', position: [-6.5, 0, 8], color: VILLAGE_COLORS.flowerYellow },
  { type: 'bench', position: [-5, 0, 7], rotation: -Math.PI / 2 },                            // 현관 앞 벤치
  { type: 'butterfly', position: [-9, 0, 7.8], color: VILLAGE_COLORS.flowerPink },             // 꽃밭 위 나비
  { type: 'fence', position: [-11, 0, 5], rotation: Math.PI / 2 },                             // 마당 울타리
  { type: 'lamp', position: [-5, 0, 6], rotation: 0 },                                         // 현관 가로등

  // ═══════════════════════════════════════════════════
  // Byteria Office [8, 0, 6] — 깔끔한 오피스 외관
  // ═══════════════════════════════════════════════════
  { type: 'tree', position: [11.5, 0, 7], scale: 1.0, color: VILLAGE_COLORS.treeDark },        // 오피스 옆 조경 나무
  { type: 'bush', position: [5.5, 0, 4.5], scale: 0.7, color: VILLAGE_COLORS.treeGreen },     // 입구 좌측 조경
  { type: 'bush', position: [10.5, 0, 4.5], scale: 0.7, color: VILLAGE_COLORS.treeGreen },    // 입구 우측 조경
  { type: 'bench', position: [12, 0, 6], rotation: Math.PI / 2 },                              // 오피스 옆 휴식 벤치
  { type: 'sign', position: [5.5, 0, 7.5], rotation: -Math.PI / 6 },                           // 회사 안내 표지판
  { type: 'lamp', position: [5, 0, 6], rotation: 0 },                                          // 입구 조명

  // ═══════════════════════════════════════════════════
  // Skills Lab (workshop) [-8, 0, -6] — 작업장/공방 분위기
  // ═══════════════════════════════════════════════════
  { type: 'barrel', position: [-11, 0, -5], color: '#8B6F47' },                                // 작업장 옆 통
  { type: 'barrel', position: [-11.5, 0, -6.5], color: '#7A5F3A' },
  { type: 'crate', position: [-11, 0, -7.5], color: '#C4A882' },                               // 자재 상자
  { type: 'crate', position: [-11.8, 0, -7.5], color: '#B89A70' },
  { type: 'rock', position: [-11, 0, -8.5], scale: 0.5 },                                      // 작업장 뒤 돌
  { type: 'bush', position: [-5.5, 0, -8], scale: 0.8, color: VILLAGE_COLORS.treeDark },       // 작업장 앞 관목
  { type: 'lamp', position: [-5, 0, -6], rotation: 0 },                                        // 작업장 조명

  // ═══════════════════════════════════════════════════
  // Projects Gallery [8, 0, -6] — 갤러리/미술관 앞 광장
  // ═══════════════════════════════════════════════════
  { type: 'bench', position: [5, 0, -5], rotation: 0 },                                        // 관람객 벤치
  { type: 'bench', position: [11, 0, -5], rotation: 0 },                                       // 맞은편 벤치
  { type: 'tree', position: [11.5, 0, -7.5], scale: 0.85, color: VILLAGE_COLORS.treeLight },   // 갤러리 옆 나무
  { type: 'flower', position: [6, 0, -8], color: VILLAGE_COLORS.flowerPurple },                 // 갤러리 앞 화단
  { type: 'flower', position: [7, 0, -8.3], color: VILLAGE_COLORS.flowerWhite },
  { type: 'flower', position: [10, 0, -8], color: VILLAGE_COLORS.flowerPink },
  { type: 'sign', position: [5.5, 0, -4], rotation: Math.PI / 6 },                             // 전시 안내판
  { type: 'lamp', position: [5, 0, -6], rotation: 0 },                                         // 갤러리 조명

  // ═══════════════════════════════════════════════════
  // Coffee House [-14, 0, 0] — 아늑한 카페 테라스
  // ═══════════════════════════════════════════════════
  { type: 'bench', position: [-12, 0, 2], rotation: Math.PI / 2 },                              // 야외 테라스 좌석
  { type: 'bench', position: [-12, 0, -2], rotation: Math.PI / 2 },
  { type: 'barrel', position: [-16.5, 0, 1.5], color: '#8B6F47' },                             // 카페 뒤편 원두 통
  { type: 'barrel', position: [-16.5, 0, -1], color: '#7A5F3A' },
  { type: 'flower', position: [-12.5, 0, 1], color: VILLAGE_COLORS.flowerPink },                // 테라스 꽃
  { type: 'flower', position: [-12.5, 0, -1], color: VILLAGE_COLORS.flowerYellow },
  { type: 'bush', position: [-16, 0, 2.5], scale: 0.6, color: VILLAGE_COLORS.treeGreen },      // 카페 뒤 관목
  { type: 'butterfly', position: [-12.5, 0, 1.2], color: VILLAGE_COLORS.flowerPurple },         // 테라스 꽃 위 나비
  { type: 'lamp', position: [-12, 0, 0], rotation: 0 },                                         // 테라스 조명

  // ═══════════════════════════════════════════════════
  // Arcade [14, 0, 0] — 게임센터 입구
  // ═══════════════════════════════════════════════════
  { type: 'crate', position: [16.5, 0, -1.5], color: '#C4A882' },                              // 게임기 배송 상자
  { type: 'crate', position: [17, 0, -1], color: '#B89A70' },
  { type: 'barrel', position: [16.5, 0, 1.5], color: '#7A5F3A' },                              // 아케이드 옆
  { type: 'sign', position: [12, 0, 2], rotation: -Math.PI / 4 },                               // 아케이드 안내판
  { type: 'lamp', position: [12, 0, 0], rotation: 0 },                                          // 아케이드 네온 조명
  { type: 'bush', position: [16, 0, 2.5], scale: 0.65, color: VILLAGE_COLORS.treeDark },        // 아케이드 뒤 관목

  // ═══════════════════════════════════════════════════
  // 공원 / 북쪽 녹지 (z < -9) — 자연 산책 공간
  // ═══════════════════════════════════════════════════
  // 공원 나무숲
  { type: 'tree', position: [0, 0, -12], scale: 1.3, color: VILLAGE_COLORS.treeGreen },
  { type: 'tree', position: [-3, 0, -14], scale: 1.0, color: VILLAGE_COLORS.treeDark },
  { type: 'tree', position: [3, 0, -14], scale: 1.1, color: VILLAGE_COLORS.treeGreen },
  { type: 'tree', position: [-6, 0, -13], scale: 0.9, color: VILLAGE_COLORS.treeLight },
  { type: 'tree', position: [6, 0, -13], scale: 1.0, color: VILLAGE_COLORS.treeGreen },
  // 공원 바위 (연못 근처 자연석)
  { type: 'rock', position: [-2, 0, -11], scale: 0.6 },
  { type: 'rock', position: [2, 0, -11.5], scale: 0.5 },
  { type: 'rock', position: [0.5, 0, -13], scale: 0.4 },
  // 공원 벤치 (산책로 옆)
  { type: 'bench', position: [-4, 0, -10], rotation: 0 },
  { type: 'bench', position: [4, 0, -10], rotation: 0 },
  // 공원 꽃밭 (나무 아래)
  { type: 'flower', position: [-1, 0, -10], color: VILLAGE_COLORS.flowerPink },
  { type: 'flower', position: [0, 0, -10.3], color: VILLAGE_COLORS.flowerYellow },
  { type: 'flower', position: [1, 0, -10], color: VILLAGE_COLORS.flowerPurple },
  // 공원 버섯 (나무 그늘 아래)
  { type: 'mushroom', position: [-4, 0, -13.5], scale: 0.7, color: '#C0392B' },
  { type: 'mushroom', position: [-3.5, 0, -14.2], scale: 0.5, color: '#8B5E3C' },
  { type: 'mushroom', position: [4, 0, -13.5], scale: 0.65, color: '#8B5E3C' },
  // 공원 나비 (꽃밭 위)
  { type: 'butterfly', position: [0, 0, -10.2], color: VILLAGE_COLORS.flowerYellow },

  // ═══════════════════════════════════════════════════
  // 마을 입구 / 남쪽 (z > 10) — 환영하는 진입로
  // ═══════════════════════════════════════════════════
  { type: 'sign', position: [0, 0, 15], rotation: 0 },                                          // 환영 표지판
  { type: 'tree', position: [-3, 0, 14], scale: 0.9, color: VILLAGE_COLORS.treeGreen },         // 입구 가로수
  { type: 'tree', position: [3, 0, 14], scale: 0.9, color: VILLAGE_COLORS.treeGreen },
  { type: 'lamp', position: [-2, 0, 11], rotation: 0 },                                         // 입구 가로등
  { type: 'lamp', position: [2, 0, 11], rotation: 0 },
  { type: 'flower', position: [-4, 0, 13], color: VILLAGE_COLORS.flowerPink },                   // 입구 화단
  { type: 'flower', position: [4, 0, 13], color: VILLAGE_COLORS.flowerYellow },

  // ═══════════════════════════════════════════════════
  // 도로변 — 가로등, 도로 인프라
  // ═══════════════════════════════════════════════════
  { type: 'lamp', position: [-4, 0, 0], rotation: 0 },                                          // 중앙 교차로 가로등
  { type: 'lamp', position: [4, 0, 0], rotation: 0 },
  { type: 'lamp', position: [0, 0, 4], rotation: Math.PI / 2 },
  { type: 'lamp', position: [0, 0, -4], rotation: Math.PI / 2 },

  // ═══════════════════════════════════════════════════
  // 공원 울타리 (북쪽 경계)
  // ═══════════════════════════════════════════════════
  { type: 'fence', position: [-8, 0, -9], rotation: 0 },
  { type: 'fence', position: [-6, 0, -9], rotation: 0 },
  { type: 'fence', position: [6, 0, -9], rotation: 0 },
  { type: 'fence', position: [8, 0, -9], rotation: 0 },

  // ═══════════════════════════════════════════════════
  // 마을 외곽 나무 (경계 녹지대)
  // ═══════════════════════════════════════════════════
  { type: 'tree', position: [-18, 0, -10], scale: 1.3, color: VILLAGE_COLORS.treeDark },
  { type: 'tree', position: [-17, 0, 5], scale: 1.0, color: VILLAGE_COLORS.treeGreen },
  { type: 'tree', position: [18, 0, -10], scale: 1.2, color: VILLAGE_COLORS.treeLight },
  { type: 'tree', position: [17, 0, 5], scale: 1.0, color: VILLAGE_COLORS.treeGreen },
  { type: 'tree', position: [-18, 0, 12], scale: 1.1, color: VILLAGE_COLORS.treeGreen },
  { type: 'tree', position: [18, 0, 12], scale: 1.1, color: VILLAGE_COLORS.treeLight },
  // 외곽 바위 (자연 경계)
  { type: 'rock', position: [-19, 0, 0], scale: 0.8 },
  { type: 'rock', position: [19, 0, 0], scale: 0.7 },
  { type: 'rock', position: [-18, 0, -13], scale: 0.6 },
];

export const PLAYER_START: [number, number, number] = [0, 0, 12];
export const CAMERA_HEIGHT = 30;
export const CAMERA_DISTANCE = 25;
export const INTERACTION_RADIUS = 4;
