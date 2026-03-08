"use client";

import { PORTFOLIO, VIRTUAL_FILES } from "@/lib/portfolio-data";

interface ByteriaPanelProps {
  onClose: () => void;
}

export default function ByteriaPanel({ onClose }: ByteriaPanelProps) {
  const services = VIRTUAL_FILES["services.txt"].filter((l) => l.startsWith("  ·"));

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: "2rem",
        maxWidth: 480,
        width: "90vw",
        fontFamily: "Nunito, sans-serif",
        animation: "slideUp 0.25s ease",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        position: "relative",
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
          color: "#555",
        }}
      >
        ✕
      </button>

      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🏢</div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#2d2d2d", margin: 0 }}>
          {PORTFOLIO.studio.name}
        </h2>
        <p style={{ color: "#888", fontSize: "0.9rem", margin: "4px 0 0" }}>
          {PORTFOLIO.studio.founded}년 설립 · 서울 · 1인 스튜디오
        </p>
      </div>

      <div
        style={{
          background: "#f5f5f5",
          borderRadius: 12,
          padding: "1rem 1.2rem",
          marginBottom: "1.2rem",
        }}
      >
        <p style={{ margin: 0, color: "#444", lineHeight: 1.7, fontSize: "0.95rem" }}>
          모든 영역에서 제대로 작동하는 소프트웨어를 만듭니다.
        </p>
      </div>

      <h3 style={{ fontSize: "0.85rem", fontWeight: 700, color: "#999", letterSpacing: "0.08em", marginBottom: 10 }}>
        서비스
      </h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "1.5rem" }}>
        {services.map((s, i) => (
          <span
            key={i}
            style={{
              background: "#f0f0f0",
              borderRadius: 20,
              padding: "4px 14px",
              fontSize: "0.85rem",
              color: "#555",
            }}
          >
            {s.replace("  · ", "")}
          </span>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "#f0f7ff",
          borderRadius: 10,
          padding: "10px 14px",
        }}
      >
        <span style={{ fontSize: 16 }}>🌐</span>
        <span style={{ color: "#4a90e2", fontWeight: 700 }}>{PORTFOLIO.web.studio}</span>
      </div>

      <p style={{ marginTop: "1.2rem", fontSize: "0.8rem", color: "#aaa", textAlign: "center" }}>
        <kbd style={{ background: "#eee", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem" }}>Esc</kbd> 또는 바깥 클릭으로 닫기
      </p>
    </div>
  );
}
