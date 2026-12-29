"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE_LEDGER } from "@/data/portfolio";

export function ProfileSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-profile-reveal]",
        { y: 18, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="profil"
      ref={sectionRef}
      className="border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <h2
            data-profile-reveal
            className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink"
          >
            Dari halaman HTML sederhana ke aplikasi fullstack.
          </h2>
          <p
            data-profile-reveal
            className="mt-6 text-base leading-relaxed text-ink-secondary"
          >
            Saya mulai belajar pengembangan web dari proyek statis harian
            seperti portofolio Bootstrap sederhana, lalu berkembang ke Next.js,
            React, Tailwind CSS, dan perancangan arsitektur antarmuka yang lebih
            matang.
          </p>
          <p
            data-profile-reveal
            className="mt-4 text-base leading-relaxed text-ink-secondary"
          >
            Di luar perkuliahan Informatika 2024 di Universitas Sultan Ageng
            Tirtayasa, saya menyelesaikan Studi Independen Mandiri di VINIX7
            selama 4 bulan (Batch 5), aktif di Himpunan Informatika, mengikuti
            bootcamp dan webinar, serta menguji karya di kompetisi nasional.
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <dl className="divide-y divide-line border-y border-line">
            {PROFILE_LEDGER.map((row) => (
              <div
                key={row.label}
                data-profile-reveal
                className="grid gap-1.5 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <dt className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted sm:col-span-4">
                  {row.label}
                </dt>
                <dd className="sm:col-span-8">
                  <p className="font-display text-lg font-semibold text-ink">
                    {row.value}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {row.detail}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
