'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const GRASS_PATCHES = [
  [-18, 8], [-22, -5], [-14, -18], [-8, 16], [20, 12],
  [16, -8], [24, -15], [-20, 15], [10, -20], [-12, 6],
  [22, 3], [-6, -22], [18, 20], [-24, -12], [8, 22],
];

const STEPPING_STONES_NORTH = Array.from({ length: 6 }, (_, i) => ({
  x: -2.5 + Math.sin(i * 1.1) * 0.4,
  z: -4 - i * 1.2,
}));

const STEPPING_STONES_SOUTH = Array.from({ length: 5 }, (_, i) => ({
  x: 2.5 + Math.sin(i * 0.9) * 0.4,
  z: 4 + i * 1.3,
}));

const STEPPING_STONES_EAST = Array.from({ length: 5 }, (_, i) => ({
  x: 4 + i * 1.3,
  z: 2.5 + Math.sin(i * 1.0) * 0.4,
}));

const STEPPING_STONES_WEST = Array.from({ length: 5 }, (_, i) => ({
  x: -4 - i * 1.3,
  z: -2.5 + Math.sin(i * 0.8) * 0.4,
}));

export function Ground() {
  const groundMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#8BC34A'),
    roughness: 0.9,
    metalness: 0.0,
  }), []);

  const parkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9CCC65'),
    roughness: 0.85,
    metalness: 0.0,
  }), []);

  const pathMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C8BFA8'),
    roughness: 0.95,
    metalness: 0.0,
  }), []);

  const stoneMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#B0A898'),
    roughness: 1.0,
    metalness: 0.0,
  }), []);

  const patchMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7CB342'),
    roughness: 0.92,
    metalness: 0.0,
  }), []);

  const patchMat2 = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#AED581'),
    roughness: 0.9,
    metalness: 0.0,
  }), []);

  const waterMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4FC3F7'),
    roughness: 0.2,
    metalness: 0.3,
    transparent: true,
    opacity: 0.85,
  }), []);

  return (
    <group>
      {/* Main ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow material={groundMat}>
        <planeGeometry args={[60, 60]} />
      </mesh>

      {/* Park area - slightly brighter green */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -12]} receiveShadow material={parkMat}>
        <planeGeometry args={[14, 10]} />
      </mesh>

      {/* Main cobblestone path - vertical (Z-axis) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow material={pathMat}>
        <planeGeometry args={[2.8, 28]} />
      </mesh>

      {/* Main cobblestone path - horizontal (X-axis) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow material={pathMat}>
        <planeGeometry args={[28, 2.8]} />
      </mesh>

      {/* Entrance path south */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 15]} receiveShadow material={pathMat}>
        <planeGeometry args={[2.8, 6]} />
      </mesh>

      {/* Central plaza circle - slightly different tone */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]} receiveShadow>
        <circleGeometry args={[3.2, 24]} />
        <meshStandardMaterial color="#B8AD9A" roughness={0.85} metalness={0.0} />
      </mesh>

      {/* Pond / water feature near north park area */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0.015, -16]} receiveShadow material={waterMat}>
        <circleGeometry args={[2.2, 32]} />
      </mesh>
      {/* Pond rim - slightly raised stone ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0.013, -16]}>
        <ringGeometry args={[2.2, 2.6, 32]} />
        <meshStandardMaterial color="#9E9E9E" roughness={0.95} metalness={0.0} />
      </mesh>

      {/* Scattered grass patches for texture */}
      {GRASS_PATCHES.map(([x, z], i) => (
        <mesh
          key={`patch-${i}`}
          rotation={[-Math.PI / 2, Math.random() * Math.PI, 0]}
          position={[x, 0.001, z]}
          receiveShadow
          material={i % 2 === 0 ? patchMat : patchMat2}
        >
          <planeGeometry args={[1.0 + (i % 3) * 0.4, 0.8 + (i % 2) * 0.5]} />
        </mesh>
      ))}

      {/* Stepping stones - branching north toward park */}
      {STEPPING_STONES_NORTH.map((stone, i) => (
        <mesh
          key={`stone-n-${i}`}
          rotation={[-Math.PI / 2, i * 0.3, 0]}
          position={[stone.x, 0.022, stone.z]}
          receiveShadow
          material={stoneMat}
        >
          <circleGeometry args={[0.28 + (i % 3) * 0.06, 8]} />
        </mesh>
      ))}

      {/* Stepping stones - branching south toward entrance */}
      {STEPPING_STONES_SOUTH.map((stone, i) => (
        <mesh
          key={`stone-s-${i}`}
          rotation={[-Math.PI / 2, i * 0.4, 0]}
          position={[stone.x, 0.022, stone.z]}
          receiveShadow
          material={stoneMat}
        >
          <circleGeometry args={[0.26 + (i % 2) * 0.07, 8]} />
        </mesh>
      ))}

      {/* Stepping stones - branching east */}
      {STEPPING_STONES_EAST.map((stone, i) => (
        <mesh
          key={`stone-e-${i}`}
          rotation={[-Math.PI / 2, i * 0.5, 0]}
          position={[stone.x, 0.022, stone.z]}
          receiveShadow
          material={stoneMat}
        >
          <circleGeometry args={[0.27 + (i % 3) * 0.05, 8]} />
        </mesh>
      ))}

      {/* Stepping stones - branching west */}
      {STEPPING_STONES_WEST.map((stone, i) => (
        <mesh
          key={`stone-w-${i}`}
          rotation={[-Math.PI / 2, i * 0.35, 0]}
          position={[stone.x, 0.022, stone.z]}
          receiveShadow
          material={stoneMat}
        >
          <circleGeometry args={[0.25 + (i % 2) * 0.08, 8]} />
        </mesh>
      ))}
    </group>
  );
}
