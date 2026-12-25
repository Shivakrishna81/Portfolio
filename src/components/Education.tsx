import { education } from '@/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="border-t border-outline-variant bg-surface/80">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-section-sm px-page-margin py-section-lg lg:grid-cols-12">
        <Reveal className="flex flex-col gap-gutter-xl lg:col-span-5">
          <SectionHeading {...education} />
          <div className="flex flex-col gap-gutter-md">
            <h3 className="text-title">Certifications</h3>
            <ul className="flex flex-col gap-gutter-md">
              {education.certifications.map((certification) => (
                <li key={certification.code}>
                  <p className="font-semibold text-primary">{certification.code}</p>
                  <p className="text-on-surface-variant">{certification.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ol className="lg:col-span-7">
          {education.schools.map((school) => (
            <li key={school.title}>
              <Reveal className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-gutter-lg gap-y-gutter-xs border-t border-outline-variant py-gutter-lg">
                <h3 className="text-title">{school.title}</h3>
                <span className="text-right text-title tabular-nums text-primary">{school.result}</span>
                <p className="text-on-surface-variant">{school.place}</p>
                <span className="text-right tabular-nums text-on-surface-variant">{school.year}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
