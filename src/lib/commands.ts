export interface CommandResult {
  output: string[];
  isHTML?: boolean;
  special?: "matrix" | "glitch" | "hack" | "theme";
  theme?: string;
}

const ASCII_ART = `
 ███╗   ██╗ █████╗ ██╗  ██╗██╗    ██╗ █████╗ ███╗   ██╗
 ████╗  ██║██╔══██╗██║  ██║██║    ██║██╔══██╗████╗  ██║
 ██╔██╗ ██║███████║███████║██║ █╗ ██║███████║██╔██╗ ██║
 ██║╚██╗██║██╔══██║██╔══██║██║███╗██║██╔══██║██║╚██╗██║
 ██║ ╚████║██║  ██║██║  ██║╚███╔███╔╝██║  ██║██║ ╚████║
 ╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═══╝
`;

const FORTUNES = [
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

let currentDir = "~";

const VIRTUAL_FS: Record<string, string[]> = {
  "~": ["resume.txt", "about.md", "projects/", "byteria/", ".bashrc"],
  "~/projects": ["nahwan.kim/", "byteria-web/", "iot-dashboard/"],
  "~/byteria": ["README.md", "services.txt", "clients.txt"],
};

const VIRTUAL_FILES: Record<string, string[]> = {
  "resume.txt": [
    "═══════════════════════════════════════════════",
    "  NAHWAN KIM  |  Full-Stack + Embedded Engineer",
    "═══════════════════════════════════════════════",
    "",
    "CONTACT",
    "  Email   : me@nahwan.kim / nhkim@byteria.im",
    "  Web      : byteria.im",
    "  Location : Seoul, South Korea",
    "",
    "SUMMARY",
    "  Founder & sole developer at Byteria (2022~).",
    "  Full-stack dev with a love for hardware.",
    "  Builds web, mobile, desktop, server infra,",
    "  embedded systems, and IoT — all in one.",
    "",
    "EXPERIENCE",
    "  Byteria  |  Founder & Developer  |  2022 ~ present",
    "    - Solo software house / 1-person dev studio",
    "    - Web, mobile, embedded, infra consulting",
    "",
    "SKILLS",
    "  Languages : TypeScript, Python, Go, .NET, C",
    "  Frontend  : React, Next.js, Vue.js",
    "  Mobile    : React Native, Flutter",
    "  Backend   : Node.js, FastAPI, Go",
    "  DevOps    : Docker, K8s, AWS, GCP",
    "  Embedded  : Arduino, ESP32, RTOS",
    "",
    "  [ Type 'skills' for the full breakdown ]",
    "",
  ],
  "about.md": [
    "# About Nahwan Kim",
    "",
    "Hi! I'm a full-stack developer and embedded engineer",
    "based in Seoul, South Korea.",
    "",
    "## What I do",
    "I run **Byteria** (byteria.im), a 1-person dev studio",
    "building software across every layer of the stack:",
    "  - Web & mobile apps",
    "  - Server infrastructure",
    "  - Embedded / IoT devices",
    "",
    "## Philosophy",
    "Good software is invisible — it just works.",
    "I obsess over the details so users don't have to.",
    "",
    "[ Type 'about' for the terminal version ]",
  ],
  ".bashrc": [
    "# ~/.bashrc — Nahwan's shell config",
    "",
    'export COFFEE="always"',
    'export SLEEP="optional"',
    'export PASSION="required"',
    "",
    'alias ll="ls -la"',
    'alias gs="git status"',
    'alias yolo="git push --force"',
    "",
    "# If it ain't broke, add more features.",
  ],
  "README.md": [
    "# Byteria",
    "",
    "Software studio run by Nahwan Kim.",
    "Est. 2022, Seoul, South Korea.",
    "",
    "We build things that work.",
    "",
    "→ byteria.im",
  ],
  "services.txt": [
    "Byteria Services",
    "════════════════",
    "  · Web application development",
    "  · Mobile app (iOS / Android)",
    "  · Desktop application",
    "  · Server & cloud infrastructure",
    "  · Database design & optimization",
    "  · Embedded / IoT systems",
    "",
    "Contact: nhkim@byteria.im",
  ],
};

const commands: Record<string, (args?: string) => CommandResult> = {
  help: () => ({
    output: [
      "Available commands:",
      "",
      "  about          — Who am I?",
      "  skills         — Technical skills & stack",
      "  projects       — Things I've built",
      "  contact        — How to reach me",
      "  social         — Social & web links",
      "  email          — Email address",
      "  whoami         — Current user",
      "  date           — Current date & time",
      "  clear          — Clear terminal",
      "  echo [text]    — Echo text back",
      "  banner         — Show welcome banner",
      "  history        — Command history",
      "",
      "  ls             — List files",
      "  cat [file]     — Read a file",
      "  cd [dir]       — Change directory",
      "  pwd            — Current directory",
      "",
      "  neofetch       — System info (neofetch style)",
      "  fortune        — Random developer quote",
      "  coffee         — Essential fuel",
      "  matrix         — Go deeper...",
      "  hack           — Totally legit hacking",
      "  sudo rm -rf /  — Don't.",
      "  theme [name]   — Change color theme",
      "                   (dracula|monokai|nord|solarized)",
      "",
      'Tip: Press Tab to autocomplete commands.',
      'Tip: Use ↑ / ↓ to navigate command history.',
    ],
  }),

  about: () => ({
    output: [
      ...ASCII_ART.split("\n"),
      "  Hi, I'm Nahwan Kim (김나환).",
      "",
      "  Full-stack developer & embedded engineer.",
      "  Founder of Byteria — a 1-person software studio",
      "  building web, mobile, desktop, infra, and IoT",
      "  solutions since 2022.",
      "",
      "  Based in Seoul, South Korea.",
      "  I ship code across every layer of the stack.",
      "",
      '  Type "skills"   to see what I work with.',
      '  Type "projects" to see what I\'ve shipped.',
      '  Type "contact"  to get in touch.',
    ],
  }),

  skills: () => ({
    output: [
      "Technical Skills",
      "════════════════════════════════════════════════",
      "",
      "  FRONTEND",
      "  TypeScript  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░  90%",
      "  React       ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░  85%",
      "  Next.js     ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░  85%",
      "  Vue.js      ▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░  70%",
      "",
      "  BACKEND",
      "  Node.js     ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░  80%",
      "  Python      ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░  75%",
      "  Go          ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░  60%",
      "  .NET        ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░  60%",
      "",
      "  MOBILE",
      "  React Native▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░  75%",
      "  Flutter     ▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░  55%",
      "",
      "  DEVOPS & CLOUD",
      "  Docker      ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░  80%",
      "  Kubernetes  ▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░  65%",
      "  AWS / GCP   ▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░  65%",
      "",
      "  EMBEDDED / IoT",
      "  Arduino     ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░  75%",
      "  ESP32       ▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░  70%",
      "",
    ],
  }),

  projects: () => ({
    output: [
      "Projects",
      "════════════════════════════════════════════════",
      "",
      "  ┌──────────────────────────────────────────┐",
      "  │  Byteria                                 │",
      "  │  1-person software studio (2022~present) │",
      "  │  Web · Mobile · Infra · Embedded · IoT   │",
      "  │  → byteria.im                            │",
      "  └──────────────────────────────────────────┘",
      "",
      "  ┌──────────────────────────────────────────┐",
      "  │  nahwan.kim                              │",
      "  │  This terminal portfolio site            │",
      "  │  Stack: Next.js, TypeScript, Tailwind    │",
      "  │  → nahwan.kim                            │",
      "  └──────────────────────────────────────────┘",
      "",
      "  ┌──────────────────────────────────────────┐",
      "  │  IoT Dashboard                           │",
      "  │  Real-time sensor monitoring platform    │",
      "  │  Stack: ESP32, MQTT, React, Node.js      │",
      "  └──────────────────────────────────────────┘",
      "",
      '  Type "cat resume.txt" for full history.',
    ],
  }),

  contact: () => ({
    output: [
      "Contact",
      "════════════════════════════════════════════════",
      "",
      "  Personal  → me@nahwan.kim",
      "  Business  → nhkim@byteria.im",
      "  Web       → byteria.im",
      "",
      "  Feel free to reach out — I don't bite.",
      '  (Unless you send "Hi" with no context.)',
    ],
  }),

  social: () => ({
    output: [
      "Links",
      "════════════════════════════════════════════════",
      "",
      "  Byteria   → byteria.im",
      "  Portfolio → nahwan.kim",
      "  Email     → me@nahwan.kim",
      "",
      "  (More links coming soon...)",
    ],
  }),

  email: () => ({
    output: [
      "",
      "  Personal : me@nahwan.kim",
      "  Business : nhkim@byteria.im",
      "",
      "  Both work — pick whichever fits.",
    ],
  }),

  whoami: () => ({
    output: ["visitor@nahwan.kim"],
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
      "╔══════════════════════════════════════════════════╗",
      "║                                                  ║",
      "║   Welcome to nahwan.kim                          ║",
      "║                                                  ║",
      '║   Type "help" to see available commands.         ║',
      '║   Type "about" to learn more about me.           ║',
      "║                                                  ║",
      "╚══════════════════════════════════════════════════╝",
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
      "  Studio     Byteria (byteria.im) — est. 2022",
      "",
    ],
  }),

  fortune: () => {
    const quote = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
    return {
      output: [
        "",
        "  ┌─────────────────────────────────────────┐",
        `  │ ${quote.substring(0, 41).padEnd(41)} │`,
        ...(quote.length > 41
          ? quote
              .substring(41)
              .match(/.{1,41}/g)!
              .map((l) => `  │ ${l.padEnd(41)} │`)
          : []),
        "  └─────────────────────────────────────────┘",
        "",
      ],
    };
  },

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
