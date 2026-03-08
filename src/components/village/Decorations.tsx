'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DECORATIONS, VILLAGE_COLORS } from '@/lib/village-config';

// Shared materials
const DARK_OUTLINE = VILLAGE_COLORS.darkOutline;
const ROUGHNESS = 0.8;
const METALNESS = 0.05;

function LowPolyTree({ position, scale = 1, color = VILLAGE_COLORS.treeGreen }: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  // Vary tree shape based on color hash for natural variety
  const isPine = color === VILLAGE_COLORS.treeDark;

  if (isPine) {
    // Conical / pine tree
    return (
      <group position={position} scale={scale}>
        {/* Trunk outline */}
        <mesh position={[0, 0.7, 0]} scale={[1.2, 1.05, 1.2]}>
          <cylinderGeometry args={[0.13, 0.18, 1.4, 7]} />
          <meshBasicMaterial color={DARK_OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Trunk */}
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.11, 0.16, 1.4, 7]} />
          <meshStandardMaterial color={VILLAGE_COLORS.treeTrunk} roughness={ROUGHNESS} metalness={METALNESS} />
        </mesh>
        {/* Lower cone outline */}
        <mesh position={[0, 2.2, 0]} scale={1.08}>
          <coneGeometry args={[1.2, 2.0, 7]} />
          <meshBasicMaterial color={DARK_OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Lower cone */}
        <mesh position={[0, 2.2, 0]}>
          <coneGeometry args={[1.1, 2.0, 7]} />
          <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} />
        </mesh>
        {/* Upper cone outline */}
        <mesh position={[0, 3.2, 0]} scale={1.08}>
          <coneGeometry args={[0.8, 1.5, 6]} />
          <meshBasicMaterial color={DARK_OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Upper cone */}
        <mesh position={[0, 3.2, 0]}>
          <coneGeometry args={[0.75, 1.5, 6]} />
          <meshStandardMaterial color={VILLAGE_COLORS.treeGreen} roughness={ROUGHNESS} metalness={METALNESS} />
        </mesh>
      </group>
    );
  }

  // Round low-poly tree with icosahedron leaves
  return (
    <group position={position} scale={scale}>
      {/* Trunk outline */}
      <mesh position={[0, 1.0, 0]} scale={[1.2, 1.05, 1.2]}>
        <cylinderGeometry args={[0.18, 0.22, 2, 8]} />
        <meshBasicMaterial color={DARK_OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* Trunk */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 2, 8]} />
        <meshStandardMaterial color={VILLAGE_COLORS.treeTrunk} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Leaves outline */}
      <mesh position={[0, 2.8, 0]} scale={1.08}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color={DARK_OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* Leaves */}
      <mesh position={[0, 2.8, 0]}>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} flatShading />
      </mesh>
    </group>
  );
}

function LampPost({ position, rotation = 0 }: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Post */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.07, 0.09, 4, 8]} />
        <meshStandardMaterial color="#8A8A7A" roughness={0.6} metalness={0.2} />
      </mesh>
      {/* Arm */}
      <mesh position={[0.4, 3.8, 0]} rotation={[0, 0, -Math.PI / 8]}>
        <cylinderGeometry args={[0.04, 0.04, 0.9, 6]} />
        <meshStandardMaterial color="#8A8A7A" roughness={0.6} metalness={0.2} />
      </mesh>
      {/* Lamp shade */}
      <mesh position={[0.7, 4.1, 0]}>
        <coneGeometry args={[0.28, 0.45, 8]} />
        <meshStandardMaterial color="#C8B89A" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Light bulb */}
      <mesh position={[0.7, 3.88, 0]}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshBasicMaterial color="#FFFDE7" />
      </mesh>
      {/* Base */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.2, 8]} />
        <meshStandardMaterial color="#707068" roughness={0.7} metalness={0.15} />
      </mesh>
    </group>
  );
}

function Fence({ position, rotation = 0 }: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Horizontal rails */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[2, 0.07, 0.07]} />
        <meshStandardMaterial color="#C4A882" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[2, 0.07, 0.07]} />
        <meshStandardMaterial color="#C4A882" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Vertical posts */}
      {[-0.8, -0.26, 0.26, 0.8].map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.07, 1.1, 0.07]} />
          <meshStandardMaterial color="#A1887F" roughness={ROUGHNESS} metalness={METALNESS} />
        </mesh>
      ))}
    </group>
  );
}

function Flower({ position, color = VILLAGE_COLORS.flowerPink }: {
  position: [number, number, number];
  color?: string;
}) {
  return (
    <group position={position}>
      {/* Stem */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.5, 6]} />
        <meshStandardMaterial color="#5D8A50" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Flower head */}
      <mesh position={[0, 0.55, 0]}>
        <dodecahedronGeometry args={[0.18]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={METALNESS} flatShading />
      </mesh>
      {/* Center */}
      <mesh position={[0, 0.62, 0]}>
        <sphereGeometry args={[0.07, 6, 6]} />
        <meshStandardMaterial color="#F9A825" roughness={0.6} metalness={0.05} />
      </mesh>
    </group>
  );
}

function Bush({ position, scale = 1, color = VILLAGE_COLORS.treeGreen }: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  const darkColor = color === VILLAGE_COLORS.treeLight ? VILLAGE_COLORS.treeGreen : VILLAGE_COLORS.treeDark;
  return (
    <group position={position} scale={scale}>
      {/* Main sphere */}
      <mesh position={[0, 0.45, 0]} scale={[1.0, 0.7, 1.0]}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} flatShading />
      </mesh>
      {/* Left sphere */}
      <mesh position={[-0.5, 0.38, 0.1]} scale={[0.85, 0.65, 0.85]}>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial color={darkColor} roughness={ROUGHNESS} metalness={METALNESS} flatShading />
      </mesh>
      {/* Right sphere */}
      <mesh position={[0.5, 0.38, -0.05]} scale={[0.8, 0.62, 0.8]}>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} flatShading />
      </mesh>
    </group>
  );
}

function Bench({ position, rotation = 0 }: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Seat plank */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.4, 0.08, 0.4]} />
        <meshStandardMaterial color="#A1887F" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Back support */}
      <mesh position={[0, 0.82, -0.16]}>
        <boxGeometry args={[1.4, 0.5, 0.07]} />
        <meshStandardMaterial color="#8D6E63" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Legs */}
      {[-0.55, 0.55].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 0.25, 0.14]}>
            <boxGeometry args={[0.07, 0.5, 0.07]} />
            <meshStandardMaterial color="#795548" roughness={ROUGHNESS} metalness={METALNESS} />
          </mesh>
          <mesh position={[x, 0.25, -0.14]}>
            <boxGeometry args={[0.07, 0.5, 0.07]} />
            <meshStandardMaterial color="#795548" roughness={ROUGHNESS} metalness={METALNESS} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Rock({ position, scale = 1 }: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.28, 0]} rotation={[0.2, 0.4, 0.15]}>
        <dodecahedronGeometry args={[0.42]} />
        <meshStandardMaterial color={VILLAGE_COLORS.stone} roughness={0.9} metalness={0.02} flatShading />
      </mesh>
      <mesh position={[0.2, 0.18, 0.1]} rotation={[0.5, 0.1, 0.3]}>
        <dodecahedronGeometry args={[0.25]} />
        <meshStandardMaterial color={VILLAGE_COLORS.warmGray} roughness={0.9} metalness={0.02} flatShading />
      </mesh>
    </group>
  );
}

function Sign({ position, rotation = 0 }: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Post */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 1.4, 6]} />
        <meshStandardMaterial color={VILLAGE_COLORS.treeTrunk} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Sign board */}
      <mesh position={[0.35, 1.25, 0]}>
        <boxGeometry args={[0.7, 0.35, 0.06]} />
        <meshStandardMaterial color="#D4C5A9" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Arrow pointer */}
      <mesh position={[0.72, 1.25, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.25, 0.08, 0.06]} />
        <meshStandardMaterial color="#C4A882" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
    </group>
  );
}

function Barrel({ position, color = '#8B6F47' }: {
  position: [number, number, number];
  color?: string;
}) {
  return (
    <group position={position}>
      {/* Main body */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.28, 0.25, 0.9, 10]} />
        <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Top */}
      <mesh position={[0, 0.91, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 10]} />
        <meshStandardMaterial color={VILLAGE_COLORS.treeTrunk} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Metal bands */}
      {[0.3, 0.6].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[0.27, 0.025, 6, 12]} />
          <meshStandardMaterial color="#5A5A5A" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Crate({ position, color = '#C4A882' }: {
  position: [number, number, number];
  color?: string;
}) {
  return (
    <group position={position}>
      {/* Main box */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Cross planks on front face */}
      <mesh position={[0, 0.3, 0.31]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.75, 0.06, 0.02]} />
        <meshStandardMaterial color={VILLAGE_COLORS.treeTrunk} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      <mesh position={[0, 0.3, 0.31]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.75, 0.06, 0.02]} />
        <meshStandardMaterial color={VILLAGE_COLORS.treeTrunk} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
    </group>
  );
}

function Mushroom({ position, scale = 1, color = '#C0392B' }: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  const isRed = color === '#C0392B';
  return (
    <group position={position} scale={scale}>
      {/* Stem */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.44, 7]} />
        <meshStandardMaterial color="#F5F5F5" roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* Cap */}
      <mesh position={[0, 0.5, 0]} scale={[1, 0.7, 1]}>
        <sphereGeometry args={[0.35, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} roughness={ROUGHNESS} metalness={METALNESS} />
      </mesh>
      {/* White dots on red mushroom */}
      {isRed && [
        [0.15, 0.55, 0.25],
        [-0.12, 0.6, 0.2],
        [0.05, 0.52, -0.28],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.055, 6, 6]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.8} metalness={0.0} />
        </mesh>
      ))}
    </group>
  );
}

function Butterfly({ position, color = VILLAGE_COLORS.flowerPurple }: {
  position: [number, number, number];
  color?: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    // Gentle hover
    ref.current.position.y = position[1] + 0.8 + Math.sin(t * 2.5) * 0.08;
    // Wing flutter via children rotation
    const leftWing = ref.current.children[0];
    const rightWing = ref.current.children[1];
    if (leftWing) leftWing.rotation.y = Math.sin(t * 8) * 0.6;
    if (rightWing) rightWing.rotation.y = -Math.sin(t * 8) * 0.6;
  });

  return (
    <group ref={ref} position={[position[0], position[1] + 0.8, position[2]]}>
      {/* Left wing */}
      <mesh position={[-0.12, 0, 0]}>
        <coneGeometry args={[0.18, 0.28, 3]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      {/* Right wing */}
      <mesh position={[0.12, 0, 0]} rotation={[0, Math.PI, 0]}>
        <coneGeometry args={[0.18, 0.28, 3]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.05} transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.22, 5]} />
        <meshStandardMaterial color={DARK_OUTLINE} roughness={0.7} metalness={0.05} />
      </mesh>
    </group>
  );
}

export function Decorations() {
  return (
    <group>
      {DECORATIONS.map((dec, i) => {
        switch (dec.type) {
          case 'tree':
            return (
              <LowPolyTree
                key={i}
                position={dec.position}
                scale={dec.scale}
                color={dec.color}
              />
            );
          case 'lamp':
            return (
              <LampPost
                key={i}
                position={dec.position}
                rotation={dec.rotation}
              />
            );
          case 'fence':
            return (
              <Fence
                key={i}
                position={dec.position}
                rotation={dec.rotation}
              />
            );
          case 'flower':
            return (
              <Flower
                key={i}
                position={dec.position}
                color={dec.color}
              />
            );
          case 'bush':
            return (
              <Bush
                key={i}
                position={dec.position}
                scale={dec.scale}
                color={dec.color}
              />
            );
          case 'bench':
            return (
              <Bench
                key={i}
                position={dec.position}
                rotation={dec.rotation}
              />
            );
          case 'rock':
            return (
              <Rock
                key={i}
                position={dec.position}
                scale={dec.scale}
              />
            );
          case 'sign':
            return (
              <Sign
                key={i}
                position={dec.position}
                rotation={dec.rotation}
              />
            );
          case 'barrel':
            return (
              <Barrel
                key={i}
                position={dec.position}
                color={dec.color}
              />
            );
          case 'crate':
            return (
              <Crate
                key={i}
                position={dec.position}
                color={dec.color}
              />
            );
          case 'mushroom':
            return (
              <Mushroom
                key={i}
                position={dec.position}
                scale={dec.scale}
                color={dec.color}
              />
            );
          case 'butterfly':
            return (
              <Butterfly
                key={i}
                position={dec.position}
                color={dec.color}
              />
            );
          default:
            return null;
        }
      })}
    </group>
  );
}
