'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { BuildingConfig } from '@/lib/village-config';

const OUTLINE_COLOR = '#1a1a2e';

function darkenColor(hex: string, factor: number): string {
  const c = new THREE.Color(hex);
  return `#${Math.round(c.r * factor * 255).toString(16).padStart(2, '0')}${Math.round(c.g * factor * 255).toString(16).padStart(2, '0')}${Math.round(c.b * factor * 255).toString(16).padStart(2, '0')}`;
}

function lightenColor(hex: string, factor: number): string {
  const c = new THREE.Color(hex);
  const r = Math.min(1, c.r * factor);
  const g = Math.min(1, c.g * factor);
  const b = Math.min(1, c.b * factor);
  return `#${Math.round(r * 255).toString(16).padStart(2, '0')}${Math.round(g * 255).toString(16).padStart(2, '0')}${Math.round(b * 255).toString(16).padStart(2, '0')}`;
}

interface BuildingProps {
  config: BuildingConfig;
  onEnter?: (buildingId: string) => void;
  playerPosition?: THREE.Vector3;
}

// Shared outline material factory
function OutlineMesh({ args, position, rotation, scale }: {
  args: [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={args} />
      <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
    </mesh>
  );
}

// ── ABOUT: Cozy modern house ──────────────────────────────────────────────────
function AboutBuilding({ w, h, d, config, onEnter, setHovered }: {
  w: number; h: number; d: number;
  config: BuildingConfig;
  onEnter?: (id: string) => void;
  setHovered: (v: boolean) => void;
}) {
  const wallColor = config.color;
  const roofColor = config.roofColor;
  const accent = config.accentColor;
  const darkWall = darkenColor(wallColor, 0.75);
  const windowGlass = '#C8E6FA';

  // Main body occupies ~70% of height, flat roof on top
  const bodyH = h * 0.75;
  const pitchH = h * 0.35;
  const pitchW = w * 0.45;

  return (
    <group>
      {/* Main body outline */}
      <OutlineMesh args={[w, bodyH, d]} position={[0, bodyH / 2, 0]} scale={[1.03, 1.02, 1.03]} />
      {/* Main body */}
      <mesh position={[0, bodyH / 2, 0]} castShadow receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onEnter?.(config.id)}
      >
        <boxGeometry args={[w, bodyH, d]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* Flat roof slab */}
      <mesh position={[0, bodyH + 0.08, 0]} castShadow>
        <boxGeometry args={[w + 0.3, 0.16, d + 0.3]} />
        <meshStandardMaterial color={darkenColor(roofColor, 0.9)} roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Small pitched section (left side of roof) */}
      <mesh position={[-w * 0.15, bodyH + 0.08 + pitchH / 2 + 0.08, 0]} castShadow>
        <boxGeometry args={[pitchW, pitchH * 0.08, d + 0.2]} />
        <meshStandardMaterial color={roofColor} roughness={0.8} metalness={0.05} />
      </mesh>
      {/* Pitched prism (triangular) */}
      <mesh position={[-w * 0.15, bodyH + pitchH * 0.5 + 0.12, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <coneGeometry args={[pitchH * 0.6, pitchH, 3]} />
        <meshStandardMaterial color={roofColor} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* Chimney */}
      <OutlineMesh args={[0.38, 1.1, 0.38]} position={[-w * 0.22, bodyH + 1.0, -d * 0.2]} scale={[1.08, 1.03, 1.08]} />
      <mesh position={[-w * 0.22, bodyH + 1.0, -d * 0.2]} castShadow>
        <boxGeometry args={[0.38, 1.1, 0.38]} />
        <meshStandardMaterial color={darkenColor(roofColor, 0.65)} roughness={0.9} metalness={0.0} />
      </mesh>
      {/* Chimney cap */}
      <mesh position={[-w * 0.22, bodyH + 1.6, -d * 0.2]}>
        <boxGeometry args={[0.5, 0.1, 0.5]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.6)} roughness={0.9} />
      </mesh>

      {/* Door */}
      <mesh position={[0, 0.85, d / 2 + 0.02]}>
        <boxGeometry args={[0.85, 1.7, 0.06]} />
        <meshStandardMaterial color={accent} roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Door frame */}
      <mesh position={[0, 0.85, d / 2 + 0.04]} scale={[1.12, 1.06, 1]}>
        <boxGeometry args={[0.85, 1.7, 0.04]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.6)} roughness={0.85} />
      </mesh>
      {/* Door knob */}
      <mesh position={[0.28, 0.82, d / 2 + 0.07]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Windows – square with cross bars */}
      {([-w / 3.2, w / 3.2] as number[]).map((wx, i) => (
        <group key={i} position={[wx, bodyH * 0.55, d / 2 + 0.01]}>
          <mesh>
            <boxGeometry args={[0.75, 0.75, 0.06]} />
            <meshStandardMaterial color={windowGlass} roughness={0.2} metalness={0.1} />
          </mesh>
          {/* Frame */}
          <mesh scale={[1.14, 1.14, 1]}>
            <boxGeometry args={[0.75, 0.75, 0.04]} />
            <meshStandardMaterial color={darkenColor(wallColor, 0.65)} roughness={0.85} />
          </mesh>
          {/* Cross */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.05, 0.75, 0.02]} />
            <meshBasicMaterial color={darkenColor(wallColor, 0.5)} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.75, 0.05, 0.02]} />
            <meshBasicMaterial color={darkenColor(wallColor, 0.5)} />
          </mesh>
        </group>
      ))}

      {/* Flower box under each window */}
      {([-w / 3.2, w / 3.2] as number[]).map((wx, i) => (
        <group key={`fb-${i}`} position={[wx, bodyH * 0.55 - 0.48, d / 2 + 0.07]}>
          <mesh>
            <boxGeometry args={[0.85, 0.18, 0.22]} />
            <meshStandardMaterial color={darkenColor(accent, 0.7)} roughness={0.9} />
          </mesh>
          {/* Little flowers */}
          {([-0.22, 0, 0.22] as number[]).map((fx, fi) => (
            <mesh key={fi} position={[fx, 0.14, 0]}>
              <sphereGeometry args={[0.07, 5, 5]} />
              <meshStandardMaterial color={i === 0 ? '#FF7EB3' : '#FFD966'} roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Steps */}
      <mesh position={[0, 0.08, d / 2 + 0.42]}>
        <boxGeometry args={[1.3, 0.16, 0.7]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.78)} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.02, d / 2 + 0.18]}>
        <boxGeometry args={[1.5, 0.04, 0.3]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.72)} roughness={0.9} />
      </mesh>
    </group>
  );
}

// ── BYTERIA: Sleek startup office ─────────────────────────────────────────────
function ByteriaBuilding({ w, h, d, config, onEnter, setHovered }: {
  w: number; h: number; d: number;
  config: BuildingConfig;
  onEnter?: (id: string) => void;
  setHovered: (v: boolean) => void;
}) {
  const wallColor = config.color;
  const accent = config.accentColor;
  const glassColor = '#A8D8F0';

  return (
    <group>
      {/* Main tower outline */}
      <OutlineMesh args={[w, h, d]} position={[0, h / 2, 0]} scale={[1.025, 1.015, 1.025]} />
      {/* Main tower */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onEnter?.(config.id)}
      >
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={wallColor} roughness={0.6} metalness={0.15} />
      </mesh>

      {/* Flat roof */}
      <mesh position={[0, h + 0.1, 0]}>
        <boxGeometry args={[w + 0.2, 0.2, d + 0.2]} />
        <meshStandardMaterial color={darkenColor(config.roofColor, 0.85)} roughness={0.7} metalness={0.2} />
      </mesh>

      {/* Rooftop antenna mast */}
      <mesh position={[w * 0.2, h + 0.9, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.6, 6]} />
        <meshStandardMaterial color={darkenColor(accent, 0.7)} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Antenna cross-arm */}
      <mesh position={[w * 0.2, h + 1.55, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.7, 6]} />
        <meshStandardMaterial color={darkenColor(accent, 0.7)} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Antenna blink light */}
      <mesh position={[w * 0.2, h + 1.72, 0]}>
        <sphereGeometry args={[0.07, 6, 6]} />
        <meshStandardMaterial color="#FF4444" emissive="#FF2222" emissiveIntensity={0.8} roughness={0.4} />
      </mesh>

      {/* Satellite dish */}
      <mesh position={[-w * 0.18, h + 0.35, d * 0.1]} rotation={[-Math.PI / 5, 0.3, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.06, 10]} />
        <meshStandardMaterial color={lightenColor(accent, 1.4)} metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[-w * 0.18, h + 0.35, d * 0.1]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 6]} />
        <meshStandardMaterial color={darkenColor(accent, 0.8)} metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Glass curtain wall panels (tall narrow windows) */}
      {([- w / 3, 0, w / 3] as number[]).map((wx, col) =>
        ([h * 0.22, h * 0.5, h * 0.78] as number[]).map((wy, row) => (
          <mesh key={`${col}-${row}`} position={[wx, wy, d / 2 + 0.02]}>
            <boxGeometry args={[0.6, h * 0.2, 0.05]} />
            <meshStandardMaterial color={glassColor} roughness={0.15} metalness={0.35} />
          </mesh>
        ))
      )}

      {/* Door – double glass */}
      <mesh position={[0, 0.9, d / 2 + 0.03]}>
        <boxGeometry args={[1.1, 1.8, 0.06]} />
        <meshStandardMaterial color={glassColor} roughness={0.15} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.9, d / 2 + 0.05]} scale={[1.1, 1.05, 1]}>
        <boxGeometry args={[1.1, 1.8, 0.04]} />
        <meshStandardMaterial color={darkenColor(accent, 0.7)} roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Canopy */}
      <mesh position={[0, 1.95, d / 2 + 0.5]}>
        <boxGeometry args={[1.8, 0.08, 0.9]} />
        <meshStandardMaterial color={accent} roughness={0.7} metalness={0.15} />
      </mesh>

      {/* Steps */}
      <mesh position={[0, 0.06, d / 2 + 0.38]}>
        <boxGeometry args={[1.8, 0.12, 0.65]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.72)} roughness={0.85} />
      </mesh>
    </group>
  );
}

// ── SKILLS: Workshop / maker space ───────────────────────────────────────────
function SkillsBuilding({ w, h, d, config, onEnter, setHovered }: {
  w: number; h: number; d: number;
  config: BuildingConfig;
  onEnter?: (id: string) => void;
  setHovered: (v: boolean) => void;
}) {
  const wallColor = config.color;
  const roofColor = config.roofColor;
  const accent = config.accentColor;
  const darkWall = darkenColor(wallColor, 0.72);

  return (
    <group>
      {/* Body outline */}
      <OutlineMesh args={[w, h, d]} position={[0, h / 2, 0]} scale={[1.03, 1.02, 1.03]} />
      {/* Body */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onEnter?.(config.id)}
      >
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} metalness={0.02} />
      </mesh>

      {/* Shed/sawtooth roof (two sloping slabs) */}
      <mesh position={[-w * 0.12, h + 0.3, 0]} rotation={[0, 0, -0.25]} castShadow>
        <boxGeometry args={[w * 0.55, 0.18, d + 0.3]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} metalness={0.05} />
      </mesh>
      <mesh position={[w * 0.22, h + 0.15, 0]} rotation={[0, 0, 0.18]} castShadow>
        <boxGeometry args={[w * 0.45, 0.15, d + 0.3]} />
        <meshStandardMaterial color={darkenColor(roofColor, 0.88)} roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Open garage opening (recessed dark box) */}
      <mesh position={[-w * 0.22, h * 0.42, d / 2 + 0.01]}>
        <boxGeometry args={[w * 0.38, h * 0.72, 0.18]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.35)} roughness={1.0} />
      </mesh>
      {/* Garage interior workbench */}
      <mesh position={[-w * 0.22, h * 0.18, d / 2 - 0.3]}>
        <boxGeometry args={[w * 0.32, 0.12, 0.5]} />
        <meshStandardMaterial color="#8B6914" roughness={0.95} />
      </mesh>
      {/* Workbench legs */}
      {([-w * 0.1, w * 0.1] as number[]).map((lx, i) => (
        <mesh key={i} position={[-w * 0.22 + lx, h * 0.06, d / 2 - 0.3]}>
          <boxGeometry args={[0.06, h * 0.18, 0.06]} />
          <meshStandardMaterial color="#6B4F10" roughness={0.95} />
        </mesh>
      ))}

      {/* Tool rack on wall (right side of garage) */}
      <mesh position={[-w * 0.06, h * 0.55, d / 2 - 0.05]}>
        <boxGeometry args={[0.06, h * 0.4, 0.06]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.5)} roughness={0.9} />
      </mesh>
      {/* Tools (little colored pegs) */}
      {([0.55, 0.45, 0.35] as number[]).map((ty, i) => (
        <mesh key={i} position={[-w * 0.04, h * ty, d / 2]}>
          <boxGeometry args={[0.22, 0.05, 0.05]} />
          <meshStandardMaterial color={i === 0 ? '#E63946' : i === 1 ? '#2196F3' : '#FFB300'} roughness={0.7} />
        </mesh>
      ))}

      {/* Regular door (right side) */}
      <mesh position={[w * 0.22, 0.85, d / 2 + 0.02]}>
        <boxGeometry args={[0.7, 1.7, 0.06]} />
        <meshStandardMaterial color={accent} roughness={0.75} metalness={0.05} />
      </mesh>
      <mesh position={[w * 0.22, 0.85, d / 2 + 0.04]} scale={[1.12, 1.05, 1]}>
        <boxGeometry args={[0.7, 1.7, 0.04]} />
        <meshStandardMaterial color={darkWall} roughness={0.85} />
      </mesh>

      {/* Window above door */}
      <mesh position={[w * 0.22, h * 0.62, d / 2 + 0.02]}>
        <boxGeometry args={[0.65, 0.65, 0.06]} />
        <meshStandardMaterial color="#C8E6FA" roughness={0.25} metalness={0.1} />
      </mesh>
      <mesh position={[w * 0.22, h * 0.62, d / 2 + 0.04]} scale={[1.14, 1.14, 1]}>
        <boxGeometry args={[0.65, 0.65, 0.04]} />
        <meshStandardMaterial color={darkWall} roughness={0.85} />
      </mesh>

      {/* Steps */}
      <mesh position={[w * 0.22, 0.07, d / 2 + 0.35]}>
        <boxGeometry args={[1.1, 0.14, 0.6]} />
        <meshStandardMaterial color={darkWall} roughness={0.9} />
      </mesh>
    </group>
  );
}

// ── PROJECTS: Gallery / museum ────────────────────────────────────────────────
function ProjectsBuilding({ w, h, d, config, onEnter, setHovered }: {
  w: number; h: number; d: number;
  config: BuildingConfig;
  onEnter?: (id: string) => void;
  setHovered: (v: boolean) => void;
}) {
  const wallColor = config.color;
  const roofColor = config.roofColor;
  const accent = config.accentColor;
  const glassColor = '#D0E8FF';
  const darkWall = darkenColor(wallColor, 0.7);

  return (
    <group>
      {/* Body outline */}
      <OutlineMesh args={[w, h, d]} position={[0, h / 2, 0]} scale={[1.025, 1.015, 1.025]} />
      {/* Body */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onEnter?.(config.id)}
      >
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* Angular flat roof with overhang */}
      <mesh position={[0, h + 0.12, 0]} castShadow>
        <boxGeometry args={[w + 0.7, 0.22, d + 0.5]} />
        <meshStandardMaterial color={roofColor} roughness={0.75} metalness={0.1} />
      </mesh>
      {/* Roof parapet */}
      {([- w / 2, w / 2] as number[]).map((rx, i) => (
        <mesh key={i} position={[rx, h + 0.4, 0]}>
          <boxGeometry args={[0.22, 0.42, d + 0.5]} />
          <meshStandardMaterial color={darkenColor(roofColor, 0.85)} roughness={0.8} metalness={0.1} />
        </mesh>
      ))}
      <mesh position={[0, h + 0.4, (d + 0.5) / 2]}>
        <boxGeometry args={[w + 0.7, 0.42, 0.22]} />
        <meshStandardMaterial color={darkenColor(roofColor, 0.85)} roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Wide entrance archway */}
      <mesh position={[0, 1.0, d / 2 + 0.02]}>
        <boxGeometry args={[1.8, 2.0, 0.08]} />
        <meshStandardMaterial color={glassColor} roughness={0.2} metalness={0.15} />
      </mesh>
      {/* Entrance frame */}
      <mesh position={[0, 1.0, d / 2 + 0.04]} scale={[1.08, 1.04, 1]}>
        <boxGeometry args={[1.8, 2.0, 0.06]} />
        <meshStandardMaterial color={accent} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Display windows (tall, gallery-style) */}
      {([-w / 3, w / 3] as number[]).map((wx, i) => (
        <group key={i} position={[wx, h * 0.52, d / 2 + 0.01]}>
          <mesh>
            <boxGeometry args={[0.9, h * 0.55, 0.07]} />
            <meshStandardMaterial color={glassColor} roughness={0.15} metalness={0.2} />
          </mesh>
          {/* Frame */}
          <mesh scale={[1.1, 1.04, 1]}>
            <boxGeometry args={[0.9, h * 0.55, 0.05]} />
            <meshStandardMaterial color={darkWall} roughness={0.8} />
          </mesh>
          {/* Artwork silhouette inside */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.55, h * 0.32, 0.02]} />
            <meshStandardMaterial color={i === 0 ? '#E8C4A0' : '#A0C4E8'} roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Steps – wide gallery entrance */}
      <mesh position={[0, 0.1, d / 2 + 0.5]}>
        <boxGeometry args={[2.6, 0.2, 0.9]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.78)} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.04, d / 2 + 0.2]}>
        <boxGeometry args={[3.0, 0.08, 0.35]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.72)} roughness={0.9} />
      </mesh>

      {/* Museum name plate */}
      <mesh position={[0, h - 0.35, d / 2 + 0.06]}>
        <boxGeometry args={[w * 0.6, 0.38, 0.1]} />
        <meshStandardMaterial color={accent} roughness={0.65} metalness={0.15} />
      </mesh>
    </group>
  );
}

// ── COFFEE: Cozy cafe ─────────────────────────────────────────────────────────
function CoffeeBuilding({ w, h, d, config, onEnter, setHovered }: {
  w: number; h: number; d: number;
  config: BuildingConfig;
  onEnter?: (id: string) => void;
  setHovered: (v: boolean) => void;
}) {
  const wallColor = config.color;
  const roofColor = config.roofColor;
  const accent = config.accentColor;
  const awningColor = darkenColor(accent, 0.85);
  const darkWall = darkenColor(wallColor, 0.72);

  return (
    <group>
      {/* Body outline */}
      <OutlineMesh args={[w, h, d]} position={[0, h / 2, 0]} scale={[1.03, 1.02, 1.03]} />
      {/* Body */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onEnter?.(config.id)}
      >
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} metalness={0.02} />
      </mesh>

      {/* Hip roof */}
      <mesh position={[0, h + 0.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[w * 0.72, 1.1, 4]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} metalness={0.03} />
      </mesh>

      {/* Chimney (coffee house) */}
      <mesh position={[w * 0.2, h + 0.9, d * 0.1]} castShadow>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial color={darkenColor(roofColor, 0.7)} roughness={0.9} />
      </mesh>
      {/* Smoke puff */}
      {([0, 0.28, 0.5] as number[]).map((sy, i) => (
        <mesh key={i} position={[w * 0.2 + (i - 1) * 0.08, h + 1.42 + sy * 0.3, d * 0.1]}>
          <sphereGeometry args={[0.1 + i * 0.04, 6, 6]} />
          <meshStandardMaterial color="#DDDDDD" roughness={0.9} transparent opacity={0.6 - i * 0.15} />
        </mesh>
      ))}

      {/* Awning over entrance */}
      <mesh position={[0, h * 0.56, d / 2 + 0.52]} rotation={[-0.3, 0, 0]} castShadow>
        <boxGeometry args={[w * 0.78, 0.12, 1.0]} />
        <meshStandardMaterial color={awningColor} roughness={0.8} metalness={0.05} />
      </mesh>
      {/* Awning valance strips */}
      {([-w * 0.28, -w * 0.1, w * 0.1, w * 0.28] as number[]).map((ax, i) => (
        <mesh key={i} position={[ax, h * 0.48, d / 2 + 0.98]}>
          <boxGeometry args={[0.08, 0.22, 0.06]} />
          <meshStandardMaterial color={i % 2 === 0 ? awningColor : darkenColor(wallColor, 0.8)} roughness={0.8} />
        </mesh>
      ))}

      {/* Door */}
      <mesh position={[0, 0.82, d / 2 + 0.02]}>
        <boxGeometry args={[0.8, 1.64, 0.06]} />
        <meshStandardMaterial color={accent} roughness={0.7} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.82, d / 2 + 0.04]} scale={[1.12, 1.05, 1]}>
        <boxGeometry args={[0.8, 1.64, 0.04]} />
        <meshStandardMaterial color={darkWall} roughness={0.85} />
      </mesh>

      {/* Round windows */}
      {([-w * 0.28, w * 0.28] as number[]).map((wx, i) => (
        <group key={i} position={[wx, h * 0.55, d / 2 + 0.01]}>
          <mesh>
            <cylinderGeometry args={[0.38, 0.38, 0.07, 12]} />
            <meshStandardMaterial color="#C8E6FA" roughness={0.2} metalness={0.1} />
          </mesh>
          {/* Porthole frame */}
          <mesh scale={[1.18, 1, 1.18]}>
            <cylinderGeometry args={[0.38, 0.38, 0.04, 12]} />
            <meshStandardMaterial color={darkWall} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Coffee cup sign on roof */}
      <group position={[0, h + 1.35, 0]}>
        {/* Cup body */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.18, 0.3, 8]} />
          <meshStandardMaterial color={lightenColor(wallColor, 1.2)} roughness={0.8} />
        </mesh>
        {/* Handle */}
        <mesh position={[0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.12, 0.035, 6, 10, Math.PI]} />
          <meshStandardMaterial color={lightenColor(wallColor, 1.2)} roughness={0.8} />
        </mesh>
        {/* Steam */}
        <mesh position={[0, 0.28, 0]}>
          <sphereGeometry args={[0.1, 6, 6]} />
          <meshStandardMaterial color="#EEEEEE" roughness={0.9} transparent opacity={0.5} />
        </mesh>
      </group>

      {/* Steps */}
      <mesh position={[0, 0.07, d / 2 + 0.38]}>
        <boxGeometry args={[1.2, 0.14, 0.65]} />
        <meshStandardMaterial color={darkWall} roughness={0.9} />
      </mesh>
    </group>
  );
}

// ── ARCADE: Retro gaming ──────────────────────────────────────────────────────
function ArcadeBuilding({ w, h, d, config, onEnter, setHovered }: {
  w: number; h: number; d: number;
  config: BuildingConfig;
  onEnter?: (id: string) => void;
  setHovered: (v: boolean) => void;
}) {
  const wallColor = config.color;
  const roofColor = config.roofColor;
  const accent = config.accentColor;
  const neon1 = '#00FFFF';
  const neon2 = '#FF00FF';
  const neon3 = '#FFFF00';

  return (
    <group>
      {/* Body outline */}
      <OutlineMesh args={[w, h, d]} position={[0, h / 2, 0]} scale={[1.03, 1.02, 1.03]} />
      {/* Body */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onEnter?.(config.id)}
      >
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={wallColor} roughness={0.75} metalness={0.05} />
      </mesh>

      {/* Marquee / signboard on top front */}
      <mesh position={[0, h + 0.45, d / 2 - 0.1]}>
        <boxGeometry args={[w + 0.3, 0.9, 0.25]} />
        <meshStandardMaterial color={roofColor} roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Marquee outline */}
      <mesh position={[0, h + 0.45, d / 2 - 0.08]} scale={[1.04, 1.1, 1]}>
        <boxGeometry args={[w + 0.3, 0.9, 0.22]} />
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>

      {/* Neon border strips on marquee */}
      {([neon1, neon2, neon3] as string[]).map((nc, i) => (
        <mesh key={i} position={[(i - 1) * (w / 3.5), h + 0.45, d / 2 + 0.04]}>
          <boxGeometry args={[w * 0.22, 0.12, 0.04]} />
          <meshStandardMaterial color={nc} emissive={nc} emissiveIntensity={0.9} roughness={0.4} />
        </mesh>
      ))}

      {/* Pixel-art style "sign" dots on marquee */}
      {([- w * 0.3, -w * 0.15, 0, w * 0.15, w * 0.3] as number[]).map((sx, i) => (
        <mesh key={i} position={[sx, h + 0.45, d / 2 + 0.06]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial
            color={[neon1, neon2, neon3, neon2, neon1][i]}
            emissive={[neon1, neon2, neon3, neon2, neon1][i]}
            emissiveIntensity={1.0}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Flat roof */}
      <mesh position={[0, h + 0.06, 0]}>
        <boxGeometry args={[w + 0.2, 0.12, d + 0.2]} />
        <meshStandardMaterial color={darkenColor(roofColor, 0.8)} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Neon strip frame around door */}
      <mesh position={[0, 0.9, d / 2 + 0.06]} scale={[1.28, 1.12, 1]}>
        <boxGeometry args={[0.9, 1.8, 0.04]} />
        <meshStandardMaterial color={neon2} emissive={neon2} emissiveIntensity={0.7} roughness={0.4} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.9, d / 2 + 0.03]}>
        <boxGeometry args={[0.9, 1.8, 0.06]} />
        <meshStandardMaterial color={darkenColor(accent, 0.8)} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Arcade cabinet silhouette windows */}
      {([-w / 3.2, w / 3.2] as number[]).map((wx, i) => (
        <group key={i} position={[wx, h * 0.55, d / 2 + 0.01]}>
          <mesh>
            <boxGeometry args={[0.65, 0.85, 0.07]} />
            <meshStandardMaterial color="#001133" roughness={0.3} metalness={0.2} />
          </mesh>
          {/* Screen glow */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.48, 0.62, 0.02]} />
            <meshStandardMaterial
              color={i === 0 ? neon1 : neon3}
              emissive={i === 0 ? neon1 : neon3}
              emissiveIntensity={0.5}
              roughness={0.4}
            />
          </mesh>
          {/* Frame */}
          <mesh scale={[1.12, 1.08, 1]}>
            <boxGeometry args={[0.65, 0.85, 0.05]} />
            <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
          </mesh>
        </group>
      ))}

      {/* Steps */}
      <mesh position={[0, 0.07, d / 2 + 0.38]}>
        <boxGeometry args={[1.4, 0.14, 0.65]} />
        <meshStandardMaterial color={darkenColor(wallColor, 0.75)} roughness={0.85} />
      </mesh>

      {/* Neon accent strip at base */}
      <mesh position={[0, 0.06, d / 2 + 0.01]}>
        <boxGeometry args={[w + 0.1, 0.08, 0.06]} />
        <meshStandardMaterial color={neon1} emissive={neon1} emissiveIntensity={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

// ── Root Building component ───────────────────────────────────────────────────
export function Building({ config, onEnter, playerPosition: _playerPosition }: BuildingProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(1);

  const [w, h, d] = config.size;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const target = hovered ? 1.03 : 1.0;
    scaleRef.current += (target - scaleRef.current) * Math.min(1, delta * 8);
    groupRef.current.scale.setScalar(scaleRef.current);
  });

  const buildingProps = { w, h, d, config, onEnter, setHovered };

  return (
    <group ref={groupRef} position={config.position}>
      {config.panelType === 'about' && <AboutBuilding {...buildingProps} />}
      {config.panelType === 'byteria' && <ByteriaBuilding {...buildingProps} />}
      {config.panelType === 'skills' && <SkillsBuilding {...buildingProps} />}
      {config.panelType === 'projects' && <ProjectsBuilding {...buildingProps} />}
      {config.panelType === 'coffee' && <CoffeeBuilding {...buildingProps} />}
      {config.panelType === 'arcade' && <ArcadeBuilding {...buildingProps} />}

      {/* Building name label */}
      <Text
        position={[0, h + 2.8, 0]}
        fontSize={0.65}
        color="#1a1a2e"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.055}
        outlineColor="#FFFFFF"
        fontWeight="bold"
      >
        {config.label}
      </Text>
    </group>
  );
}
