"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SKILLS, SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<SkillGroup["id"]>("all");
  const listRef = useRef<HTMLUListElement>(null);

  const visibleSkills =
    activeGroup === "all"
      ? SKILLS
      : SKILLS.filter((skill) => skill.group === activeGroup);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skill-row]",
        { y: 10, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, list);

    return () => ctx.revert();
  }, [activeGroup]);

  return (
    <section
      id="keahlian"
      className="border-t border-line bg-surface/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
              Keahlian Teknis
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-secondary">
              Stack inti yang saya gunakan sehari-hari untuk membangun antarmuka
              responsif, arsitektur fullstack, dan alur prototipe produk.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori keahlian"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {SKILL_GROUPS.map((group) => {
              const selected = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveGroup(group.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-[7px] border px-4 text-sm font-medium transition-colors ${
                    selected
                      ? "border-accent-text bg-accent-soft text-accent-text"
                      : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul
          ref={listRef}
          className="mt-12 divide-y divide-line border-y border-line"
        >
          {visibleSkills.map((skill) => (
            <li
              key={skill.name}
              data-skill-row
              className="grid gap-2 py-5 transition-colors hover:bg-surface/70 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-3"
            >
              <div className="flex items-center justify-between gap-4 sm:col-span-4">
                <span className="font-display text-lg font-semibold text-ink">
                  {skill.name}
                </span>
                <span className="font-mono text-xs text-accent-text sm:hidden">
                  {skill.level}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary sm:col-span-6">
                {skill.context}
              </p>
              <span className="hidden text-right font-mono text-xs text-accent-text sm:col-span-2 sm:block">
                {skill.level}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
