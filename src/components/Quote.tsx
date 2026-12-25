'use client';

import { motion, type MotionValue, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

function Word({ text, range, progress }: { text: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {text}{' '}
    </motion.span>
  );
}

/**
 * A quote between two sections. Its words light up one by one as it scrolls into view.
 * `fade` blends the background of the section above into the one below, so no line shows.
 */
export function Quote({ text, fade }: { text: string; fade: string }) {
  const quote = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress } = useScroll({ target: quote, offset: ['start 0.95', 'end 0.8'] });
  const words = text.split(' ');

  return (
    <blockquote
      ref={quote}
      className={`bg-gradient-to-b px-page-margin py-gutter-xl text-center font-accent text-quote italic text-on-surface [&+section]:border-t-0 ${fade}`}
    >
      <p className="mx-auto max-w-4xl text-balance">
        {words.map((word, i) => (
          <Word key={i} text={word} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />
        ))}
      </p>
    </blockquote>
  );
}
