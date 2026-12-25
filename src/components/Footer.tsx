import { site } from '@/content';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-gutter-md px-page-margin py-gutter-lg text-small text-outline">
        <span>
          © 2026 {site.name} · {site.role}
        </span>
        <a href="#hero" className="transition-colors duration-state-change hover:text-on-surface">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
