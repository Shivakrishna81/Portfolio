import { contact, site } from '@/content';
import { ContactForm } from './ContactForm';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  return (
    <section id="contact" className="border-t border-outline-variant bg-surface/80">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-gutter-xl px-page-margin py-section-lg lg:grid-cols-12">
        <Reveal className="flex flex-col gap-gutter-lg lg:col-span-5">
          <SectionHeading {...contact} />
          <p className="max-w-sm text-pretty text-body text-on-surface-variant">{contact.intro}</p>
          <address className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md text-body not-italic">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-gutter-md py-gutter-xs hover:text-primary">
              <Icon name="mail" className="h-5 w-5 text-outline" />
              <span className="break-all">{contact.email}</span>
            </a>
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-gutter-md py-gutter-xs tabular-nums hover:text-primary"
            >
              <Icon name="call" className="h-5 w-5 text-outline" />
              {contact.phone}
            </a>
            <span className="flex items-center gap-gutter-md py-gutter-xs text-on-surface-variant">
              <Icon name="location" className="h-5 w-5 text-outline" />
              {site.location}
            </span>
            <span className="flex flex-wrap gap-gutter-lg py-gutter-xs">
              {contact.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-semibold text-primary hover:text-on-primary-container"
                >
                  {link.label}
                  <Icon name="northEast" className="h-4 w-4" />
                </a>
              ))}
            </span>
          </address>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
