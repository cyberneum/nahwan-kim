"use client";

import { PORTFOLIO } from "@/lib/portfolio-data";

interface AboutPanelProps {
  onClose: () => void;
}

export default function AboutPanel({ onClose }: AboutPanelProps) {
  return (
    <div
      style={{
        background: "#FFF8E7",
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
          lineHeight: 1,
        }}
      >
        ✕
      </button>

      {/* Header */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div
          style={{
            fontSize: 48,
            marginBottom: 8,
          }}
        >
          🏠
        </div>
        <h2
          style={{
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "#2d2d2d",
            margin: 0,
          }}
        >
          {PORTFOLIO.name}
        </h2>
        <p style={{ color: "#888", fontSize: "0.95rem", margin: "4px 0 0" }}>
          {PORTFOLIO.nameKo} · {PORTFOLIO.location}
        </p>
      </div>

      {/* Bio */}
      <div
        style={{
          background: "#FFE4A0",
          borderRadius: 12,
          padding: "1rem 1.2rem",
          marginBottom: "1.2rem",
        }}
      >
        <p style={{ margin: 0, color: "#4a3800", lineHeight: 1.7, fontSize: "0.95rem" }}>
          안녕하세요! 서울에서 활동하는 풀스택 개발자 겸 임베디드 엔지니어입니다.
          1인 개발 스튜디오 <strong>Byteria</strong>를 운영하며 웹, 모바일, 서버 인프라, IoT 등
          모든 영역의 소프트웨어를 만들고 있습니다.
        </p>
      </div>

      {/* Contact */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <ContactItem icon="✉️" label="개인" value={PORTFOLIO.email.personal} />
        <ContactItem icon="💼" label="비즈니스" value={PORTFOLIO.email.business} />
        <ContactItem icon="🌐" label="웹" value={PORTFOLIO.web.portfolio} />
      </div>

      <p style={{ marginTop: "1.2rem", fontSize: "0.8rem", color: "#aaa", textAlign: "center" }}>
        <kbd style={{ background: "#eee", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem" }}>Esc</kbd> 또는 바깥 클릭으로 닫기
      </p>
    </div>
  );
}

function ContactItem({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "rgba(255,255,255,0.7)",
        borderRadius: 8,
        padding: "8px 12px",
      }}
    >
      <span style={{ fontSize: 16 }}>{icon}</span>
      <span style={{ color: "#888", fontSize: "0.8rem", minWidth: 64 }}>{label}</span>
      <span style={{ color: "#333", fontSize: "0.9rem", fontWeight: 600 }}>{value}</span>
    </div>
  );
}
