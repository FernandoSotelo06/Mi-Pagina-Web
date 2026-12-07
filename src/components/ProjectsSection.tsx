"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { PROFILE, PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

type FilterValue = "all" | ProjectCategory;

export function ProjectsSection() {
  const { locale, t } = useApp();
  const [filter, setFilter] = useState<FilterValue>("all");

  const handleFilterChange = (next: FilterValue) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (!reduced && docWithVT.startViewTransition) {
      docWithVT.startViewTransition(() => setFilter(next));
    } else {
      setFilter(next);
    }
  };

  const filterButtons: { id: FilterValue; label: string }[] = [
    { id: "all", label: t.filterAll },
    { id: "web", label: t.filterWeb },
    { id: "fullstack", label: t.filterFullstack },
    { id: "realtime", label: t.filterRealtime },
  ];

  const visibleProjects = PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <Reveal
      id="projects"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-subtle)] px-6 py-[84px]"
    >
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-2 block font-mono-tabular text-[13px] uppercase tracking-[0.08em] text-[var(--accent-primary)]">
            {t.projEyebrow}
          </span>
          <h2 className="text-[34px] font-bold leading-tight sm:text-[36px]">
            {t.projTitle}
          </h2>
          <p className="mt-2 max-w-[58ch] text-[17px] text-[var(--text-secondary)]">
            {t.projSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.projTitle}>
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(btn.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 font-mono-tabular text-[13px] transition-all active:scale-95 ${
                  active
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-white shadow-[0_4px_14px_var(--accent-glow)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => {
          const primaryUrl = project.liveUrl ?? project.repoUrl;
          const imageFrame = (
            <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-card)-4px)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--accent-primary)]">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt[locale]}
                fill
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 368px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          );

          return (
            <SpotlightCard
              key={project.id}
              style={{ viewTransitionName: `proj-${idx + 1}` }}
              className="group flex flex-col justify-between"
            >
              <div>
                {primaryUrl ? (
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${locale === "es" ? "Abrir proyecto" : "Open project"}: ${project.title[locale]}`}
                    className="block rounded-[calc(var(--radius-card)-4px)] focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
                  >
                    {imageFrame}
                  </a>
                ) : (
                  imageFrame
                )}

              <span className="mb-2 inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono-tabular text-xs text-[var(--accent-primary)]">
                {project.featuredLabel[locale]}
              </span>
              <h3 className="mb-2 text-[21px] font-semibold">
                {project.title[locale]}
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {project.summary[locale]}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tabular text-[13px] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.projLive}: ${project.title[locale]}`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-hover)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t.projLive}</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.projRepo}: ${project.title[locale]}`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t.projRepo}</span>
                </a>
              )}
            </div>
            </SpotlightCard>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono-tabular text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
        >
          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
          <span>{t.projGithubAll}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </Reveal>
  );
}
