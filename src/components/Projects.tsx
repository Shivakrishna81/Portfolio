import { projects } from '@/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

export function Projects() {
  return (
    <section id="projects" className="border-t border-outline-variant bg-surface/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-section-sm px-page-margin py-section-lg">
        <Reveal className="flex flex-wrap items-end justify-between gap-gutter-lg">
          <SectionHeading {...projects} />
          <p className="max-w-md text-pretty text-on-surface-variant">{projects.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          {projects.items.map((project, i) => (
            // The first project is the main one, so it takes the full width.
            <Reveal key={project.title} delay={i === 2 ? 0.12 : 0} className={i === 0 ? 'md:col-span-2' : ''}>
              <TiltCard
                className={`grid h-full gap-gutter-lg rounded border border-outline-variant bg-surface-container-low/90 p-gutter-lg transition-colors duration-state-change hover:border-outline md:p-gutter-xl ${
                  i === 0 ? 'md:grid-cols-2 md:gap-section-sm' : 'content-start'
                }`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="text-title">{project.title}</h3>
                  <p className="text-small text-primary">{project.stack}</p>
                  <p className="mt-gutter-sm text-pretty text-on-surface-variant">{project.summary}</p>
                  <p className="text-small text-outline">Built at {project.madeAt}</p>
                </div>
                <ul className="flex list-disc flex-col gap-gutter-sm pl-gutter-lg text-on-surface-variant marker:text-primary">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
