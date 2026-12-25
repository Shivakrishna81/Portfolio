'use client';

import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { experience } from '@/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const timeline = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 0.7', 'end 0.7'] });

  return (
    <section id="experience" className="border-t border-outline-variant bg-surface-container-lowest/75">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-gutter-xl px-page-margin py-section-lg lg:grid-cols-12">
        <Reveal className="flex flex-col gap-gutter-lg self-start lg:sticky lg:top-28 lg:col-span-4">
          <SectionHeading {...experience} />
          <p className="max-w-xs text-pretty text-body text-on-surface-variant">{experience.intro}</p>
        </Reveal>

        <ol
          ref={timeline}
          className="relative flex flex-col gap-gutter-xl border-l border-outline-variant pl-gutter-xl lg:col-span-8"
        >
          {/* Fills the timeline as the page scrolls. */}
          <motion.li
            aria-hidden="true"
            role="presentation"
            style={{ scaleY: scrollYProgress }}
            className="absolute -left-px top-0 h-full w-px origin-top bg-primary"
          />
          {experience.roles.map((role, i) => (
            <li key={role.company} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-primary' : 'bg-outline'}`}
              />
              <Reveal className="flex flex-col gap-gutter-md rounded border border-outline-variant bg-surface-container-low/90 p-gutter-lg">
                <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                  <div>
                    <h3 className="text-title">{role.title}</h3>
                    <p className={`text-body ${i === 0 ? 'text-primary' : 'text-on-surface-variant'}`}>{role.company}</p>
                  </div>
                  <span className="text-small tabular-nums text-on-surface-variant">{role.period}</span>
                </div>
                <ul className="flex list-disc flex-col gap-gutter-xs pl-gutter-md text-body text-on-surface-variant">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-gutter-sm">
                  {role.tools.map((tool) => (
                    <li key={tool} className="tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
