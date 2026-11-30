"use client";

import React, { useRef, useState } from "react";
import { ArrowDown, ArrowRight, Copy, Download, Flame } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useApp } from "./AppProvider";

export function HeroLab() {
  const { t, copyEmail } = useApp();
  const [pulseBoost, setPulseBoost] = useState(false);
  const floatBlobRef = useRef<HTMLDivElement>(null);

  const handleLampMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !floatBlobRef.current
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 70;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 110;
    floatBlobRef.current.style.animation = "none";
    floatBlobRef.current.style.transform = `translate(calc(-50% + ${x}px), ${y}px) scale(1.08)`;
  };

  const handleLampLeave = () => {
    if (!floatBlobRef.current) return;
    floatBlobRef.current.style.animation = "";
    floatBlobRef.current.style.transform = "";
  };

  const handleLampPulse = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPulseBoost(true);
    window.setTimeout(() => setPulseBoost(false), 650);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100svh-70px)] max-w-[1200px] flex-col justify-between px-6 py-8 lg:py-12">
      {/* SVG Gooey Filter for Crimson Lava Wax Physics */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="lava-gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="hero-depth-stage my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.18fr_0.92fr] lg:gap-12">
        <div>
          <div
            className="hero-enter mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-tabular text-xs text-[var(--text-secondary)]"
            style={{ "--enter-order": 0 } as React.CSSProperties}
          >
            <span
              className="status-dot h-2 w-2 rounded-full bg-[var(--status-success)] shadow-[0_0_10px_var(--status-success)]"
              aria-hidden="true"
            />
            <span>{t.heroBadge}</span>
          </div>

          <h1
            className="hero-enter mb-5 text-4xl font-bold leading-[1.06] sm:text-[54px]"
            style={{ "--enter-order": 1 } as React.CSSProperties}
          >
            <span>{t.heroTitlePrefix}</span>
            <span className="bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-hover)] bg-clip-text text-transparent">
              {t.heroTitleAccent}
            </span>
          </h1>

          <p
            className="hero-enter mb-7 max-w-[56ch] text-[17px] text-[var(--text-secondary)]"
            style={{ "--enter-order": 2 } as React.CSSProperties}
          >
            {t.heroBio}
          </p>

          <div
            className="hero-enter flex flex-wrap gap-3"
            style={{ "--enter-order": 3 } as React.CSSProperties}
          >
            <a href="#projects" className="btn-base btn-primary group">
              <span>{t.heroCtaProjects}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={PROFILE.cvUrl}
              download="SOTELO_FERNANDO_CV.pdf"
              className="btn-base btn-secondary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.heroCtaCv}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-base btn-secondary"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{t.heroCtaCopy}</span>
            </button>
          </div>
        </div>

        {/* Crimson Lava Lamp Centerpiece */}
        <div
          className="hero-enter"
          style={{ "--enter-order": 4 } as React.CSSProperties}
        >
          <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[0_24px_60px_-24px_var(--accent-glow)]">
            <div className="mb-3 flex items-center justify-between font-mono-tabular text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <Flame className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                {t.lavaTitle}
              </span>
              <span>37.8°C</span>
            </div>

            <div
              onPointerMove={handleLampMove}
              onPointerLeave={handleLampLeave}
              onClick={handleLampPulse}
              role="img"
              aria-label="Lámpara de lava interactiva roja"
              className="relative flex h-[286px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-card)-4px)] border border-[var(--border-subtle)] bg-[var(--lava-stage-bg)] px-4 py-4 transition-colors duration-300"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 80% 50% at 50% 95%, var(--accent-glow), transparent 72%)",
              }}
            >
              <div
                className="z-10 h-3.5 w-24 rounded-t-full border border-b-0 border-[var(--lava-glass-border)] shadow-sm"
                style={{ background: "var(--lava-metal-bg)" }}
              />

              <div
                className="relative h-[206px] w-[176px] overflow-hidden border border-[var(--lava-glass-border)] bg-[var(--lava-liquid-bg)] shadow-[inset_0_0_28px_var(--accent-glow)] transition-colors duration-300"
                style={{
                  borderRadius: "48% 48% 36% 36% / 22% 22% 18% 18%",
                }}
              >
                <div
                  className={`lava-heater-glow pointer-events-none absolute right-2 -bottom-4 left-2 h-16 rounded-full bg-[radial-gradient(circle,var(--accent-primary)_0%,var(--accent-glow)_45%,transparent_75%)] blur-md transition-transform duration-500 ${
                    pulseBoost ? "scale-125 opacity-100" : ""
                  }`}
                />

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ filter: "url(#lava-gooey)" }}
                  aria-hidden="true"
                >
                  <div className="absolute -bottom-5 left-1/2 h-14 w-[132px] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#B91C1C] via-[#EF4444] to-[#FB7185]" />
                  <div className="absolute -top-5 left-1/2 h-11 w-[108px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#DC2626] to-[#EF4444]" />

                  <div className="lava-blob-1 absolute bottom-2 left-1/2 h-14 w-14 rounded-full bg-gradient-to-br from-[#F87171] via-[#EF4444] to-[#B91C1C]" />
                  <div className="lava-blob-2 absolute bottom-4 left-[42%] h-12 w-12 rounded-full bg-gradient-to-br from-[#FB7185] via-[#EF4444] to-[#991B1B]" />
                  <div
                    ref={floatBlobRef}
                    className="lava-blob-3 absolute top-1/2 left-1/2 h-11 w-11 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#FCA5A5] via-[#EF4444] to-[#DC2626] transition-transform duration-300"
                  />
                  <div className="lava-blob-4 absolute bottom-6 left-[58%] h-9 w-9 rounded-full bg-gradient-to-br from-[#F87171] to-[#DC2626]" />
                  <div className="lava-blob-5 absolute bottom-1 left-[48%] h-10 w-10 rounded-full bg-gradient-to-br from-[#EF4444] to-[#B91C1C]" />
                </div>

                <div
                  className="pointer-events-none absolute top-4 bottom-4 left-3.5 w-3 rounded-full blur-[1px]"
                  style={{ background: "var(--lava-streak-bg)" }}
                  aria-hidden="true"
                />
              </div>

              <div
                className="z-10 flex h-8 w-28 flex-col items-center justify-center rounded-b-2xl border border-t-0 border-[var(--lava-glass-border)] shadow-lg"
                style={{ background: "var(--lava-metal-bg)" }}
              >
                <div
                  className={`h-1 w-14 rounded-full bg-[var(--accent-primary)] transition-all duration-500 ${
                    pulseBoost
                      ? "shadow-[0_0_16px_4px_#EF4444] brightness-150"
                      : "shadow-[0_0_10px_1px_#EF4444]"
                  }`}
                />
              </div>

              <span className="mt-2 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                {t.lavaHint}
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-center transition-colors hover:border-[var(--accent-primary)]">
              <span className="block font-mono-tabular text-[13px] font-bold text-[var(--text-primary)]">
                2022 — 2026
              </span>
              <span className="block text-[11px] text-[var(--text-muted)]">
                {t.snapEdu}
              </span>
            </div>
            <div className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-center transition-colors hover:border-[var(--accent-primary)]">
              <span className="block font-mono-tabular text-[13px] font-bold text-[var(--text-primary)]">
                C1
              </span>
              <span className="block text-[11px] text-[var(--text-muted)]">
                {t.snapLang}
              </span>
            </div>
            <div className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-center transition-colors hover:border-[var(--accent-primary)]">
              <span className="block font-mono-tabular text-[13px] font-bold text-[var(--text-primary)]">
                IBM
              </span>
              <span className="block text-[11px] text-[var(--text-muted)]">
                {t.snapCert}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Viewport Scroll-Down Cue */}
      <div className="hero-scroll-cue mt-6 flex justify-center">
        <a
          href="#skills"
          className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono-tabular text-xs text-[var(--text-secondary)] transition-all hover:translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
        >
          <span
            aria-hidden="true"
            className="flex h-5 w-3.5 justify-center rounded-full border border-current pt-1"
          >
            <span className="scroll-wheel-dot h-1.5 w-0.5 rounded-full bg-current" />
          </span>
          <span>{t.heroScroll}</span>
          <ArrowDown className="scroll-down-icon h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
