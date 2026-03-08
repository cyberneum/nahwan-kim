"use client";

import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import AboutPanel from "./AboutPanel";
import ByteriaPanel from "./ByteriaPanel";
import SkillsPanel from "./SkillsPanel";
import ProjectsPanel from "./ProjectsPanel";
import CoffeePanel from "./CoffeePanel";
import ArcadePanel from "./ArcadePanel";

export type PanelId =
  | "about"
  | "byteria"
  | "skills"
  | "projects"
  | "coffee"
  | "arcade"
  | null;

interface PanelOverlayProps {
  activePanelId: PanelId;
  onClose: () => void;
}

const PANEL_MAP: Record<
  NonNullable<PanelId>,
  React.ComponentType<{ onClose: () => void }>
> = {
  about: AboutPanel,
  byteria: ByteriaPanel,
  skills: SkillsPanel,
  projects: ProjectsPanel,
  coffee: CoffeePanel,
  arcade: ArcadePanel,
};

export default function PanelOverlay({
  activePanelId,
  onClose,
}: PanelOverlayProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (activePanelId) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePanelId, handleKeyDown]);

  if (!activePanelId) return null;

  const PanelComponent = PANEL_MAP[activePanelId];
  if (!PanelComponent) return null;

  const overlay = (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
        animation: "fadeIn 0.2s ease",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <PanelComponent onClose={onClose} />
    </div>
  );

  return createPortal(overlay, document.body);
}
