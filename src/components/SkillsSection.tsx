"use client";

import { BarChart3, Code2, LayoutGrid, Sparkles } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

function SkillIcon({ icon }: { icon: SkillGroup["icon"] }) {
  switch (icon) {
    case "code":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "layout":
      return <LayoutGrid className="h-5 w-5" aria-hidden="true" />;
    case "chart":
      return <BarChart3 className="h-5 w-5" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const { locale, t } = useApp();

  return (
    <Reveal
      id="skills"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-subtle)] px-6 py-[84px]"
    >
      <div className="mb-9">
        <span className="mb-2 block font-mono-tabular text-[13px] uppercase tracking-[0.08em] text-[var(--accent-primary)]">
          {t.skillsEyebrow}
        </span>
        <h2 className="text-[34px] font-bold leading-tight sm:text-[36px]">
          {t.skillsTitle}
        </h2>
        <p className="mt-2 max-w-[58ch] text-[17px] text-[var(--text-secondary)]">
          {t.skillsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group) => (
          <SpotlightCard key={group.id}>
            <div className="mb-4 inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
              <SkillIcon icon={group.icon} />
            </div>
            <h3 className="text-[19px] font-semibold">{group.title[locale]}</h3>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tabular text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </Reveal>
  );
}
