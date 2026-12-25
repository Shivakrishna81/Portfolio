'use client';

import { useState } from 'react';
import { nav, site } from '@/content';
import { Icon } from './Icon';

const linkStyle = 'text-small font-medium text-on-surface-variant transition-colors duration-state-change hover:text-on-surface';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-gutter-lg px-page-margin py-gutter-md">
        <a
          href="#hero"
          className="text-title text-on-surface transition-colors duration-state-change hover:text-primary"
        >
          {site.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-xl md:flex">
          {nav.map((link) => (
            <a key={link.href} href={link.href} className={linkStyle}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-md">
          <span className="hidden items-center gap-gutter-sm text-small text-on-surface-variant lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {site.location}
          </span>
          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low transition-colors duration-state-change hover:border-outline md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="flex flex-col border-t border-outline-variant bg-surface-container-lowest px-page-margin py-gutter-sm md:hidden"
        >
          {nav.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={`py-gutter-sm ${linkStyle}`}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
