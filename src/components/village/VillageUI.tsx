'use client';

import { useMobileDetect } from '@/hooks/useMobileDetect';

interface VillageUIProps {
  nearBuilding?: string | null;
  onBuildingEnter?: (buildingId: string) => void;
}

const BUILDING_LABELS: Record<string, string> = {
  about: '소개',
  byteria: 'Byteria',
  skills: '기술 스택',
  projects: '프로젝트',
  coffee: '커피숍',
  arcade: '오락실',
};

export function VillageUI({ nearBuilding, onBuildingEnter }: VillageUIProps) {
  const isMobile = useMobileDetect();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      {/* Top-left: title */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          background: 'rgba(0,0,0,0.45)',
          backdropFilter: 'blur(4px)',
          borderRadius: 12,
          padding: '8px 16px',
          color: '#FFE4A0',
          fontFamily: 'monospace',
          fontSize: 14,
          fontWeight: 'bold',
          letterSpacing: 1,
          border: '1px solid rgba(255,228,160,0.3)',
        }}
      >
        nahwan.kim — 빌리지
      </div>


      {/* Center-bottom: building proximity prompt */}
      {nearBuilding && (
        <div
          style={{
            position: 'absolute',
            bottom: isMobile ? 140 : 32,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(6px)',
            borderRadius: 16,
            padding: '12px 24px',
            color: '#FFE4A0',
            fontFamily: 'monospace',
            fontSize: 15,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: '1px solid rgba(255,228,160,0.4)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
            pointerEvents: 'all',
            cursor: 'pointer',
            animation: 'pulse 1.5s ease-in-out infinite',
          }}
          onClick={() => onBuildingEnter?.(nearBuilding)}
        >
          <span style={{ fontSize: 20 }}>🏠</span>
          <span>{BUILDING_LABELS[nearBuilding] ?? nearBuilding} 입장</span>
          {!isMobile && <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>[E]</span>}
        </div>
      )}


      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: translateX(-50%) scale(1); }
          50% { opacity: 0.85; transform: translateX(-50%) scale(1.02); }
        }
      `}</style>
    </div>
  );
}
