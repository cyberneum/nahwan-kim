"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

interface InteractionZoneProps {
  position: [number, number, number];
  visible: boolean;
  radius?: number;
}

export default function InteractionZone({
  position,
  visible,
  radius = 1.2,
}: InteractionZoneProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current && visible) {
      const t = clock.getElapsedTime();
      meshRef.current.rotation.y = t * 0.8;
      meshRef.current.position.y = position[1] + 2.5 + Math.sin(t * 2) * 0.15;
    }
  });

  if (!visible) return null;

  return (
    <mesh ref={meshRef} position={[position[0], position[1] + 2.5, position[2]]}>
      {/* Floating diamond indicator */}
      <octahedronGeometry args={[radius * 0.3, 0]} />
      <meshToonMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.3} />
    </mesh>
  );
}
