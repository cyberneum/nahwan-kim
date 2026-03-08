'use client';

import { useRef, useCallback, useEffect } from 'react';

interface MobileControlsProps {
  joystickRef: React.MutableRefObject<{ x: number; z: number }>;
  onInteract?: () => void;
}

export function MobileControls({ joystickRef, onInteract }: MobileControlsProps) {
  const baseRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const activeTouchRef = useRef<number | null>(null);
  const basePositionRef = useRef({ x: 0, y: 0 });

  const BASE_RADIUS = 50;
  const KNOB_RADIUS = 22;

  const updateJoystick = useCallback((clientX: number, clientY: number) => {
    const { x: bx, y: by } = basePositionRef.current;
    const dx = clientX - bx;
    const dy = clientY - by;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const clampedDist = Math.min(dist, BASE_RADIUS);
    const angle = Math.atan2(dy, dx);

    const nx = Math.cos(angle) * clampedDist;
    const ny = Math.sin(angle) * clampedDist;

    if (knobRef.current) {
      knobRef.current.style.transform = `translate(${nx}px, ${ny}px)`;
    }

    // Map to game coordinates: x = left/right, z = up/down
    const intensity = clampedDist / BASE_RADIUS;
    joystickRef.current = {
      x: (dx / dist || 0) * intensity,
      z: (dy / dist || 0) * intensity,
    };
  }, [joystickRef]);

  const resetJoystick = useCallback(() => {
    if (knobRef.current) {
      knobRef.current.style.transform = 'translate(0px, 0px)';
    }
    joystickRef.current = { x: 0, z: 0 };
    activeTouchRef.current = null;
  }, [joystickRef]);

  useEffect(() => {
    const base = baseRef.current;
    if (!base) return;

    const onTouchStart = (e: TouchEvent) => {
      if (activeTouchRef.current !== null) return;
      const touch = e.changedTouches[0];
      activeTouchRef.current = touch.identifier;
      const rect = base.getBoundingClientRect();
      basePositionRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
      updateJoystick(touch.clientX, touch.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        if (touch.identifier === activeTouchRef.current) {
          updateJoystick(touch.clientX, touch.clientY);
          break;
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === activeTouchRef.current) {
          resetJoystick();
          break;
        }
      }
    };

    base.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      base.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [updateJoystick, resetJoystick]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        padding: '0 32px 40px',
        zIndex: 20,
      }}
    >
      {/* Virtual joystick */}
      <div
        ref={baseRef}
        style={{
          width: BASE_RADIUS * 2,
          height: BASE_RADIUS * 2,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)',
          border: '2px solid rgba(255,255,255,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'all',
          touchAction: 'none',
          userSelect: 'none',
          position: 'relative',
        }}
      >
        <div
          ref={knobRef}
          style={{
            width: KNOB_RADIUS * 2,
            height: KNOB_RADIUS * 2,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)',
            border: '2px solid rgba(255,255,255,0.8)',
            transition: 'transform 0.05s',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Interact button */}
      <button
        onClick={onInteract}
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: 'rgba(255, 200, 50, 0.8)',
          border: '2px solid rgba(255, 220, 100, 0.9)',
          color: '#2A2A2A',
          fontSize: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'all',
          cursor: 'pointer',
          touchAction: 'manipulation',
          fontWeight: 'bold',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}
      >
        ✓
      </button>
    </div>
  );
}
