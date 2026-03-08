'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePlayerMovement } from '@/hooks/usePlayerMovement';
import { PLAYER_START } from '@/lib/village-config';

function createToonGradient(colors: string[]): THREE.DataTexture {
  const data = new Uint8Array(colors.length * 4);
  colors.forEach((color, i) => {
    const c = new THREE.Color(color);
    data[i * 4 + 0] = Math.round(c.r * 255);
    data[i * 4 + 1] = Math.round(c.g * 255);
    data[i * 4 + 2] = Math.round(c.b * 255);
    data[i * 4 + 3] = 255;
  });
  const texture = new THREE.DataTexture(data, colors.length, 1);
  texture.needsUpdate = true;
  return texture;
}

interface PlayerProps {
  positionRef: React.MutableRefObject<THREE.Vector3>;
  onNearBuilding?: (buildingId: string | null) => void;
  joystickRef?: React.MutableRefObject<{ x: number; z: number }>;
}

export function Player({ positionRef, onNearBuilding, joystickRef }: PlayerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  const walkCycleRef = useRef(0);
  const walkAmplitudeRef = useRef(0); // lerps to 1 when moving, 0 when still
  const isMovingRef = useRef(false);
  const facingRef = useRef(0);
  const idleTimeRef = useRef(0);
  const nextBlinkRef = useRef(3 + Math.random() * 2);
  const blinkTimerRef = useRef(0);
  const isBlinkingRef = useRef(false);
  const blinkProgressRef = useRef(0);

  const skinGrad = useMemo(() => createToonGradient(['#C8854A', '#F0A868', '#FFD0A0']), []);
  const shirtGrad = useMemo(() => createToonGradient(['#1565C0', '#1E88E5', '#64B5F6']), []);
  const pantsGrad = useMemo(() => createToonGradient(['#4A148C', '#7B1FA2', '#AB47BC']), []);
  const hairGrad = useMemo(() => createToonGradient(['#1A1A1A', '#2C2C2C', '#404040']), []);
  const shoeGrad = useMemo(() => createToonGradient(['#1A1A1A', '#2A2A2A', '#3A3A3A']), []);
  const backpackGrad = useMemo(() => createToonGradient(['#B71C1C', '#D32F2F', '#EF5350']), []);
  const collarGrad = useMemo(() => createToonGradient(['#0D47A1', '#1565C0', '#1976D2']), []);

  const { update, setJoystick } = usePlayerMovement(positionRef, {
    speed: 6,
    onNearBuilding,
  });

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    // Sync joystick from external ref
    if (joystickRef?.current) {
      setJoystick(joystickRef.current.x, joystickRef.current.z);
    }

    const prevX = positionRef.current.x;
    const prevZ = positionRef.current.z;

    update(delta);

    const dx = positionRef.current.x - prevX;
    const dz = positionRef.current.z - prevZ;
    const moving = Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001;
    isMovingRef.current = moving;

    // Update facing direction
    if (moving) {
      facingRef.current = Math.atan2(dx, dz);
    }

    // Sync mesh position
    groupRef.current.position.copy(positionRef.current);
    groupRef.current.rotation.y = facingRef.current;

    // Smoothly lerp walk amplitude
    const targetAmplitude = moving ? 1 : 0;
    walkAmplitudeRef.current += (targetAmplitude - walkAmplitudeRef.current) * Math.min(1, delta * 8);
    const amp = walkAmplitudeRef.current;

    // Advance walk cycle when moving
    if (moving) {
      walkCycleRef.current += delta * 8;
    } else {
      idleTimeRef.current += delta;
    }
    const walk = walkCycleRef.current;

    // ---- Walking animation ----
    const legSwing = Math.sin(walk) * 0.4 * amp;
    const armSwing = Math.sin(walk) * 0.3 * amp;
    const lateralTilt = Math.sin(walk) * 0.03 * amp;
    // Two bounces per cycle: use abs(sin) for bob
    const bob = Math.abs(Math.sin(walk)) * 0.06 * amp;

    if (leftLegRef.current) leftLegRef.current.rotation.x = legSwing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -legSwing;
    if (leftArmRef.current) leftArmRef.current.rotation.x = -armSwing;
    if (rightArmRef.current) rightArmRef.current.rotation.x = armSwing;

    // Body tilt and bob
    if (bodyRef.current) {
      bodyRef.current.rotation.z = -lateralTilt;
      bodyRef.current.position.y = bob;
    }

    // ---- Idle animation ----
    if (!moving) {
      const idle = idleTimeRef.current;
      // Gentle breathing
      if (bodyRef.current) {
        bodyRef.current.scale.y = 1 + Math.sin(idle * 1.5) * 0.01;
        // Subtle sway
        bodyRef.current.rotation.z = Math.sin(idle * 0.8) * 0.015;
        bodyRef.current.position.y = 0;
      }
      // Head subtle nod
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(idle * 0.8) * 0.01;
      }
    } else {
      if (bodyRef.current) bodyRef.current.scale.y = 1;
      if (headRef.current) headRef.current.rotation.z = 0;
    }

    // ---- Blink animation ----
    blinkTimerRef.current += delta;
    if (!isBlinkingRef.current && blinkTimerRef.current >= nextBlinkRef.current) {
      isBlinkingRef.current = true;
      blinkProgressRef.current = 0;
      blinkTimerRef.current = 0;
      nextBlinkRef.current = 3 + Math.random() * 2;
    }
    if (isBlinkingRef.current) {
      blinkProgressRef.current += delta * 12; // fast blink
      // Close then open over progress 0->PI
      const blinkScale = Math.max(0.05, Math.abs(Math.cos(blinkProgressRef.current * Math.PI)));
      if (leftEyeRef.current) leftEyeRef.current.scale.y = blinkScale;
      if (rightEyeRef.current) rightEyeRef.current.scale.y = blinkScale;
      if (blinkProgressRef.current >= 1) {
        isBlinkingRef.current = false;
        if (leftEyeRef.current) leftEyeRef.current.scale.y = 1;
        if (rightEyeRef.current) rightEyeRef.current.scale.y = 1;
      }
    }

    // Apply bob to whole group vertical position
    groupRef.current.position.y = positionRef.current.y + bob;
  });

  return (
    <group ref={groupRef} position={PLAYER_START}>
      {/* Shadow blob */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -positionRef.current.y + 0.01, 0]}>
        <circleGeometry args={[0.3, 12]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.2} />
      </mesh>

      {/* ===== CHIBI CHARACTER ===== */}
      {/* Everything goes in body group for breathing/bob */}
      <group ref={bodyRef}>

        {/* ---- LEGS ---- */}

        {/* Left leg group - pivot at hip joint */}
        <group ref={leftLegRef} position={[-0.12, 0.52, 0]}>
          {/* Upper leg */}
          <mesh position={[0, -0.13, 0]}>
            <boxGeometry args={[0.18, 0.26, 0.18]} />
            <meshToonMaterial color="#7B1FA2" gradientMap={pantsGrad} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.33, 0]}>
            <boxGeometry args={[0.16, 0.22, 0.16]} />
            <meshToonMaterial color="#7B1FA2" gradientMap={pantsGrad} />
          </mesh>
          {/* Shoe */}
          <mesh position={[0, -0.48, 0.04]}>
            <boxGeometry args={[0.2, 0.12, 0.28]} />
            <meshToonMaterial color="#2A2A2A" gradientMap={shoeGrad} />
          </mesh>
          {/* Shoe sole highlight */}
          <mesh position={[0, -0.542, 0.04]}>
            <boxGeometry args={[0.21, 0.02, 0.29]} />
            <meshBasicMaterial color="#555555" />
          </mesh>
          {/* Outline - leg */}
          <mesh position={[0, -0.13, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.18, 0.26, 0.18]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, -0.33, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.16, 0.22, 0.16]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* Right leg group - pivot at hip joint */}
        <group ref={rightLegRef} position={[0.12, 0.52, 0]}>
          {/* Upper leg */}
          <mesh position={[0, -0.13, 0]}>
            <boxGeometry args={[0.18, 0.26, 0.18]} />
            <meshToonMaterial color="#7B1FA2" gradientMap={pantsGrad} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.33, 0]}>
            <boxGeometry args={[0.16, 0.22, 0.16]} />
            <meshToonMaterial color="#7B1FA2" gradientMap={pantsGrad} />
          </mesh>
          {/* Shoe */}
          <mesh position={[0, -0.48, 0.04]}>
            <boxGeometry args={[0.2, 0.12, 0.28]} />
            <meshToonMaterial color="#2A2A2A" gradientMap={shoeGrad} />
          </mesh>
          {/* Shoe sole highlight */}
          <mesh position={[0, -0.542, 0.04]}>
            <boxGeometry args={[0.21, 0.02, 0.29]} />
            <meshBasicMaterial color="#555555" />
          </mesh>
          {/* Outline - leg */}
          <mesh position={[0, -0.13, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.18, 0.26, 0.18]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, -0.33, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.16, 0.22, 0.16]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* ---- TORSO ---- */}
        {/* Main shirt body - slightly wider at top */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.54, 0.52, 0.38]} />
          <meshToonMaterial color="#1E88E5" gradientMap={shirtGrad} />
        </mesh>
        {/* Waist taper */}
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[0.48, 0.12, 0.35]} />
          <meshToonMaterial color="#1E88E5" gradientMap={shirtGrad} />
        </mesh>
        {/* Collar detail */}
        <mesh position={[0, 1.04, 0.17]}>
          <boxGeometry args={[0.28, 0.08, 0.06]} />
          <meshToonMaterial color="#1565C0" gradientMap={collarGrad} />
        </mesh>
        {/* Collar left */}
        <mesh position={[-0.1, 1.0, 0.17]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.08, 0.16, 0.06]} />
          <meshToonMaterial color="#1565C0" gradientMap={collarGrad} />
        </mesh>
        {/* Collar right */}
        <mesh position={[0.1, 1.0, 0.17]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.08, 0.16, 0.06]} />
          <meshToonMaterial color="#1565C0" gradientMap={collarGrad} />
        </mesh>
        {/* Pocket detail */}
        <mesh position={[0.18, 0.82, 0.2]}>
          <boxGeometry args={[0.1, 0.09, 0.02]} />
          <meshToonMaterial color="#1565C0" gradientMap={collarGrad} />
        </mesh>
        {/* Torso outline */}
        <mesh position={[0, 0.8, 0]} scale={[1.08, 1.06, 1.08]}>
          <boxGeometry args={[0.54, 0.52, 0.38]} />
          <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
        </mesh>

        {/* ---- BACKPACK ---- */}
        {/* Main pack */}
        <mesh position={[0, 0.82, -0.26]}>
          <boxGeometry args={[0.3, 0.38, 0.14]} />
          <meshToonMaterial color="#D32F2F" gradientMap={backpackGrad} />
        </mesh>
        {/* Pack top flap */}
        <mesh position={[0, 1.02, -0.25]}>
          <boxGeometry args={[0.3, 0.08, 0.12]} />
          <meshToonMaterial color="#B71C1C" gradientMap={backpackGrad} />
        </mesh>
        {/* Pack front pocket */}
        <mesh position={[0, 0.78, -0.34]}>
          <boxGeometry args={[0.22, 0.22, 0.06]} />
          <meshToonMaterial color="#B71C1C" gradientMap={backpackGrad} />
        </mesh>
        {/* Pack outline */}
        <mesh position={[0, 0.82, -0.26]} scale={[1.08, 1.06, 1.1]}>
          <boxGeometry args={[0.3, 0.38, 0.14]} />
          <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
        </mesh>

        {/* ---- ARMS ---- */}

        {/* Left arm group - pivot at shoulder */}
        <group ref={leftArmRef} position={[-0.31, 1.0, 0]}>
          {/* Upper arm (shirt sleeve) */}
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.18, 0.24, 0.18]} />
            <meshToonMaterial color="#1E88E5" gradientMap={shirtGrad} />
          </mesh>
          {/* Forearm (skin) */}
          <mesh position={[0, -0.32, 0]}>
            <boxGeometry args={[0.16, 0.2, 0.16]} />
            <meshToonMaterial color="#F0A868" gradientMap={skinGrad} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.46, 0]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshToonMaterial color="#F0A868" gradientMap={skinGrad} />
          </mesh>
          {/* Outline - arm */}
          <mesh position={[0, -0.12, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.18, 0.24, 0.18]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, -0.32, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.16, 0.2, 0.16]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* Right arm group - pivot at shoulder */}
        <group ref={rightArmRef} position={[0.31, 1.0, 0]}>
          {/* Upper arm (shirt sleeve) */}
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.18, 0.24, 0.18]} />
            <meshToonMaterial color="#1E88E5" gradientMap={shirtGrad} />
          </mesh>
          {/* Forearm (skin) */}
          <mesh position={[0, -0.32, 0]}>
            <boxGeometry args={[0.16, 0.2, 0.16]} />
            <meshToonMaterial color="#F0A868" gradientMap={skinGrad} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.46, 0]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshToonMaterial color="#F0A868" gradientMap={skinGrad} />
          </mesh>
          {/* Outline - arm */}
          <mesh position={[0, -0.12, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.18, 0.24, 0.18]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, -0.32, 0]} scale={[1.1, 1.06, 1.1]}>
            <boxGeometry args={[0.16, 0.2, 0.16]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* ---- NECK ---- */}
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.09, 0.11, 0.16, 8]} />
          <meshToonMaterial color="#F0A868" gradientMap={skinGrad} />
        </mesh>

        {/* ---- HEAD GROUP ---- */}
        <group ref={headRef} position={[0, 1.44, 0]}>
          {/* Head - sphere for cuter look */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.33, 16, 16]} />
            <meshToonMaterial color="#F0A868" gradientMap={skinGrad} />
          </mesh>
          {/* Head outline */}
          <mesh position={[0, 0, 0]} scale={[1.07, 1.07, 1.07]}>
            <sphereGeometry args={[0.33, 16, 16]} />
            <meshBasicMaterial color="#1A1A1A" side={THREE.BackSide} />
          </mesh>

          {/* ---- HAIR ---- */}
          {/* Main hair cap */}
          <mesh position={[0, 0.12, -0.02]}>
            <sphereGeometry args={[0.345, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>
          {/* Hair sides - left */}
          <mesh position={[-0.28, 0.0, 0]} rotation={[0, 0, -0.2]}>
            <boxGeometry args={[0.1, 0.3, 0.28]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>
          {/* Hair sides - right */}
          <mesh position={[0.28, 0.0, 0]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[0.1, 0.3, 0.28]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>
          {/* Fringe / swept bang - center */}
          <mesh position={[0, 0.18, 0.28]} rotation={[0.35, 0, 0]}>
            <boxGeometry args={[0.28, 0.12, 0.14]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>
          {/* Fringe - left side */}
          <mesh position={[-0.15, 0.14, 0.26]} rotation={[0.3, 0.2, -0.1]}>
            <boxGeometry args={[0.14, 0.1, 0.12]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>
          {/* Fringe - right side sweep */}
          <mesh position={[0.18, 0.16, 0.24]} rotation={[0.25, -0.3, 0.15]}>
            <boxGeometry args={[0.16, 0.1, 0.12]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>
          {/* Back hair tuft */}
          <mesh position={[0, -0.08, -0.3]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[0.3, 0.18, 0.1]} />
            <meshToonMaterial color="#2C2C2C" gradientMap={hairGrad} />
          </mesh>

          {/* ---- EYES ---- */}
          {/* Left eye white */}
          <mesh position={[-0.13, 0.03, 0.3]}>
            <boxGeometry args={[0.12, 0.14, 0.04]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Left eye iris */}
          <mesh ref={leftEyeRef} position={[-0.13, 0.02, 0.32]}>
            <boxGeometry args={[0.1, 0.12, 0.04]} />
            <meshBasicMaterial color="#1A3A6A" />
          </mesh>
          {/* Left eye pupil */}
          <mesh position={[-0.13, 0.01, 0.34]}>
            <boxGeometry args={[0.06, 0.08, 0.02]} />
            <meshBasicMaterial color="#0A0A1A" />
          </mesh>
          {/* Left eye shine large */}
          <mesh position={[-0.1, 0.06, 0.35]}>
            <boxGeometry args={[0.04, 0.04, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Left eye shine small */}
          <mesh position={[-0.15, 0.0, 0.35]}>
            <boxGeometry args={[0.02, 0.02, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Left eyebrow */}
          <mesh position={[-0.13, 0.14, 0.3]} rotation={[0, 0, 0.1]}>
            <boxGeometry args={[0.12, 0.03, 0.03]} />
            <meshBasicMaterial color="#1A1A1A" />
          </mesh>

          {/* Right eye white */}
          <mesh position={[0.13, 0.03, 0.3]}>
            <boxGeometry args={[0.12, 0.14, 0.04]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Right eye iris */}
          <mesh ref={rightEyeRef} position={[0.13, 0.02, 0.32]}>
            <boxGeometry args={[0.1, 0.12, 0.04]} />
            <meshBasicMaterial color="#1A3A6A" />
          </mesh>
          {/* Right eye pupil */}
          <mesh position={[0.13, 0.01, 0.34]}>
            <boxGeometry args={[0.06, 0.08, 0.02]} />
            <meshBasicMaterial color="#0A0A1A" />
          </mesh>
          {/* Right eye shine large */}
          <mesh position={[0.16, 0.06, 0.35]}>
            <boxGeometry args={[0.04, 0.04, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Right eye shine small */}
          <mesh position={[0.11, 0.0, 0.35]}>
            <boxGeometry args={[0.02, 0.02, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {/* Right eyebrow */}
          <mesh position={[0.13, 0.14, 0.3]} rotation={[0, 0, -0.1]}>
            <boxGeometry args={[0.12, 0.03, 0.03]} />
            <meshBasicMaterial color="#1A1A1A" />
          </mesh>

          {/* Nose */}
          <mesh position={[0, -0.04, 0.33]}>
            <boxGeometry args={[0.04, 0.03, 0.02]} />
            <meshBasicMaterial color="#D4885A" />
          </mesh>

          {/* Smile */}
          <mesh position={[0, -0.1, 0.31]}>
            <boxGeometry args={[0.12, 0.035, 0.02]} />
            <meshBasicMaterial color="#C0604A" />
          </mesh>
          {/* Smile corner left */}
          <mesh position={[-0.07, -0.085, 0.31]} rotation={[0, 0, 0.4]}>
            <boxGeometry args={[0.04, 0.03, 0.02]} />
            <meshBasicMaterial color="#C0604A" />
          </mesh>
          {/* Smile corner right */}
          <mesh position={[0.07, -0.085, 0.31]} rotation={[0, 0, -0.4]}>
            <boxGeometry args={[0.04, 0.03, 0.02]} />
            <meshBasicMaterial color="#C0604A" />
          </mesh>

          {/* Cheeks */}
          <mesh position={[-0.24, -0.04, 0.28]}>
            <circleGeometry args={[0.07, 8]} />
            <meshBasicMaterial color="#FFB3A0" transparent opacity={0.65} />
          </mesh>
          <mesh position={[0.24, -0.04, 0.28]}>
            <circleGeometry args={[0.07, 8]} />
            <meshBasicMaterial color="#FFB3A0" transparent opacity={0.65} />
          </mesh>
        </group>
        {/* end headRef group */}

      </group>
      {/* end bodyRef group */}
    </group>
  );
}
