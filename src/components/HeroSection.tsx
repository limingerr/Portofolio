"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";
import { TiltFrame } from "./TiltFrame";
import { MagneticWrap } from "./MagneticButton";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-enter]",
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.to("[data-parallax='stage']", {
        y: -52,
        rotateX: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-parallax='plate-top']", {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-parallax='plate-bottom']", {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-parallax='plate-vinix']", {
        y: -62,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <h1
            data-hero-enter
            className="font-display text-[clamp(2.85rem,6.6vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink"
          >
            {PROFILE.name}
          </h1>

          <p
            data-hero-enter
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            Mahasiswa {PROFILE.program} di {PROFILE.university}. Pernah
            menjalani Studi Independen di VINIX7 selama 4 bulan, aktif di
            Himpunan Informatika, dan fokus membangun aplikasi web fullstack
            dengan Next.js, React, dan Tailwind CSS.
          </p>

          <div
            data-hero-enter
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticWrap>
              <a
                href="#proyek"
                className="btn-sheen inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent-solid px-6 text-sm font-semibold text-white hover:bg-accent-solid-hover sm:text-[15px]"
              >
                Lihat 3 Proyek Live
              </a>
            </MagneticWrap>

            <a
              href="#kontak"
              className="btn-sheen inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-line-strong bg-surface/90 px-6 text-sm font-semibold text-ink hover:border-accent-text hover:bg-surface-2 sm:text-[15px]"
            >
              Kirim Pesan
            </a>
          </div>

          <div
            data-hero-enter
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-muted"
          >
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-medium text-ink-secondary transition-colors hover:text-accent-text"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-medium text-ink-secondary transition-colors hover:text-accent-text"
            >
              GitHub
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-medium text-ink-secondary transition-colors hover:text-accent-text"
            >
              Instagram
            </a>
            <span className="font-mono text-xs text-ink-muted">
              Untirta · Serang, Banten
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[360px] sm:max-w-[390px] lg:col-span-5 lg:max-w-none">
          <div
            data-parallax="stage"
            data-hero-enter
            className="relative z-10 [perspective:1200px]"
          >
            <div className="hero-3d-sway">
              <TiltFrame maxTilt={11}>
                {/* Rear architectural 3D depth plate */}
                <div
                  aria-hidden="true"
                  className="depth-layer-back pointer-events-none absolute -bottom-3 -right-3 inset-x-3 top-3 rounded-[20px] border border-accent-text/35 bg-surface-2/60"
                />

                <div
                  className="group relative overflow-hidden rounded-[18px] border border-line-strong bg-surface p-3"
                  style={{
                    boxShadow: "var(--shadow-elevated)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] bg-surface-2">
                    <img
                      src={PROFILE.portrait.src}
                      alt={PROFILE.portrait.alt}
                      width={PROFILE.portrait.width}
                      height={PROFILE.portrait.height}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/10 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-4 sm:text-right">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
                        Informatika 2024 · Untirta
                      </p>
                      <p className="text-sm font-semibold text-ink">
                        Fullstack Web Builder
                      </p>
                    </div>
                  </div>
                </div>
              </TiltFrame>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-0">
              <div
                data-parallax="plate-top"
                className="depth-layer-front rounded-[10px] border border-line-strong bg-surface/95 px-4 py-3 sm:absolute sm:-left-14 sm:top-6 sm:w-48"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              >
                <p className="font-mono text-[11px] text-accent-text">
                  IT-CAS 2026
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  Juara 1 UI/UX Design
                </p>
              </div>

              <div
                data-parallax="plate-vinix"
                className="depth-layer-front-soft col-span-2 rounded-[10px] border border-line-strong bg-surface/95 px-4 py-3 sm:absolute sm:-left-16 sm:bottom-8 sm:col-span-1 sm:w-52"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              >
                <p className="font-mono text-[11px] text-accent-text">
                  VINIX7 · 4 Bulan
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  Studi Independen Batch 5
                </p>
              </div>

              <div
                data-parallax="plate-bottom"
                className="depth-layer-front col-span-2 rounded-[10px] border border-line-strong bg-surface/95 px-4 py-3 sm:absolute sm:-right-8 sm:top-40 sm:col-span-1 sm:w-48"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              >
                <p className="font-mono text-[11px] text-accent-text">
                  UTI Nasional 2026
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  Juara 3 Web Design
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
