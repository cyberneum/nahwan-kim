"use client";

import { PROJECTS_DATA } from "@/lib/portfolio-data";

interface ProjectsPanelProps {
  onClose: () => void;
}

export default function ProjectsPanel({ onClose }: ProjectsPanelProps) {
  return (
    <div
      style={{
        background: "#F5F0FF",
        borderRadius: 20,
        padding: "2rem",
        maxWidth: 520,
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>🎨</div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#2d2d2d", margin: 0 }}>
          프로젝트
        </h2>
        <p style={{ color: "#888", fontSize: "0.9rem", margin: "4px 0 0" }}>
          만들어 온 것들
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {PROJECTS_DATA.map((project) => (
          <div
            key={project.name}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "1rem 1.2rem",
              border: "2px solid #E6E6FA",
              transition: "border-color 0.2s",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 8,
              }}
            >
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 800,
                  color: "#6b4fbb",
                  margin: 0,
                }}
              >
                {project.name}
              </h3>
              {project.url && (
                <span
                  style={{
                    fontSize: "0.78rem",
                    color: "#9b80d4",
                    background: "#f0eaff",
                    borderRadius: 20,
                    padding: "2px 10px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {project.url}
                </span>
              )}
            </div>
            <p style={{ margin: "6px 0 4px", color: "#555", fontSize: "0.9rem" }}>
              {project.description}
            </p>
            <p style={{ margin: 0, color: "#999", fontSize: "0.8rem" }}>
              {project.tags}
            </p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "1.2rem", fontSize: "0.8rem", color: "#aaa", textAlign: "center" }}>
        <kbd style={{ background: "#eee", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem" }}>Esc</kbd> 또는 바깥 클릭으로 닫기
      </p>
    </div>
  );
}
