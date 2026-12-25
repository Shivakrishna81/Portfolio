import { about } from '@/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

// `text` can be left out of content.ts, and then no paragraph shows.
const { text }: { headline: string; text?: string } = about;

export function About() {
  return (
    <section id="about" className="border-t border-outline-variant bg-surface-container-lowest/75">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-section-sm px-page-margin py-section-lg lg:grid-cols-12">
        <Reveal className="flex flex-col gap-gutter-lg lg:col-span-5">
          <SectionHeading {...about} />
          {text && <p className="text-pretty text-on-surface-variant">{text}</p>}
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <dl>
            {about.skills.map((group) => (
              <div
                key={group.label}
                className="grid gap-gutter-sm border-t border-outline-variant py-gutter-md sm:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <dt className="font-semibold sm:py-gutter-xs">{group.label}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
