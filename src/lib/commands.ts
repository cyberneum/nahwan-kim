import {
  ASCII_BANNER,
  VIRTUAL_FS,
  VIRTUAL_FILES,
  PORTFOLIO,
  HACK_LINES,
} from "./portfolio-data";
import {
  randomFortune,
  renderSkills,
  renderProjects,
  renderContact,
  renderSocial,
  renderEmail,
} from "./ascii-helpers";

export interface CommandResult {
  output: string[];
  isHTML?: boolean;
  special?: "matrix" | "glitch" | "hack" | "theme";
  theme?: string;
}

let currentDir = "~";

const commands: Record<string, (args?: string) => CommandResult> = {
  help: () => ({
    output: [
      "사용 가능한 명령어:",
      "",
      "  about          — 나는 누구?",
      "  skills         — 기술 스택",
      "  projects       — 만들어 온 것들",
      "  contact        — 연락처",
      "  social         — 소셜 & 웹 링크",
      "  email          — 이메일 주소",
      "  whoami         — 현재 사용자",
      "  date           — 현재 날짜 & 시간",
      "  clear          — 터미널 초기화",
      "  echo [text]    — 텍스트 출력",
      "  banner         — 환영 배너 보기",
      "  history        — 명령어 기록",
      "",
      "  ls             — 파일 목록",
      "  cat [file]     — 파일 읽기",
      "  cd [dir]       — 디렉토리 이동",
      "  pwd            — 현재 디렉토리",
      "",
      "  neofetch       — 시스템 정보",
      "  fortune        — 랜덤 개발자 명언",
      "  coffee         — 필수 연료",
      "  matrix         — 더 깊이...",
      "  hack           — 완전 합법 해킹",
      "  sudo rm -rf /  — 하지 마세요.",
      "  theme [name]   — 색상 테마 변경",
      "                   (dracula|monokai|nord|solarized)",
      "",
      '팁: Tab 키로 명령어를 자동완성할 수 있어요.',
      '팁: ↑ / ↓ 키로 이전 명령어를 탐색할 수 있어요.',
    ],
  }),

  about: () => ({
    output: [
      ...ASCII_BANNER.split("\n"),
      `  안녕하세요, ${PORTFOLIO.nameKo}입니다.`,
      "",
      "  풀스택 개발자 겸 임베디드 엔지니어입니다.",
      `  1인 소프트웨어 스튜디오 ${PORTFOLIO.studio.name}의 창립자로`,
      "  웹, 모바일, 데스크톱, 인프라, IoT",
      `  솔루션을 ${PORTFOLIO.studio.founded}년부터 만들고 있습니다.`,
      "",
      "  서울에서 활동하고 있습니다.",
      "  모든 영역의 코드를 배포합니다.",
      "",
      '  "skills"를 입력하면 기술 스택을 볼 수 있어요.',
      '  "projects"를 입력하면 프로젝트를 볼 수 있어요.',
      '  "contact"를 입력하면 연락처를 볼 수 있어요.',
    ],
  }),

  skills: () => ({ output: renderSkills() }),

  projects: () => ({ output: renderProjects() }),

  contact: () => ({ output: renderContact() }),

  social: () => ({ output: renderSocial() }),

  email: () => ({ output: renderEmail() }),

  whoami: () => ({
    output: [`${PORTFOLIO.username}@${PORTFOLIO.hostname}`],
  }),

  date: () => ({
    output: [
      `  ${new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}`,
      "  (Asia/Seoul, KST)",
    ],
  }),

  clear: () => ({
    output: [],
  }),

  banner: () => ({
    output: [
      "",
      "  nahwan.kim에 오신 것을 환영합니다",
      "",
      '  "help"를 입력하면 사용 가능한 명령어를 볼 수 있어요.',
      '  "about"을 입력하면 저에 대해 알 수 있어요.',
      "",
    ],
  }),

  neofetch: () => ({
    output: [
      "",
      "         #####          nahwan@earth",
      "        #######         ───────────────────────",
      "        ##O#O##         OS: Human v1.0 (stable)",
      "        #######         Host: Planet Earth",
      "      ###########       Kernel: Brain 3.x (buggy)",
      "     #############      Uptime: since ~1990s",
      "    ###############     Shell: /bin/zsh (with oh-my-zsh)",
      "   #################    Resolution: 2 eyes × ∞",
      "  ###################   DE: macOS (dark mode, always)",
      " #####################  WM: i3 (in my heart)",
      " #####################  Terminal: iTerm2",
      " #####################  CPU: i9-Brain @ 2.4GHz (tired)",
      "  ###################   Memory: 16GB (mostly caffeine)",
      "   #####   #####        Disk: SSD 512GB (full of node_modules)",
      "",
      "  Languages  TypeScript · Python · Go · .NET · C",
      "  Interests  Code · Hardware · Coffee · Keyboards",
      `  Studio     ${PORTFOLIO.studio.name} (${PORTFOLIO.web.studio}) — est. ${PORTFOLIO.studio.founded}`,
      "",
    ],
  }),

  fortune: () => ({ output: randomFortune() }),

  coffee: () => ({
    output: [
      "",
      "        )  )  )",
      "       (  (  (     .",
      "       )  )  )    .  .",
      "      ___________    .  ",
      "     |           |-.    ",
      "     |           |  |   ",
      "     |    BREW   |  |   ",
      "     |___________|.'    ",
      "      '._______.'       ",
      "",
      "  Essential fuel — loading...",
      "  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  100%",
      "",
      "  Productivity restored. Ready to ship.",
    ],
  }),

  matrix: () => ({
    output: ["Entering the Matrix..."],
    special: "matrix",
  }),

  hack: () => ({
    output: ["Initializing hack sequence..."],
    special: "hack",
  }),

  theme: (args?: string) => {
    const validThemes = ["dracula", "monokai", "nord", "solarized"];
    if (!args || !validThemes.includes(args.toLowerCase())) {
      return {
        output: [
          "Usage: theme <name>",
          "",
          "  Available themes:",
          "  · dracula   (current default)",
          "  · monokai",
          "  · nord",
          "  · solarized",
          "",
          "Example: theme nord",
        ],
      };
    }
    return {
      output: [`Theme changed to: ${args.toLowerCase()}`],
      special: "theme",
      theme: args.toLowerCase(),
    };
  },

  ls: (args?: string) => {
    const dir = args ? `~/${args}` : currentDir;
    const files = VIRTUAL_FS[dir] || VIRTUAL_FS["~"];
    return {
      output: [
        `total ${files.length}`,
        ...files.map((f) =>
          f.endsWith("/")
            ? `drwxr-xr-x  nahwan  ${f}`
            : `-rw-r--r--  nahwan  ${f}`
        ),
      ],
    };
  },

  pwd: () => ({
    output: [
      currentDir === "~" ? "/home/nahwan" : `/home/nahwan/${currentDir.replace("~/", "")}`,
    ],
  }),

  cd: (args?: string) => {
    if (!args || args === "~" || args === "") {
      currentDir = "~";
      return { output: [] };
    }
    const target = `~/${args}`;
    if (VIRTUAL_FS[target]) {
      currentDir = target;
      return { output: [] };
    }
    return { output: [`cd: no such file or directory: ${args}`] };
  },

  history: () => ({
    output: ["(history is tracked in the terminal — use ↑ / ↓ to navigate)"],
  }),

  snake: () => ({
    output: [
      "",
      "  ┌────────────────────────────┐",
      "  │  🐍  Snake                 │",
      "  │                            │",
      "  │  Coming soon!              │",
      "  │                            │",
      "  │  For now, try:             │",
      "  │    · matrix                │",
      "  │    · hack                  │",
      "  │    · fortune               │",
      "  └────────────────────────────┘",
      "",
    ],
  }),
};

// sudo rm -rf / easter egg
function handleSudo(rest: string): CommandResult | null {
  const normalized = rest.replace(/\s+/g, " ").trim();
  if (normalized === "rm -rf /" || normalized === "rm -rf /*") {
    return {
      output: [
        "sudo: executing rm -rf /...",
        "Removing /bin...",
        "Removing /usr...",
        "Removing /home/nahwan...",
        "Removing /etc...",
        "Removing everything you hold dear...",
        "",
        "SYSTEM CRITICAL FAILURE",
        "████████████████████████████",
        "",
        "...Just kidding! :)",
        "All files are safe. nahwan.kim lives on.",
        "",
        '(But seriously, don\'t run that on your real machine.)',
      ],
      special: "glitch",
    };
  }
  return null;
}

function handleCat(filename: string): CommandResult {
  if (!filename) {
    return { output: ["Usage: cat <filename>", "Try: cat resume.txt"] };
  }
  const content = VIRTUAL_FILES[filename] || VIRTUAL_FILES[filename.replace("~/", "")];
  if (content) {
    return { output: content };
  }
  return {
    output: [
      `cat: ${filename}: No such file or directory`,
      "",
      "Available files: resume.txt, about.md, .bashrc",
    ],
  };
}

const COMMAND_LIST = [
  "help", "about", "skills", "projects", "contact", "social", "email",
  "whoami", "date", "clear", "banner", "neofetch", "fortune", "coffee",
  "matrix", "hack", "theme", "ls", "pwd", "cd", "cat", "history", "snake",
  "echo", "sudo",
];

export function getCommandList(): string[] {
  return COMMAND_LIST;
}

export { HACK_LINES };

export function executeCommand(
  input: string,
  cmdHistory?: string[]
): CommandResult {
  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();
  const [cmd, ...rest] = trimmed.split(/\s+/);
  const cmdLower = cmd?.toLowerCase() ?? "";

  if (!cmd) {
    return { output: [] };
  }

  if (cmdLower === "echo") {
    return { output: [rest.join(" ") || ""] };
  }

  if (cmdLower === "sudo") {
    const sudoResult = handleSudo(rest.join(" "));
    if (sudoResult) return sudoResult;
    return {
      output: [
        `sudo: command not found: ${rest[0] || "(nothing)"}`,
        "Nice try though.",
      ],
    };
  }

  if (cmdLower === "cat") {
    return handleCat(rest[0] || "");
  }

  if (cmdLower === "history") {
    if (cmdHistory && cmdHistory.length > 0) {
      return {
        output: cmdHistory.map((c, i) => `  ${String(i + 1).padStart(3)}  ${c}`),
      };
    }
    return { output: ["  (no command history yet)"] };
  }

  if (cmdLower === "theme") {
    return commands["theme"](rest.join(" ").toLowerCase());
  }

  if (cmdLower === "cd") {
    return commands["cd"](rest.join(" "));
  }

  if (cmdLower === "ls") {
    return commands["ls"](rest.join(" "));
  }

  // handle "sudo rm -rf /" typed as one full string
  if (lower === "sudo rm -rf /" || lower === "sudo rm -rf /*") {
    return handleSudo("rm -rf /")!;
  }

  const handler = commands[cmdLower];
  if (handler) {
    return handler(rest.join(" "));
  }

  return {
    output: [
      `command not found: ${cmd}`,
      'Type "help" to see available commands.',
    ],
  };
}

export { WELCOME_MESSAGE } from "./welcome";
