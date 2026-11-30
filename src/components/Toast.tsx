"use client";

import { useApp } from "./AppProvider";

export function Toast() {
  const { toastMessage } = useApp();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed right-6 bottom-6 z-50 rounded-[var(--radius-control)] border border-[var(--accent-primary)] bg-[var(--bg-surface)] px-4 py-3 font-mono-tabular text-xs text-[var(--text-primary)] shadow-[0_12px_32px_-8px_var(--accent-glow)] transition-all duration-300 ${
        toastMessage ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      {toastMessage ?? ""}
    </div>
  );
}
