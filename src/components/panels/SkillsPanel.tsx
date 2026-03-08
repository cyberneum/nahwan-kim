"use client";

import { useEffect, useState } from "react";
import { SKILLS_DATA } from "@/lib/portfolio-data";

interface SkillsPanelProps {
  onClose: () => void;
}

export default function SkillsPanel({ onClose }: SkillsPanelProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        background: "#FFF5EC",
        borderRadius: 20,
        padding: "2rem",
        maxWidth: 520,
        width: "90vw",
        maxHeight: "80vh",
        overflowY: "auto",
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>🔧</div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#2d2d2d", margin: 0 }}>
          기술 스택
        </h2>
        <p style={{ color: "#888", fontSize: "0.9rem", margin: "4px 0 0" }}>
          기술 스택 & 숙련도
        </p>
      </div>

      {SKILLS_DATA.map((cat) => (
        <div key={cat.category} style={{ marginBottom: "1.4rem" }}>
          <h3
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "#e07020",
              letterSpacing: "0.1em",
              marginBottom: 10,
            }}
          >
            {cat.category}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {cat.items.map((skill) => (
              <div key={skill.name}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                    fontSize: "0.9rem",
                    color: "#333",
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{skill.name.trim()}</span>
                  <span style={{ color: "#e07020", fontWeight: 700 }}>{skill.pct}%</span>
                </div>
                <div
                  style={{
                    height: 8,
                    background: "#ffe0c0",
                    borderRadius: 4,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: "linear-gradient(90deg, #e07020, #ffb347)",
                      borderRadius: 4,
                      width: animated ? `${skill.pct}%` : "0%",
                      transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <p style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#aaa", textAlign: "center" }}>
        <kbd style={{ background: "#eee", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem" }}>Esc</kbd> 또는 바깥 클릭으로 닫기
      </p>
    </div>
  );
}
