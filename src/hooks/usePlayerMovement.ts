'use client';

import { useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { BUILDINGS, INTERACTION_RADIUS } from '@/lib/village-config';

interface UsePlayerMovementOptions {
  speed?: number;
  onNearBuilding?: (buildingId: string | null) => void;
}

interface JoystickInput {
  x: number;
  z: number;
}

export function usePlayerMovement(
  positionRef: React.RefObject<THREE.Vector3>,
  options: UsePlayerMovementOptions = {}
) {
  const { speed = 6, onNearBuilding } = options;

  const keysRef = useRef<Set<string>>(new Set());
  const joystickRef = useRef<JoystickInput>({ x: 0, z: 0 });
  const clickTargetRef = useRef<THREE.Vector3 | null>(null);
  const currentNearRef = useRef<string | null>(null);

  // AABB collision check against buildings
  const checkCollision = useCallback((nextPos: THREE.Vector3): boolean => {
    for (const building of BUILDINGS) {
      const [bx, , bz] = building.position;
      const [bw, , bd] = building.size;
      const margin = 0.6;
      const halfW = bw / 2 + margin;
      const halfD = bd / 2 + margin;

      if (
        nextPos.x > bx - halfW &&
        nextPos.x < bx + halfW &&
        nextPos.z > bz - halfD &&
        nextPos.z < bz + halfD
      ) {
        return true;
      }
    }
    return false;
  }, []);

  // Check building proximity — report nearest building without auto-entering
  const checkBuildingProximity = useCallback((pos: THREE.Vector3) => {
    let nearest: string | null = null;
    for (const building of BUILDINGS) {
      const [bx, , bz] = building.position;
      const dx = pos.x - bx;
      const dz = pos.z - bz;
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist < INTERACTION_RADIUS) {
        nearest = building.id;
        break;
      }
    }
    if (nearest !== currentNearRef.current) {
      currentNearRef.current = nearest;
      onNearBuilding?.(nearest);
    }
  }, [onNearBuilding]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.code);
      // Cancel click-to-move on keyboard input
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        clickTargetRef.current = null;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Called each frame from Player component
  const update = useCallback((delta: number) => {
    if (!positionRef.current) return;

    const pos = positionRef.current;
    const keys = keysRef.current;
    const joystick = joystickRef.current;

    let dx = 0;
    let dz = 0;

    // Keyboard input
    if (keys.has('KeyW') || keys.has('ArrowUp')) dz -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) dz += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) dx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) dx += 1;

    // Joystick input (mobile)
    if (Math.abs(joystick.x) > 0.05 || Math.abs(joystick.z) > 0.05) {
      dx += joystick.x;
      dz += joystick.z;
      clickTargetRef.current = null;
    }

    // Click-to-move
    if (dx === 0 && dz === 0 && clickTargetRef.current) {
      const target = clickTargetRef.current;
      const diffX = target.x - pos.x;
      const diffZ = target.z - pos.z;
      const dist = Math.sqrt(diffX * diffX + diffZ * diffZ);
      if (dist > 0.2) {
        dx = diffX / dist;
        dz = diffZ / dist;
      } else {
        clickTargetRef.current = null;
      }
    }

    // Normalize diagonal movement
    const len = Math.sqrt(dx * dx + dz * dz);
    if (len > 0) {
      dx = (dx / len) * speed * delta;
      dz = (dz / len) * speed * delta;

      const nextX = new THREE.Vector3(pos.x + dx, pos.y, pos.z);
      const nextZ = new THREE.Vector3(pos.x, pos.y, pos.z + dz);

      if (!checkCollision(nextX)) pos.x += dx;
      if (!checkCollision(nextZ)) pos.z += dz;

      // Clamp to world bounds
      pos.x = Math.max(-28, Math.min(28, pos.x));
      pos.z = Math.max(-22, Math.min(18, pos.z));

      checkBuildingProximity(pos);
    }
  }, [positionRef, speed, checkCollision, checkBuildingProximity]);

  const setJoystick = useCallback((x: number, z: number) => {
    joystickRef.current = { x, z };
  }, []);

  const setClickTarget = useCallback((target: THREE.Vector3) => {
    clickTargetRef.current = target.clone();
  }, []);

  return { update, setJoystick, setClickTarget };
}
