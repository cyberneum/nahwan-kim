'use client';

import { useRef, useState, useEffect, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Ground } from './Ground';
import { Sky } from './Sky';
import { Building } from './Building';
import { Decorations } from './Decorations';
import { Camera } from './Camera';
import { Player } from './Player';
import { MobileControls } from './MobileControls';
import { VillageUI } from './VillageUI';
import { BUILDINGS, PLAYER_START } from '@/lib/village-config';
import { useMobileDetect } from '@/hooks/useMobileDetect';

interface VillageSceneProps {
  onBuildingEnter?: (buildingId: string) => void;
  onNearBuildingChange?: (buildingId: string | null) => void;
  onReady?: () => void;
}

function SceneLighting() {
  return (
    <>
      {/* Warm sun directional light */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.5}
        color="#FFF5E0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={60}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      {/* Soft ambient fill */}
      <ambientLight intensity={0.6} color="#E8F4FF" />
      {/* Subtle fill from below (bounce light) */}
      <directionalLight position={[-5, -10, -5]} intensity={0.2} color="#98FB98" />
    </>
  );
}

interface VillageContentProps {
  onBuildingClick?: (buildingId: string) => void;
  onNearBuilding?: (buildingId: string | null) => void;
  playerPosRef: React.MutableRefObject<THREE.Vector3>;
  joystickRef: React.MutableRefObject<{ x: number; z: number }>;
}

function VillageContent({ onBuildingClick, onNearBuilding, playerPosRef, joystickRef }: VillageContentProps) {
  return (
    <>
      <SceneLighting />
      <Sky />
      <Ground />
      <Decorations />

      {BUILDINGS.map((building) => (
        <Building
          key={building.id}
          config={building}
          onEnter={onBuildingClick}
        />
      ))}

      <Player
        positionRef={playerPosRef}
        onNearBuilding={onNearBuilding}
        joystickRef={joystickRef}
      />

      <Camera playerRef={playerPosRef} />
    </>
  );
}

export function VillageScene({ onBuildingEnter, onNearBuildingChange, onReady }: VillageSceneProps) {
  const playerPosRef = useRef<THREE.Vector3>(new THREE.Vector3(...PLAYER_START));
  const joystickRef = useRef<{ x: number; z: number }>({ x: 0, z: 0 });
  const [nearBuilding, setNearBuilding] = useState<string | null>(null);
  const nearBuildingRef = useRef<string | null>(null);
  const isMobile = useMobileDetect();

  const handleNearBuilding = useCallback((id: string | null) => {
    nearBuildingRef.current = id;
    setNearBuilding(id);
    onNearBuildingChange?.(id);
  }, [onNearBuildingChange]);

  const handleEnter = useCallback(() => {
    if (nearBuildingRef.current) {
      onBuildingEnter?.(nearBuildingRef.current);
    }
  }, [onBuildingEnter]);

  // E key to enter building
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyE') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleEnter]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Canvas
        shadows
        camera={{ fov: 45, near: 0.1, far: 200 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        style={{ width: '100%', height: '100%' }}
        onCreated={() => onReady?.()}
      >
        <Suspense fallback={null}>
          <VillageContent
            onBuildingClick={onBuildingEnter}
            onNearBuilding={handleNearBuilding}
            playerPosRef={playerPosRef}
            joystickRef={joystickRef}
          />
        </Suspense>
      </Canvas>

      {/* HTML overlays outside Canvas */}
      <VillageUI
        nearBuilding={nearBuilding}
        onBuildingEnter={() => handleEnter()}
      />

      {isMobile && (
        <MobileControls
          joystickRef={joystickRef}
          onInteract={handleEnter}
        />
      )}
    </div>
  );
}
