"use client";

import { EXPERIENCE } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  const { locale, t } = useApp();

  return (
    <Reveal
      id="experience"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-subtle)] px-6 py-[84px]"
    >
      <div className="mb-9">
        <span className="mb-2 block font-mono-tabular text-xs uppercase tracking-[0.08em] text-[var(--accent-primary)]">
          {t.expEyebrow}
        </span>
        <h2 className="text-[32px] font-bold leading-tight sm:text-[34px]">
          {t.expTitle}
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        {EXPERIENCE.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:translate-x-1 hover:border-[color-mix(in_srgb,var(--accent-primary)_45%,var(--border-subtle))] md:grid-cols-[200px_1fr] md:gap-6"
          >
            <div className="font-mono-tabular text-[13px] text-[var(--accent-primary)]">
              {item.period[locale]}
            </div>
            <div>
              <h3 className="mb-1 text-lg font-semibold">{item.role[locale]}</h3>
              <div className="mb-3 text-sm font-medium text-[var(--text-primary)]">
                {item.organization}
              </div>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                {item.bullets.map((b, i) => (
                  <li key={i}>{b[locale]}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
