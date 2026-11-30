"use client";

import React, { useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { useApp } from "./AppProvider";
import { Reveal } from "./Reveal";

interface FormStatus {
  type: "idle" | "success" | "error";
  text: string;
}

export function ContactSection() {
  const { locale, t, copyEmail } = useApp();
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: "idle", text: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const honeypot = String(data.get("company") ?? "").trim();
    if (honeypot.length > 0) {
      form.reset();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) {
      setStatus({
        type: "error",
        text:
          locale === "es"
            ? "Por favor ingresa tu nombre completo."
            : "Please enter your full name.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: "error",
        text:
          locale === "es"
            ? "Por favor ingresa un correo electrónico válido."
            : "Please enter a valid email address.",
      });
      return;
    }

    if (message.length < 8) {
      setStatus({
        type: "error",
        text:
          locale === "es"
            ? "El mensaje debe tener al menos 8 caracteres."
            : "Message must be at least 8 characters long.",
      });
      return;
    }

    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (web3Key) {
      setIsPending(true);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Nuevo mensaje en fsot.me de ${name}`,
            from_name: name,
            email,
            message,
          }),
        });
        const json = (await res.json()) as { success?: boolean };
        if (json.success) {
          form.reset();
          setStatus({
            type: "success",
            text:
              locale === "es"
                ? "Mensaje enviado correctamente. Te responderé pronto."
                : "Message sent successfully. I will get back to you soon.",
          });
        } else {
          throw new Error("submit-failed");
        }
      } catch {
        setStatus({
          type: "error",
          text:
            locale === "es"
              ? `No se pudo enviar automáticamente. Escríbeme a ${PROFILE.email}.`
              : `Could not send automatically. Please email ${PROFILE.email}.`,
        });
      } finally {
        setIsPending(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Contacto desde fsot.me — ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    form.reset();
    setStatus({
      type: "success",
      text:
        locale === "es"
          ? "Abriendo tu cliente de correo para enviar el mensaje..."
          : "Opening your email client to send the message...",
    });
  };

  return (
    <Reveal
      id="contact"
      className="mx-auto max-w-[1200px] border-t border-[var(--border-subtle)] px-6 py-[84px]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <span className="mb-2 block font-mono-tabular text-[13px] uppercase tracking-[0.08em] text-[var(--accent-primary)]">
            {t.contactEyebrow}
          </span>
          <h2 className="text-[34px] font-bold leading-tight sm:text-[36px]">
            {t.contactTitle}
          </h2>
          <p className="mt-2 max-w-[54ch] text-[17px] text-[var(--text-secondary)]">
            {t.contactSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              {PROFILE.email}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              GitHub: {PROFILE.githubUser}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[var(--radius-tag)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tabular text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              LinkedIn: {PROFILE.linkedinLabel}
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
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
              status.type === "error"
                ? "text-[var(--accent-primary)]"
                : "text-[var(--status-success)]"
            }`}
          >
            {status.text}
          </div>
        </form>
      </div>
    </Reveal>
  );
}
