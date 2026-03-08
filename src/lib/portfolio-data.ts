// Portfolio data — single source of truth extracted from commands.ts

export const PORTFOLIO = {
  name: "Nahwan Kim",
  nameKo: "김나환",
  username: "visitor",
  hostname: "nahwan.kim",
  location: "서울, 대한민국",
  email: {
    personal: "me@nahwan.kim",
    business: "nhkim@byteria.im",
  },
  web: {
    portfolio: "nahwan.kim",
    studio: "byteria.im",
  },
  studio: {
    name: "Byteria",
    founded: "2022",
  },
} as const;

export const ASCII_BANNER = `
 ███╗   ██╗ █████╗ ██╗  ██╗██╗    ██╗ █████╗ ███╗   ██╗
 ████╗  ██║██╔══██╗██║  ██║██║    ██║██╔══██╗████╗  ██║
 ██╔██╗ ██║███████║███████║██║ █╗ ██║███████║██╔██╗ ██║
 ██║╚██╗██║██╔══██║██╔══██║██║███╗██║██╔══██║██║╚██╗██║
 ██║ ╚████║██║  ██║██║  ██║╚███╔███╔╝██║  ██║██║ ╚████║
 ╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═══╝
`;

export const FORTUNES: string[] = [
  '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." — Martin Fowler',
  '"First, solve the problem. Then, write the code." — John Johnson',
  '"Experience is the name everyone gives to their mistakes." — Oscar Wilde',
  '"In order to be irreplaceable, one must always be different." — Coco Chanel',
  '"Java is to JavaScript what car is to Carpet." — Chris Heilmann',
  '"Knowledge is power." — Francis Bacon',
  '"Sometimes it pays to stay in bed on Monday, rather than spending the rest of the week debugging Monday\'s code." — Dan Salomon',
  '"Simplicity is the soul of efficiency." — Austin Freeman',
  '"Before software can be reusable it first has to be usable." — Ralph Johnson',
  '"Make it work, make it right, make it fast." — Kent Beck',
  '"The best error message is the one that never shows up." — Thomas Fuchs',
  '"Talk is cheap. Show me the code." — Linus Torvalds',
  '"Programs must be written for people to read, and only incidentally for machines to execute." — Harold Abelson',
  '"The most disastrous thing that you can ever learn is your first programming language." — Alan Kay',
  '"Weeks of coding can save you hours of planning." — Unknown',
];

export const HACK_LINES: string[] = [
  "페이로드 초기화 중...",
  "방화벽 우회 중 [██████████] 100%",
  "메인프레임 연결 중...",
  "RSA-4096 해독 중... 농담이에요, 영원히 걸릴걸요.",
  "Injecting SQL... SELECT * FROM secrets WHERE value='priceless'",
  "펜타곤 접속 중... 접근 거부 (당연히)",
  "프록시 7개 경유 중...",
  "hacker_tool.exe 로딩 중...",
  "비밀번호 해독 중: ************ → 'password123' (역시)",
  "RAM 추가 다운로드 중...",
  "CPU 오버클럭 200GHz...",
  "매트릭스 진입 중...",
  "ls -la /root/secret_plans",
  "cat /etc/shadow | grep root",
  "ping -t google.com -s 65500",
  "커널 모듈 컴파일 중...",
  "rm -rf node_modules && npm install 실행 중 (진짜 해킹)",
  "스카이넷 활성화 중... 농담이에요.",
  "sudo make me a sandwich",
  "",
  ">>> 해킹 완료 <<<",
  "농담이에요. 낚였죠?",
  "근데 진짜로 — 좋은 시도였어요. :)",
];

export const THEMES: Record<string, Record<string, string>> = {
  dracula: {
    "--bg": "#282a36",
    "--bg-darker": "#1e1f29",
    "--titlebar": "#21222c",
    "--text": "#f8f8f2",
    "--green": "#50fa7b",
    "--cyan": "#8be9fd",
    "--purple": "#bd93f9",
  },
  monokai: {
    "--bg": "#272822",
    "--bg-darker": "#1e1f1c",
    "--titlebar": "#1e1f1c",
    "--text": "#f8f8f2",
    "--green": "#a6e22e",
    "--cyan": "#66d9e8",
    "--purple": "#ae81ff",
  },
  nord: {
    "--bg": "#2e3440",
    "--bg-darker": "#242933",
    "--titlebar": "#242933",
    "--text": "#d8dee9",
    "--green": "#a3be8c",
    "--cyan": "#88c0d0",
    "--purple": "#b48ead",
  },
  solarized: {
    "--bg": "#002b36",
    "--bg-darker": "#001f27",
    "--titlebar": "#001f27",
    "--text": "#839496",
    "--green": "#859900",
    "--cyan": "#2aa198",
    "--purple": "#6c71c4",
  },
};

export const VIRTUAL_FS: Record<string, string[]> = {
  "~": ["resume.txt", "about.md", "projects/", "byteria/", ".bashrc"],
  "~/projects": ["nahwan.kim/", "byteria-web/", "iot-dashboard/"],
  "~/byteria": ["README.md", "services.txt", "clients.txt"],
};

export const VIRTUAL_FILES: Record<string, string[]> = {
  "resume.txt": [
    "═══════════════════════════════════════════════",
    "  김나환  |  풀스택 + 임베디드 엔지니어",
    "═══════════════════════════════════════════════",
    "",
    "연락처",
    "  Email   : me@nahwan.kim / nhkim@byteria.im",
    "  Web      : byteria.im",
    "  위치     : 서울, 대한민국",
    "",
    "요약",
    "  Byteria 창립자 & 단독 개발자 (2022~).",
    "  하드웨어를 사랑하는 풀스택 개발자.",
    "  웹, 모바일, 데스크톱, 서버 인프라,",
    "  임베디드 시스템, IoT — 모든 것을 혼자.",
    "",
    "경력",
    "  Byteria  |  창립자 & 개발자  |  2022 ~ 현재",
    "    - 1인 소프트웨어 하우스 / 1인 개발 스튜디오",
    "    - 웹, 모바일, 임베디드, 인프라 컨설팅",
    "",
    "기술",
    "  Languages : TypeScript, Python, Go, .NET, C",
    "  Frontend  : React, Next.js, Vue.js",
    "  Mobile    : React Native, Flutter",
    "  Backend   : Node.js, FastAPI, Go",
    "  DevOps    : Docker, K8s, AWS, GCP",
    "  Embedded  : Arduino, ESP32, RTOS",
    "",
    "  [ 'skills' 입력 시 전체 기술 스택 확인 ]",
    "",
  ],
  "about.md": [
    "# 김나환 소개",
    "",
    "안녕하세요! 풀스택 개발자 겸 임베디드 엔지니어",
    "서울에서 활동하고 있습니다.",
    "",
    "## 하는 일",
    "**Byteria** (byteria.im)라는 1인 개발 스튜디오를 운영하며",
    "모든 영역의 소프트웨어를 만들고 있습니다:",
    "  - 웹 & 모바일 앱",
    "  - 서버 인프라",
    "  - 임베디드 / IoT 디바이스",
    "",
    "## 철학",
    "좋은 소프트웨어는 눈에 보이지 않습니다 — 그냥 작동하죠.",
    "사용자가 신경 쓰지 않아도 되도록 디테일에 집착합니다.",
    "",
    "[ 'about' 입력 시 터미널 버전으로 확인 ]",
  ],
  ".bashrc": [
    "# ~/.bashrc — 나환의 쉘 설정",
    "",
    'export COFFEE="always"',
    'export SLEEP="optional"',
    'export PASSION="required"',
    "",
    'alias ll="ls -la"',
    'alias gs="git status"',
    'alias yolo="git push --force"',
    "",
    "# 고장 안 났으면 기능을 더 추가해.",
  ],
  "README.md": [
    "# Byteria",
    "",
    "김나환이 운영하는 소프트웨어 스튜디오.",
    "2022년 설립, 서울, 대한민국.",
    "",
    "제대로 작동하는 것을 만듭니다.",
    "",
    "→ byteria.im",
  ],
  "services.txt": [
    "Byteria 서비스",
    "════════════════",
    "  · 웹 애플리케이션 개발",
    "  · 모바일 앱 (iOS / Android)",
    "  · 데스크톱 애플리케이션",
    "  · 서버 & 클라우드 인프라",
    "  · 데이터베이스 설계 & 최적화",
    "  · 임베디드 / IoT 시스템",
    "",
    "Contact: nhkim@byteria.im",
  ],
};

export const SKILLS_DATA = [
  {
    category: "프론트엔드",
    items: [
      { name: "TypeScript", pct: 90 },
      { name: "React     ", pct: 85 },
      { name: "Next.js   ", pct: 85 },
      { name: "Vue.js    ", pct: 70 },
    ],
  },
  {
    category: "백엔드",
    items: [
      { name: "Node.js   ", pct: 80 },
      { name: "Python    ", pct: 75 },
      { name: "Go        ", pct: 60 },
      { name: ".NET      ", pct: 60 },
    ],
  },
  {
    category: "모바일",
    items: [
      { name: "React Native", pct: 75 },
      { name: "Flutter     ", pct: 55 },
    ],
  },
  {
    category: "데브옵스 & 클라우드",
    items: [
      { name: "Docker    ", pct: 80 },
      { name: "Kubernetes", pct: 65 },
      { name: "AWS / GCP ", pct: 65 },
    ],
  },
  {
    category: "임베디드 / IoT",
    items: [
      { name: "Arduino   ", pct: 75 },
      { name: "ESP32     ", pct: 70 },
    ],
  },
] as const;

export const PROJECTS_DATA = [
  {
    name: "Byteria",
    description: "1인 소프트웨어 스튜디오 (2022~현재)",
    tags: "Web · Mobile · Infra · Embedded · IoT",
    url: "byteria.im",
  },
  {
    name: "nahwan.kim",
    description: "이 터미널 포트폴리오 사이트",
    tags: "Stack: Next.js, TypeScript, Tailwind",
    url: "nahwan.kim",
  },
  {
    name: "IoT Dashboard",
    description: "실시간 센서 모니터링 플랫폼",
    tags: "Stack: ESP32, MQTT, React, Node.js",
    url: null,
  },
] as const;
