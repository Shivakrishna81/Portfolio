'use client';

import { motion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

type Props = { children: ReactNode; className?: string; delay?: number };

/** Lifts its content into place, tilting up from the page, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 36, rotateX: -14, transformPerspective: 900 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, delay, ease: [0.2, 0, 0, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
