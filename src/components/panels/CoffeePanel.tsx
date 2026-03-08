"use client";

import { useMemo } from "react";
import { FORTUNES } from "@/lib/portfolio-data";

interface CoffeePanelProps {
  onClose: () => void;
}

export default function CoffeePanel({ onClose }: CoffeePanelProps) {
  const fortune = useMemo(
    () => FORTUNES[Math.floor(Math.random() * FORTUNES.length)],
    []
  );

  // Split quote and author
  const dashIdx = fortune.lastIndexOf("—");
  const quote = dashIdx > -1 ? fortune.slice(0, dashIdx).trim() : fortune;
  const author = dashIdx > -1 ? fortune.slice(dashIdx).trim() : "";

  return (
    <div
      style={{
        background: "#FFF0F0",
        borderRadius: 20,
        padding: "2rem",
        maxWidth: 460,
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>☕</div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#2d2d2d", margin: 0 }}>
          커피숍
        </h2>
        <p style={{ color: "#888", fontSize: "0.9rem", margin: "4px 0 0" }}>
          커피 한 잔과 함께하는 명언
        </p>
      </div>

      <div
        style={{
          background: "#FFD6D6",
          borderRadius: 14,
          padding: "1.4rem 1.4rem",
          marginBottom: "1rem",
          borderLeft: "4px solid #FF7F7F",
        }}
      >
        <p
          style={{
            fontSize: "1rem",
            color: "#4a1010",
            lineHeight: 1.7,
            fontStyle: "italic",
            margin: 0,
          }}
        >
          {quote}
        </p>
        {author && (
          <p
            style={{
              margin: "10px 0 0",
              fontSize: "0.85rem",
              color: "#c05050",
              fontWeight: 700,
              textAlign: "right",
            }}
          >
            {author}
          </p>
        )}
      </div>

      <div
        style={{
          background: "rgba(255,127,127,0.1)",
          borderRadius: 10,
          padding: "10px 14px",
          fontSize: "0.85rem",
          color: "#c05050",
          textAlign: "center",
        }}
      >
        ☕ 새로고침하면 새 명언이 나와요
      </div>

      <p style={{ marginTop: "1.2rem", fontSize: "0.8rem", color: "#aaa", textAlign: "center" }}>
        <kbd style={{ background: "#eee", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem" }}>Esc</kbd> 또는 바깥 클릭으로 닫기
      </p>
    </div>
  );
}
