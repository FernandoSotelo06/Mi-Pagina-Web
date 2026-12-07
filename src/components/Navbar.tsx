"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./AppProvider";
import { BrandMark } from "./BrandMark";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  const { locale, t, switchLanguage, toggleTheme } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const iconBtnClass =
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap min-h-[42px] min-w-[42px] px-2.5 sm:px-3 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] font-mono-tabular text-[13px] cursor-pointer transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] hover:-translate-y-px active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-canvas)_82%,transparent)] backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-2 px-4 sm:h-[82px] sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="group inline-flex min-w-0 items-center gap-2.5 text-base font-bold text-[var(--text-primary)] sm:gap-3 sm:text-lg"
        >
          <BrandMark />
          <span className="truncate whitespace-nowrap">{PROFILE.shortName}</span>
        </Link>

        <nav
          className="hidden items-center gap-7 text-[15px] font-medium text-[var(--text-secondary)] lg:flex"
          aria-label="Navegación principal"
        >
          <a href="#skills" className="py-1.5 transition-colors hover:text-[var(--text-primary)]">
            {t.navSkills}
          </a>
          <a href="#projects" className="py-1.5 transition-colors hover:text-[var(--text-primary)]">
            {t.navProjects}
          </a>
          <a href="#experience" className="py-1.5 transition-colors hover:text-[var(--text-primary)]">
            {t.navExperience}
          </a>
          <a href="#certifications" className="py-1.5 transition-colors hover:text-[var(--text-primary)]">
            {t.navCerts}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={iconBtnClass}
            onClick={switchLanguage}
            aria-label="Cambiar idioma ES / EN"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              <strong className={locale === "es" ? "text-[var(--text-primary)]" : "font-normal"}>
                ES
              </strong>
              {" / "}
              <strong className={locale === "en" ? "text-[var(--text-primary)]" : "font-normal"}>
                EN
              </strong>
            </span>
          </button>

          <button
            type="button"
            className={iconBtnClass}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              toggleTheme(
                e.clientX || rect.left + rect.width / 2,
                e.clientY || rect.top + rect.height / 2
              );
            }}
            aria-label="Alternar modo claro u oscuro"
          >
            <span className="theme-icon-sun" aria-hidden="true">
              <Sun className="h-4 w-4" />
            </span>
            <span className="theme-icon-moon" aria-hidden="true">
              <Moon className="h-4 w-4" />
            </span>
          </button>

          <a
            href="#contact"
            className="btn-base btn-primary hidden lg:inline-flex"
          >
            {t.navContact}
          </a>

          <button
            type="button"
            className={`${iconBtnClass} lg:hidden`}
            aria-expanded={drawerOpen}
            aria-label="Menu"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer lg:hidden ${drawerOpen ? "open" : ""}`}>
        <div className="mobile-drawer-inner flex flex-col gap-3 px-4 py-0 sm:px-6">
          <div className={drawerOpen ? "flex flex-col gap-3 py-4" : "flex flex-col gap-3"}>
            <a href="#skills" onClick={() => setDrawerOpen(false)} className="py-1 text-[15px] text-[var(--text-secondary)]">
              {t.navSkills}
            </a>
            <a href="#projects" onClick={() => setDrawerOpen(false)} className="py-1 text-[15px] text-[var(--text-secondary)]">
              {t.navProjects}
            </a>
            <a href="#experience" onClick={() => setDrawerOpen(false)} className="py-1 text-[15px] text-[var(--text-secondary)]">
              {t.navExperience}
            </a>
            <a href="#certifications" onClick={() => setDrawerOpen(false)} className="py-1 text-[15px] text-[var(--text-secondary)]">
              {t.navCerts}
            </a>
            <a href="#contact" onClick={() => setDrawerOpen(false)} className="btn-base btn-primary w-full">
              {t.navContact}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
