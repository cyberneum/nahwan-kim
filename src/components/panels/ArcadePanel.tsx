"use client";

import Link from "next/link";
import { HACK_LINES } from "@/lib/portfolio-data";
import { useState, useEffect, useRef } from "react";

interface ArcadePanelProps {
  onClose: () => void;
}

export default function ArcadePanel({ onClose }: ArcadePanelProps) {
  const [hackLines, setHackLines] = useState<string[]>([]);
  const [hacking, setHacking] = useState(false);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idxRef = useRef(0);

  const startHack = () => {
    if (hacking || done) return;
    setHacking(true);
    setHackLines([]);
    idxRef.current = 0;

    intervalRef.current = setInterval(() => {
      const line = HACK_LINES[idxRef.current];
      setHackLines((prev) => [...prev, line]);
      idxRef.current++;
      if (idxRef.current >= HACK_LINES.length) {
        clearInterval(intervalRef.current!);
        setHacking(false);
        setDone(true);
      }
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div
      style={{
        background: "#0d1f0d",
        borderRadius: 20,
        padding: "2rem",
        maxWidth: 480,
        width: "90vw",
        fontFamily: "Nunito, sans-serif",
        animation: "slideUp 0.25s ease",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(100,255,100,0.1)",
        position: "relative",
        border: "1px solid rgba(100,255,100,0.2)",
      }}
    >
      <button
        onClick={onClose}
        aria-label="닫기"
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          background: "none",
          border: "none",
          fontSize: 22,
          cursor: "pointer",
          color: "#98FB98",
        }}
      >
        ✕
      </button>

      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🕹️</div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#98FB98", margin: 0 }}>
          오락실
        </h2>
        <p style={{ color: "#4a8a4a", fontSize: "0.9rem", margin: "4px 0 0" }}>
          이스터에그 & 비밀 통로
        </p>
      </div>

      {/* Hacker easter egg */}
      <div
        style={{
          background: "#0a160a",
          borderRadius: 12,
          padding: "1rem",
          marginBottom: "1.2rem",
          minHeight: 120,
          fontFamily: "monospace",
          fontSize: "0.8rem",
          color: "#50fa7b",
          overflowY: "auto",
          maxHeight: 200,
        }}
      >
        {hackLines.length === 0 && !hacking && (
          <span style={{ color: "#4a8a4a" }}>$ _</span>
        )}
        {hackLines.map((line, i) => (
          <div key={i}>{line || "\u00A0"}</div>
        ))}
        {hacking && <span style={{ animation: "blink 1s step-end infinite" }}>▌</span>}
      </div>

      <button
        onClick={startHack}
        disabled={hacking}
        style={{
          width: "100%",
          padding: "10px",
          background: hacking ? "#1a3a1a" : "linear-gradient(135deg, #50fa7b, #2adb5a)",
          color: hacking ? "#4a8a4a" : "#0a160a",
          border: "none",
          borderRadius: 10,
          fontSize: "0.95rem",
          fontWeight: 800,
          cursor: hacking ? "not-allowed" : "pointer",
          fontFamily: "Nunito, sans-serif",
          marginBottom: "1rem",
          transition: "background 0.2s",
        }}
      >
        {done ? "해킹 완료. GG." : hacking ? "해킹 중..." : "🔓 해킹 시작"}
      </button>

      {/* Terminal link */}
      <Link
        href="/cli"
        onClick={onClose}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          background: "rgba(152,251,152,0.1)",
          border: "1px solid rgba(152,251,152,0.3)",
          borderRadius: 10,
          padding: "10px",
          color: "#98FB98",
          textDecoration: "none",
          fontSize: "0.9rem",
          fontWeight: 700,
          transition: "background 0.2s",
        }}
      >
        <span>⌨️</span>
        터미널 모드로 전환 →
      </Link>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>

      <p style={{ marginTop: "1rem", fontSize: "0.8rem", color: "#2a5a2a", textAlign: "center" }}>
        <kbd style={{ background: "#1a3a1a", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem", color: "#98FB98" }}>Esc</kbd> 또는 바깥 클릭으로 닫기
      </p>
    </div>
  );
}
