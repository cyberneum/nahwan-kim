'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CloudProps {
  position: [number, number, number];
  scale: number;
  speed: number;
}

function Cloud({ position, scale, speed }: CloudProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.x += speed * delta;
    if (groupRef.current.position.x > 40) {
      groupRef.current.position.x = -40;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Cloud shadow beneath */}
      <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.0, 16]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.06} />
      </mesh>

      {/* Core spheres - voluminous cluster */}
      <mesh>
        <sphereGeometry args={[1.6, 10, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1.0} metalness={0.0} transparent opacity={0.88} />
      </mesh>
      <mesh position={[1.8, 0.2, 0.2]}>
        <sphereGeometry args={[1.2, 10, 8]} />
        <meshStandardMaterial color="#F5F5F5" roughness={1.0} metalness={0.0} transparent opacity={0.85} />
      </mesh>
      <mesh position={[-1.7, 0.1, -0.1]}>
        <sphereGeometry args={[1.1, 10, 8]} />
        <meshStandardMaterial color="#FAFAFA" roughness={1.0} metalness={0.0} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0.3, 1.1, 0.1]}>
        <sphereGeometry args={[1.3, 10, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1.0} metalness={0.0} transparent opacity={0.82} />
      </mesh>
      <mesh position={[-0.8, 0.9, 0.3]}>
        <sphereGeometry args={[0.9, 10, 8]} />
        <meshStandardMaterial color="#F0F0F0" roughness={1.0} metalness={0.0} transparent opacity={0.80} />
      </mesh>
      <mesh position={[1.0, 0.8, -0.2]}>
        <sphereGeometry args={[1.0, 10, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1.0} metalness={0.0} transparent opacity={0.82} />
      </mesh>
      <mesh position={[-0.2, -0.4, 0.4]}>
        <sphereGeometry args={[1.4, 10, 8]} />
        <meshStandardMaterial color="#ECECEC" roughness={1.0} metalness={0.0} transparent opacity={0.78} />
      </mesh>
    </group>
  );
}

const CLOUDS: CloudProps[] = [
  { position: [-18, 19, -12], scale: 1.3, speed: 0.45 },
  { position: [8,  22, -18], scale: 0.85, speed: 0.28 },
  { position: [22, 18,  -6], scale: 1.05, speed: 0.38 },
  { position: [-28, 20,  6], scale: 0.95, speed: 0.55 },
  { position: [12,  23, 12], scale: 0.75, speed: 0.32 },
  { position: [-8,  17, 18], scale: 1.15, speed: 0.42 },
  { position: [30,  21, -2], scale: 0.88, speed: 0.50 },
  { position: [-2,  25, -8], scale: 0.70, speed: 0.25 },
];

const skyVertexShader = `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragmentShader = `
  varying vec3 vWorldPosition;
  uniform vec3 topColor;
  uniform vec3 midColor;
  uniform vec3 horizonColor;
  uniform float radius;
  void main() {
    float h = normalize(vWorldPosition).y;
    vec3 color;
    if (h > 0.25) {
      float t = (h - 0.25) / 0.75;
      color = mix(midColor, topColor, clamp(t, 0.0, 1.0));
    } else {
      float t = (h + 0.1) / 0.35;
      color = mix(horizonColor, midColor, clamp(t, 0.0, 1.0));
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function Sky() {
  const skyUniforms = useMemo(() => ({
    topColor:     { value: new THREE.Color('#1a237e') },
    midColor:     { value: new THREE.Color('#64B5F6') },
    horizonColor: { value: new THREE.Color('#FFE0B2') },
    radius:       { value: 50.0 },
  }), []);

  return (
    <group>
      {/* Gradient sky dome via ShaderMaterial */}
      <mesh>
        <sphereGeometry args={[50, 32, 32]} />
        <shaderMaterial
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
          uniforms={skyUniforms}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Soft horizon haze band */}
      <mesh position={[0, -6, 0]}>
        <cylinderGeometry args={[49.5, 49.5, 10, 32, 1, true]} />
        <meshBasicMaterial color="#FFE0B2" side={THREE.BackSide} transparent opacity={0.18} />
      </mesh>

      {/* Sun - main disk */}
      <mesh position={[22, 26, -30]}>
        <sphereGeometry args={[2.4, 16, 16]} />
        <meshBasicMaterial color="#FFD54F" />
      </mesh>
      {/* Sun - inner glow */}
      <mesh position={[22, 26, -30]}>
        <sphereGeometry args={[3.2, 16, 16]} />
        <meshBasicMaterial color="#FFCC02" transparent opacity={0.30} />
      </mesh>
      {/* Sun - outer glow */}
      <mesh position={[22, 26, -30]}>
        <sphereGeometry args={[4.4, 16, 16]} />
        <meshBasicMaterial color="#FFE082" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

/**
 * Fog configuration values to apply in the parent Canvas/Scene.
 * Usage: <fog attach="fog" args={[FOG_CONFIG.color, FOG_CONFIG.near, FOG_CONFIG.far]} />
 */
export const FOG_CONFIG = {
  color: '#C9E8FF',
  near: 30,
  far: 80,
} as const;
