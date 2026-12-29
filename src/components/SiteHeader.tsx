"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { useMotionPreference } from "./MotionContext";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { motionEnabled, reducedMotion, toggleMotion } = useMotionPreference();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1))
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full transition-colors duration-250 ${
        scrolled || menuOpen
          ? "border-b border-line bg-canvas/92 backdrop-blur-md"
          : "border-b border-transparent bg-canvas/85"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 font-display text-base font-bold tracking-tight text-ink"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-line-strong bg-surface font-mono text-xs font-medium text-accent-text"
          >
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-active={activeId === item.href}
              className="nav-link-line inline-flex min-h-[44px] items-center text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}

          {!reducedMotion && (
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={!motionEnabled}
              aria-label={
                motionEnabled ? "Jeda animasi 3D" : "Aktifkan animasi 3D"
              }
              className="inline-flex min-h-[38px] items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-3 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-accent-text hover:text-ink"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  motionEnabled ? "bg-accent-text" : "bg-ink-muted"
                }`}
              />
              <span>{motionEnabled ? "3D Aktif" : "3D Jeda"}</span>
            </button>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-[6px] border border-line-strong bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface-2 md:hidden"
        >
          <span>{menuOpen ? "Tutup" : "Menu"}</span>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="stroke-current"
          >
            {menuOpen ? (
              <path
                d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
            ) : (
              <path
                d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Navigasi seluler"
          className="border-t border-line bg-canvas px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium text-ink transition-colors hover:text-accent-text"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-ink-muted"
                  >
                    {item.href.slice(1)}
                  </span>
                </a>
              </li>
            ))}
            {!reducedMotion && (
              <li className="pt-3">
                <button
                  type="button"
                  onClick={toggleMotion}
                  aria-pressed={!motionEnabled}
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-[7px] border border-line-strong bg-surface px-4 text-sm font-medium text-ink"
                >
                  <span>Animasi 3D</span>
                  <span className="font-mono text-xs text-accent-text">
                    {motionEnabled ? "Aktif (Ketuk untuk Jeda)" : "Dijeda"}
                  </span>
                </button>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
