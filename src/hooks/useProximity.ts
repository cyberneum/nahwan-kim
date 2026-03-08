import { useEffect, useRef, useState } from "react";
import { Vector3 } from "three";

export interface ProximityBuilding {
  id: string;
  position: [number, number, number];
  radius?: number;
}

export function useProximity(
  playerPosition: Vector3 | null,
  buildings: ProximityBuilding[],
  defaultRadius = 4
): string | null {
  const [nearestId, setNearestId] = useState<string | null>(null);
  const prevNearest = useRef<string | null>(null);

  useEffect(() => {
    if (!playerPosition) {
      setNearestId(null);
      return;
    }

    let closest: string | null = null;
    let closestDist = Infinity;

    for (const building of buildings) {
      const bPos = new Vector3(...building.position);
      const dist = playerPosition.distanceTo(bPos);
      const radius = building.radius ?? defaultRadius;

      if (dist < radius && dist < closestDist) {
        closestDist = dist;
        closest = building.id;
      }
    }

    if (closest !== prevNearest.current) {
      prevNearest.current = closest;
      setNearestId(closest);
    }
  }, [playerPosition, buildings, defaultRadius]);

  return nearestId;
}
