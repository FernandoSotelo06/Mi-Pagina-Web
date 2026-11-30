"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContactAction,
  type ContactActionState,
} from "@/app/actions/contact";
import { PROFILE } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { Reveal } from "./Reveal";

const INITIAL_STATE: ContactActionState = {
  status: "idle",
  message: { es: "", en: "" },
};

export function ContactSection() {
  const { locale, t, copyEmail } = useApp();
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    INITIAL_STATE
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  const statusText = state.message[locale];

  return (
    <Reveal
      id="contact"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-subtle)] px-6 py-[84px]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <span className="mb-2 block font-mono-tabular text-xs uppercase tracking-[0.08em] text-[var(--accent-primary)]">
            {t.contactEyebrow}
          </span>
          <h2 className="text-[32px] font-bold leading-tight sm:text-[34px]">
            {t.contactTitle}
          </h2>
          <p className="mt-2 max-w-[54ch] text-[var(--text-secondary)]">
            {t.contactSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              {PROFILE.email}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              GitHub: {PROFILE.githubUser}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              LinkedIn: {PROFILE.linkedinLabel}
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          action={formAction}
          aria-labelledby="contact-form-heading"
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <h3
            id="contact-form-heading"
            style={{
              position: "absolute",
              clipPath: "inset(50%)",
              overflow: "hidden",
              width: "1px",
              height: "1px",
            }}
          >
            {t.contactTitle}
          </h3>

          {/* Honeypot field for spam protection */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            className="hidden"
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="text-sm font-medium">
              {t.formName}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              placeholder={t.formNamePlaceholder}
              className="field-input"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="text-sm font-medium">
              {t.formEmail}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              placeholder={t.formEmailPlaceholder}
              className="field-input"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="text-sm font-medium">
              {t.formMsg}
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={8}
              placeholder={t.formMsgPlaceholder}
              className="field-input min-h-[120px] resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="btn-base btn-primary disabled:opacity-70"
          >
            {isPending ? t.formSending : t.formSubmit}
          </button>

          <div
            role="status"
            aria-live="polite"
            className={`min-h-[20px] text-[13px] ${
              state.status === "error"
                ? "text-[var(--accent-primary)]"
                : "text-[var(--status-success)]"
            }`}
          >
            {statusText}
          </div>
        </form>
      </div>
    </Reveal>
  );
}
