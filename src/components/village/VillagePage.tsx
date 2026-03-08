"use client";

import { useState, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import SemanticLayer from "./SemanticLayer";
import WebGLGate from "./WebGLGate";
import LoadingScreen from "./LoadingScreen";
import PanelOverlay, { PanelId } from "@/components/panels/PanelOverlay";
import { PORTFOLIO, SKILLS_DATA } from "@/lib/portfolio-data";

// Dynamic import to avoid SSR issues with Three.js
const VillageScene = dynamic(
  () =>
    import("./VillageScene").then((m) => ({ default: m.VillageScene })),
  { ssr: false }
);

export default function VillagePage() {
  const [activePanelId, setActivePanelId] = useState<PanelId>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [nearBuilding, setNearBuilding] = useState(false);

  const handleBuildingEnter = useCallback((buildingId: string) => {
    setActivePanelId(buildingId as PanelId);
  }, []);

  const handleClosePanel = useCallback(() => {
    setActivePanelId(null);
  }, []);

  const allSkills = SKILLS_DATA.flatMap((cat) =>
    cat.items.map((item) => item.name.trim())
  );

  return (
    <>
      <SemanticLayer
        name={PORTFOLIO.name}
        title="풀스택 & 임베디드 엔지니어"
        description="Byteria 창립자. 웹, 모바일, 서버 인프라, IoT 시스템을 만듭니다."
        url={`https://${PORTFOLIO.web.portfolio}`}
        skills={allSkills}
        socials={{
          email: PORTFOLIO.email.personal,
        }}
      />

      <LoadingScreen isReady={sceneReady} />

      <WebGLGate fallbackPath="/cli">
        <div
          style={{
            width: "100vw",
            height: "100vh",
            position: "relative",
            overflow: "hidden",
            background: "#87CEEB",
          }}
        >
          <Suspense fallback={null}>
            <VillageScene
              onBuildingEnter={handleBuildingEnter}
              onNearBuildingChange={(id) => setNearBuilding(!!id)}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>

          {/* HUD: hint text — hide when near a building to avoid overlap */}
          {!nearBuilding && (
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(0,0,0,0.45)",
                color: "#fff",
                borderRadius: 20,
                padding: "8px 20px",
                fontSize: "0.85rem",
                fontFamily: "Nunito, sans-serif",
                fontWeight: 600,
                pointerEvents: "none",
                backdropFilter: "blur(4px)",
                whiteSpace: "nowrap",
              }}
            >
              WASD / 방향키로 이동 · 건물에 다가가면 입장할 수 있어요
            </div>
          )}

          {/* Nav: switch to terminal */}
          <Link
            href="/cli"
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              background: "rgba(0,0,0,0.45)",
              color: "#fff",
              borderRadius: 20,
              padding: "8px 18px",
              fontSize: "0.85rem",
              fontFamily: "Nunito, sans-serif",
              fontWeight: 700,
              textDecoration: "none",
              backdropFilter: "blur(4px)",
              transition: "background 0.2s",
            }}
          >
            ⌨️ 터미널 모드
          </Link>
        </div>
      </WebGLGate>

      <PanelOverlay activePanelId={activePanelId} onClose={handleClosePanel} />
    </>
  );
}
