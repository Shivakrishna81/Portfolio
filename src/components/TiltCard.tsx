'use client';

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

const spring = { stiffness: 180, damping: 20 };

/** A card that leans towards the mouse in 3D, with a soft light following it. */
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), spring);
  const left = useTransform(x, (v) => `${v * 100}%`);
  const top = useTransform(y, (v) => `${v * 100}%`);
  const light = useMotionTemplate`radial-gradient(320px circle at ${left} ${top}, rgba(183, 203, 190, 0.14), transparent)`;

  const lean = (event: PointerEvent<HTMLElement>) => {
    if (still || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
  };
  const rest = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.article
      onPointerMove={lean}
      onPointerLeave={rest}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: light }}
        className="pointer-events-none absolute inset-0 rounded opacity-0 transition-opacity duration-surface-enter group-hover:opacity-100"
      />
      {children}
    </motion.article>
  );
}
