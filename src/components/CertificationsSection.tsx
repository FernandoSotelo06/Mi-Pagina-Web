"use client";

import { Award, BookOpen, Languages } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

function CertIcon({ icon }: { icon: CertificationItem["icon"] }) {
  switch (icon) {
    case "award":
      return <Award className="h-5 w-5" aria-hidden="true" />;
    case "book":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case "languages":
      return <Languages className="h-5 w-5" aria-hidden="true" />;
  }
}

export function CertificationsSection() {
  const { locale, t } = useApp();

  return (
    <Reveal
      id="certifications"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-subtle)] px-6 py-[84px]"
    >
      <div className="mb-9">
        <span className="mb-2 block font-mono-tabular text-xs uppercase tracking-[0.08em] text-[var(--accent-primary)]">
          {t.certEyebrow}
        </span>
        <h2 className="text-[32px] font-bold leading-tight sm:text-[34px]">
          {t.certTitle}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <SpotlightCard key={cert.id}>
            <div className="mb-4 inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
              <CertIcon icon={cert.icon} />
            </div>
            <h3 className="text-lg font-semibold">{cert.title[locale]}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {cert.description[locale]}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </Reveal>
  );
}
