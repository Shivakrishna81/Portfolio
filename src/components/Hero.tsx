'use client';

import { motion, MotionConfig } from 'motion/react';
import { hero } from '@/content';
import { Icon } from './Icon';

const ease = [0.2, 0, 0, 1] as const;

/** Words swing up into place one after another, in 3D. */
function Words({ text, delay }: { text: string; delay: number }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      <motion.span
        className="inline-block origin-bottom"
        initial={{ opacity: 0, y: '0.6em', rotateX: -85, transformPerspective: 700 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: delay + i * 0.1, ease }}
      >
        {word}
      </motion.span>{' '}
    </span>
  ));
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        className="relative flex min-h-[max(100svh-77px,44rem)] items-end bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/70 to-transparent md:min-h-[calc(100svh-61px)] md:items-center md:bg-gradient-to-r md:from-surface-container-lowest/85 md:via-surface-container-lowest/40"
      >
        <div className="mx-auto w-full max-w-6xl px-page-margin py-section-sm md:py-section-lg">
          <div className="flex max-w-3xl flex-col gap-gutter-lg">
            <motion.div {...rise(0)} className="flex items-center gap-gutter-md">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-primary">
                <Icon name="sparkle" className="h-5 w-5" />
              </span>
              <span className="eyebrow">{hero.eyebrow}</span>
            </motion.div>

            <h1 className="flex flex-col">
              <span className="text-display">
                <Words text={hero.headline} delay={0.1} />
              </span>
              <span className="font-accent text-display italic text-primary">
                <Words text={hero.accent} delay={0.35} />
              </span>
            </h1>

            <motion.p {...rise(0.7)} className="max-w-[36rem] text-pretty text-lead text-on-surface-variant">
              {hero.intro}
            </motion.p>

            <motion.div {...rise(0.85)}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-gutter-sm rounded-full border border-outline-variant bg-surface-container-low px-gutter-lg py-3 text-body font-semibold transition-colors duration-state-change hover:border-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {hero.action}
                <Icon
                  name="arrowForward"
                  className="h-5 w-5 text-primary transition-transform duration-state-change group-hover:translate-x-1"
                />
              </a>
            </motion.div>

            <motion.ul {...rise(1)} className="flex flex-wrap gap-gutter-sm">
              {hero.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
