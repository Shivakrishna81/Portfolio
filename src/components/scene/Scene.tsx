'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { type Group, MathUtils } from 'three';
import { Core } from './Core';
import { Galaxy } from './Galaxy';
import { Orbits } from './Orbits';

function World({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const wide = useThree((state) => state.size.width >= 768);

  useEffect(() => {
    if (still) return;
    const move = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);

  // The galaxy leans with the mouse, then drifts and turns to face the visitor while scrolling.
  useFrame((_, delta) => {
    if (!group.current) return;
    const screens = still ? 0 : window.scrollY / window.innerHeight;
    const away = Math.min(screens, 1);
    const { position, rotation } = group.current;
    const ease = (from: number, to: number) => (still ? to : MathUtils.damp(from, to, 3, Math.min(delta, 0.1)));

    position.x = ease(position.x, wide ? 2.5 - away * 2.5 + Math.sin(screens * 0.9) * away * 1.6 : 0.7);
    position.y = ease(position.y, wide ? 0 : 2.1 - away * 2.1);
    position.z = ease(position.z, wide ? away * -1.2 : -2.5);
    rotation.x = ease(rotation.x, 0.5 + screens * 0.16 + pointer.current.y * 0.14);
    rotation.y = ease(rotation.y, pointer.current.x * 0.22);
    rotation.z = ease(rotation.z, -0.32 + screens * 0.1);
  });

  return (
    <group ref={group} position={[wide ? 2.5 : 0.7, wide ? 0 : 2.1, wide ? 0 : -2.5]} rotation={[0.5, 0, -0.32]}>
      <Galaxy count={wide ? 13000 : 6000} still={still} />
      <Orbits still={still} />
      <Core still={still} />
    </group>
  );
}

export default function Scene() {
  const still = useReducedMotion() ?? false;

  return (
    <Canvas
      camera={{ position: [0, 0, 8.5], fov: 45 }}
      dpr={[1, 1.75]}
      frameloop={still ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <World still={still} />
    </Canvas>
  );
}
