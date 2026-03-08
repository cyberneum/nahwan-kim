"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  KeyboardEvent,
} from "react";
import { executeCommand, getCommandList, WELCOME_MESSAGE } from "@/lib/commands";

interface HistoryLine {
  type: "input" | "output";
  content: string;
}

const THEMES: Record<string, Record<string, string>> = {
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

const HACK_LINES = [
  "Initializing payload...",
  "Bypassing firewall [██████████] 100%",
  "Connecting to mainframe...",
  "Cracking RSA-4096... just kidding, that would take forever.",
  "Injecting SQL... SELECT * FROM secrets WHERE value='priceless'",
  "Accessing Pentagon... Access Denied (obviously)",
  "Rerouting through 7 proxies...",
  "Loading hacker_tool.exe...",
  "Decrypting password: ************ → 'password123' (classic)",
  "Downloading more RAM...",
  "Overclocking CPU to 200GHz...",
  "Entering the Matrix...",
  "ls -la /root/secret_plans",
  "cat /etc/shadow | grep root",
  "ping -t google.com -s 65500",
  "Compiling kernel module...",
  "Running rm -rf node_modules && npm install (the real hack)",
  "Activating Skynet... just kidding.",
  "sudo make me a sandwich",
  "",
  ">>> HACK COMPLETE <<<",
  "Just kidding. You've been pranked.",
  "But seriously — nice try. :)",
];

function applyTheme(themeName: string) {
  const theme = THEMES[themeName];
  if (!theme) return;
  const root = document.documentElement;
  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

export default function Terminal() {
  const [history, setHistory] = useState<HistoryLine[]>([]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showMatrix, setShowMatrix] = useState(false);
  const [showGlitch, setShowGlitch] = useState(false);
  const [hackLines, setHackLines] = useState<string[]>([]);
  const [isHacking, setIsHacking] = useState(false);
  const [tabSuggestion, setTabSuggestion] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);
  const matrixAnimRef = useRef<number>(0);

  // Typing effect for welcome message on mount
  useEffect(() => {
    let cancelled = false;
    let lineIndex = 0;

    function addNextLine() {
      if (cancelled || lineIndex >= WELCOME_MESSAGE.length) return;
      const line = WELCOME_MESSAGE[lineIndex];
      lineIndex++;
      setHistory((prev) => [...prev, { type: "output", content: line }]);
      const delay = lineIndex < WELCOME_MESSAGE.length ? 60 : 0;
      setTimeout(addNextLine, delay);
    }

    setTimeout(addNextLine, 200);
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToBottom = useCallback(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, hackLines, scrollToBottom]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Matrix rain effect
  const startMatrix = useCallback(() => {
    setShowMatrix(true);
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = 14;
    const cols = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(cols).fill(1);
    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>{}[]|\\/*";

    function draw() {
      ctx!.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      ctx!.fillStyle = "#0f0";
      ctx!.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx!.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas!.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      matrixAnimRef.current = requestAnimationFrame(draw);
    }

    draw();

    setTimeout(() => {
      cancelAnimationFrame(matrixAnimRef.current);
      setShowMatrix(false);
    }, 3000);
  }, []);

  // Glitch effect
  const triggerGlitch = useCallback(() => {
    setShowGlitch(true);
    setTimeout(() => setShowGlitch(false), 1500);
  }, []);

  // Hack animation
  const runHack = useCallback(() => {
    setIsHacking(true);
    setHackLines([]);
    let i = 0;
    function addLine() {
      if (i >= HACK_LINES.length) {
        setIsHacking(false);
        return;
      }
      setHackLines((prev) => [...prev, HACK_LINES[i]]);
      i++;
      setTimeout(addLine, 120);
    }
    addLine();
  }, []);

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();

    const inputLine: HistoryLine = {
      type: "input",
      content: trimmed,
    };

    if (!trimmed) {
      setHistory((prev) => [...prev, inputLine]);
      return;
    }

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setHackLines([]);
      setInput("");
      setCommandHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
      setTabSuggestion("");
      return;
    }

    const result = executeCommand(trimmed, commandHistory);
    const outputLines: HistoryLine[] = result.output.map((line) => ({
      type: "output",
      content: line,
    }));

    setHistory((prev) => [...prev, inputLine, ...outputLines]);
    setInput("");
    setTabSuggestion("");

    if (trimmed) {
      setCommandHistory((prev) => [...prev, trimmed]);
    }
    setHistoryIndex(-1);

    // Handle specials after state updates
    if (result.special === "matrix") {
      setTimeout(startMatrix, 300);
    } else if (result.special === "glitch") {
      setTimeout(triggerGlitch, 300);
    } else if (result.special === "hack") {
      setTimeout(() => {
        setHackLines([]);
        runHack();
      }, 300);
    } else if (result.special === "theme" && result.theme) {
      applyTheme(result.theme);
    }
  }, [input, commandHistory, startMatrix, triggerGlitch, runHack]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        handleSubmit();
      } else if (e.key === "Tab") {
        e.preventDefault();
        // Autocomplete
        const partial = input.trim().toLowerCase();
        if (!partial) return;
        const matches = getCommandList().filter((c) => c.startsWith(partial));
        if (matches.length === 1) {
          setInput(matches[0]);
          setTabSuggestion("");
        } else if (matches.length > 1) {
          setTabSuggestion(matches.join("  "));
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length > 0) {
          const newIndex =
            historyIndex === -1
              ? commandHistory.length - 1
              : Math.max(0, historyIndex - 1);
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex !== -1) {
          const newIndex = historyIndex + 1;
          if (newIndex >= commandHistory.length) {
            setHistoryIndex(-1);
            setInput("");
          } else {
            setHistoryIndex(newIndex);
            setInput(commandHistory[newIndex]);
          }
        }
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        setHistory([]);
        setHackLines([]);
      } else {
        setTabSuggestion("");
      }
    },
    [handleSubmit, commandHistory, historyIndex, input]
  );

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <>
      {/* Matrix overlay */}
      {showMatrix && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "#000",
          }}
        >
          <canvas ref={matrixCanvasRef} style={{ display: "block" }} />
          <div
            style={{
              position: "absolute",
              bottom: 40,
              width: "100%",
              textAlign: "center",
              color: "#0f0",
              fontFamily: "monospace",
              fontSize: 16,
              opacity: 0.8,
            }}
          >
            There is no spoon.
          </div>
        </div>
      )}

      {/* Glitch overlay */}
      {showGlitch && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99,
            pointerEvents: "none",
            animation: "glitch 0.1s infinite",
            background:
              "repeating-linear-gradient(0deg, rgba(255,0,0,0.08) 0px, rgba(0,255,0,0.08) 2px, rgba(0,0,255,0.08) 4px)",
            mixBlendMode: "screen",
          }}
        />
      )}

      <div className="terminal-window" onClick={focusInput}>
        {/* Title Bar */}
        <div className="terminal-titlebar">
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="terminal-title">visitor@nahwan.kim: ~</span>
          <div className="w-14" />
        </div>

        {/* Terminal Body */}
        <div ref={terminalRef} className="terminal-body">
          {history.map((line, i) => (
            <div key={i} className="terminal-line">
              {line.type === "input" ? (
                <span>
                  <span style={{ color: "var(--green)" }}>visitor</span>
                  <span style={{ color: "var(--text)" }}>@</span>
                  <span style={{ color: "var(--cyan)" }}>nahwan.kim</span>
                  <span style={{ color: "var(--text)" }}>:</span>
                  <span style={{ color: "var(--purple)" }}>~</span>
                  <span style={{ color: "var(--text)" }}>$ </span>
                  <span style={{ color: "var(--text)" }}>{line.content}</span>
                </span>
              ) : (
                <span
                  className="terminal-output-line"
                  style={{ color: "var(--text)", whiteSpace: "pre" }}
                >
                  {line.content}
                </span>
              )}
            </div>
          ))}

          {/* Hack animation output */}
          {hackLines.map((line, i) => (
            <div key={`hack-${i}`} className="terminal-line">
              <span
                style={{
                  color: i === hackLines.length - 1 ? "#ff5555" : "#50fa7b",
                  whiteSpace: "pre",
                }}
              >
                {line}
              </span>
            </div>
          ))}

          {/* Tab suggestion */}
          {tabSuggestion && (
            <div className="terminal-line">
              <span style={{ color: "var(--cyan)", opacity: 0.7, whiteSpace: "pre" }}>
                {tabSuggestion}
              </span>
            </div>
          )}

          {/* Input Line */}
          <div className="terminal-input-line">
            <span style={{ color: "var(--green)" }}>visitor</span>
            <span style={{ color: "var(--text)" }}>@</span>
            <span style={{ color: "var(--cyan)" }}>nahwan.kim</span>
            <span style={{ color: "var(--text)" }}>:</span>
            <span style={{ color: "var(--purple)" }}>~</span>
            <span style={{ color: "var(--text)" }}>$ </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="terminal-input"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              inputMode="text"
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes glitch {
          0%   { transform: translate(0); }
          20%  { transform: translate(-3px, 2px); }
          40%  { transform: translate(3px, -2px); }
          60%  { transform: translate(-2px, 3px); }
          80%  { transform: translate(2px, -3px); }
          100% { transform: translate(0); }
        }
      `}</style>
    </>
  );
}
