'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_HEIGHT, CAMERA_DISTANCE } from '@/lib/village-config';

interface CameraProps {
  playerRef?: React.RefObject<THREE.Vector3>;
}

export function Camera({ playerRef }: CameraProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, CAMERA_HEIGHT, CAMERA_DISTANCE));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    // Initial camera setup: bird-eye isometric view
    camera.position.set(0, CAMERA_HEIGHT, CAMERA_DISTANCE);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame((_, delta) => {
    if (!playerRef?.current) {
      // Default bird-eye view when no player
      camera.position.lerp(new THREE.Vector3(0, CAMERA_HEIGHT, CAMERA_DISTANCE), delta * 2);
      camera.lookAt(0, 0, 0);
      return;
    }

    const player = playerRef.current;

    // Camera follows player from above-behind
    const desiredPos = new THREE.Vector3(
      player.x,
      player.y + CAMERA_HEIGHT,
      player.z + CAMERA_DISTANCE
    );

    targetPos.current.lerp(desiredPos, delta * 4);
    camera.position.copy(targetPos.current);

    // Look at player with smooth follow
    const desiredLookAt = new THREE.Vector3(player.x, player.y, player.z);
    currentLookAt.current.lerp(desiredLookAt, delta * 4);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
