"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { TiltFrame } from "./TiltFrame";

function ProjectMedia({
  project,
  className = "",
}: {
  project: ProjectItem;
  className?: string;
}) {
  return (
    <TiltFrame maxTilt={6} className={className}>
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buka website live ${project.title} di tab baru`}
        className="group relative block overflow-hidden rounded-[14px] border border-line-strong bg-surface p-2 transition-colors duration-250 hover:border-accent-text"
        style={{ boxShadow: "var(--shadow-elevated)" }}
      >
        <div className="relative overflow-hidden rounded-[9px] bg-surface-2">
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            data-project-parallax
            className="block h-auto w-full scale-[1.03] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-canvas/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="depth-layer-front inline-flex items-center gap-2 rounded-[6px] bg-canvas/92 px-3 py-1.5 font-mono text-xs font-medium text-ink">
              Buka Live Site
              <svg
                aria-hidden="true"
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="none"
                className="stroke-current"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </div>
        </div>
      </a>
    </TiltFrame>
  );
}

function ProjectMeta({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-col justify-center">
      <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
        <span className="text-accent-text">{project.index}</span>
        <span aria-hidden="true">/</span>
        <span>{project.category}</span>
        <span aria-hidden="true">/</span>
        <span>{project.year}</span>
      </div>

      <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
        {project.title}
      </h3>
      <p className="mt-1 text-base font-medium text-accent-text">
        {project.subtitle}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
        {project.summary}
      </p>

      <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ink-secondary">
        {project.highlights.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-text"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-[5px] border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[7px] bg-accent-solid px-5 text-sm font-semibold text-white hover:bg-accent-solid-hover"
        >
          <span>Buka Website Live</span>
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className="stroke-current"
          >
            <path
              d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
              strokeWidth="1.75"
              strokeLinecap="square"
            />
          </svg>
        </a>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-sheen inline-flex min-h-[44px] items-center justify-center rounded-[7px] border border-line-strong bg-surface px-5 text-sm font-semibold text-ink hover:border-accent-text hover:bg-surface-2"
        >
          Lihat Kode GitHub
        </a>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [flowOpen, setFlowOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-project-card]").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 34, rotateX: 9, scale: 0.98, transformPerspective: 1200, opacity: 1 },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      gsap.utils
        .toArray<HTMLElement>("[data-project-parallax]")
        .forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!flowOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFlowOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flowOpen]);

  const [navika, salur, evacu8] = PROJECTS;

  return (
    <section
      id="proyek"
      ref={sectionRef}
      className="border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.025em] text-ink">
              Proyek Pilihan
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-secondary">
              Klik gambar proyek mana pun untuk langsung membuka aplikasi web
              yang sudah live di browser.
            </p>
          </div>
          <p className="font-mono text-xs text-ink-muted">
            03 Live Deployments
          </p>
        </div>

        <div className="mt-16 space-y-24 lg:space-y-32">
          {/* 01: Image left, text right */}
          <article
            data-project-card
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <ProjectMedia project={navika} className="min-w-0 lg:col-span-7" />
            <div className="min-w-0 lg:col-span-5">
              <ProjectMeta project={navika} />
            </div>
          </article>

          {/* 02: Reversed split for rhythm variety */}
          <article
            data-project-card
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="order-2 min-w-0 lg:order-1 lg:col-span-5">
              <ProjectMeta project={salur} />
            </div>
            <ProjectMedia
              project={salur}
              className="order-1 min-w-0 lg:order-2 lg:col-span-7"
            />
          </article>

          {/* 03: Wide top showcase + horizontal spec footer */}
          <article data-project-card className="space-y-8">
            <ProjectMedia project={evacu8} />
            <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="min-w-0 lg:col-span-5">
                <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
                  <span className="text-accent-text">{evacu8.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{evacu8.category}</span>
                  <span aria-hidden="true">/</span>
                  <span>{evacu8.year}</span>
                </div>
                <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
                  {evacu8.title}
                </h3>
                <p className="mt-1 text-base font-medium text-accent-text">
                  {evacu8.subtitle}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={evacu8.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[7px] bg-accent-solid px-5 text-sm font-semibold text-white hover:bg-accent-solid-hover"
                  >
                    <span>Buka Website Live</span>
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="stroke-current"
                    >
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                        strokeWidth="1.75"
                        strokeLinecap="square"
                      />
                    </svg>
                  </a>
                  <a
                    href={evacu8.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex min-h-[44px] items-center justify-center rounded-[7px] border border-line-strong bg-surface px-5 text-sm font-semibold text-ink hover:border-accent-text hover:bg-surface-2"
                  >
                    Lihat Kode GitHub
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-ink-secondary">
                  {evacu8.summary}
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {evacu8.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-text"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {evacu8.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[5px] border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Process spotlight: real Figma architecture flow */}
        <div
          data-project-card
          className="mt-16 grid grid-cols-1 items-center gap-8 rounded-[16px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent-text">
              Proses UI/UX ke Kode
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              Alur prototipe dan sistem warna sebelum coding.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Sebelum menulis komponen Next.js dan Tailwind, saya menyusun
              wireflow antar layar, sistem palet warna, dan state interaksi di
              Figma supaya implementasi frontend dan logika alur data tetap
              konsisten.
            </p>
            <button
              type="button"
              onClick={() => setFlowOpen(true)}
              className="btn-sheen mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[7px] border border-line-strong bg-surface-2 px-4 text-sm font-semibold text-ink hover:border-accent-text"
            >
              Perbesar Arsitektur Figma
            </button>
          </div>
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setFlowOpen(true)}
              aria-label="Perbesar tangkapan layar arsitektur prototipe Figma"
              className="group block w-full overflow-hidden rounded-[10px] border border-line-strong bg-canvas transition-colors hover:border-accent-text"
            >
              <img
                src={PROFILE.processVisual.src}
                alt={PROFILE.processVisual.alt}
                width={PROFILE.processVisual.width}
                height={PROFILE.processVisual.height}
                loading="lazy"
                className="block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          </div>
        </div>
      </div>

      {flowOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau arsitektur prototipe Figma"
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setFlowOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-[14px] border border-line-strong bg-surface p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="font-display text-lg font-semibold text-ink">
                Arsitektur Flow & Sistem Warna di Figma
              </p>
              <button
                type="button"
                onClick={() => setFlowOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-[6px] border border-line-strong bg-surface-2 px-4 text-sm font-medium text-ink hover:border-accent-text"
              >
                Tutup
              </button>
            </div>
            <img
              src={PROFILE.processVisual.src}
              alt={PROFILE.processVisual.alt}
              width={PROFILE.processVisual.width}
              height={PROFILE.processVisual.height}
              className="block h-auto w-full rounded-[8px] border border-line"
            />
          </div>
        </div>
      )}
    </section>
  );
}
