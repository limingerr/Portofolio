import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-bold text-ink">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {PROFILE.program}, {PROFILE.university}
          </p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm text-ink-secondary transition-colors hover:text-accent-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center self-start font-mono text-xs text-ink-secondary transition-colors hover:text-accent-text md:self-auto"
        >
          Kembali ke atas
        </a>
      </div>
    </footer>
  );
}
