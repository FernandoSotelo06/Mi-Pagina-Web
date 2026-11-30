"use client";

import { ExternalLink, FolderGit2, Mail } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const { locale, t, copyEmail } = useApp();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pt-14 pb-8 text-sm text-[var(--text-secondary)]">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Closing Editorial Slogan */}
        <div className="mb-12 border-b border-[var(--border-subtle)] pb-10 text-center">
          <p className="font-slogan text-3xl italic leading-snug tracking-normal text-[var(--text-primary)] sm:text-4xl">
            <span>&ldquo;{t.sloganLead} </span>
            <span className="text-[var(--accent-primary)]">{t.sloganAccent}</span>
            <span>&rdquo;</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          {/* Brand & Summary */}
          <div>
            <div className="mb-3 flex items-center gap-3 text-lg font-bold text-[var(--text-primary)]">
              <BrandMark />
              <span>{PROFILE.fullName}</span>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {t.footerSummary}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="mb-3 font-mono-tabular text-[13px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {t.footerNavTitle}
            </h3>
            <ul className="flex flex-col gap-2.5 text-[15px]">
              <li>
                <a href="#skills" className="transition-colors hover:text-[var(--accent-primary)]">
                  {t.navSkills}
                </a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-[var(--accent-primary)]">
                  {t.navProjects}
                </a>
              </li>
              <li>
                <a href="#experience" className="transition-colors hover:text-[var(--accent-primary)]">
                  {t.navExperience}
                </a>
              </li>
              <li>
                <a href="#certifications" className="transition-colors hover:text-[var(--accent-primary)]">
                  {t.navCerts}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[var(--accent-primary)]">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </div>

          {/* Real Links & Projects */}
          <div>
            <h3 className="mb-3 font-mono-tabular text-[13px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {t.footerLinksTitle}
            </h3>
            <ul className="flex flex-col gap-2.5 text-[15px]">
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <svg
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub / {PROFILE.githubUser}</span>
                </a>
              </li>
              {PROJECTS.slice(0, 2).map((p) =>
                p.liveUrl ? (
                  <li key={p.id}>
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{p.title[locale]}</span>
                    </a>
                  </li>
                ) : null
              )}
              <li>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 font-mono-tabular text-[13px] text-[var(--text-muted)]">
          <span suppressHydrationWarning>
            &copy; {currentYear} {PROFILE.fullName}. {t.footerRights}
          </span>
          <span>Next.js · TypeScript · Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
