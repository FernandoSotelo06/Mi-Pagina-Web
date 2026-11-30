"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { UI_COPY, type CopyMap } from "@/data/i18n";
import { PROFILE, type Locale } from "@/data/portfolio";

interface AppContextValue {
  locale: Locale;
  t: CopyMap;
  isSwappingLang: boolean;
  switchLanguage: () => void;
  toggleTheme: (originX?: number, originY?: number) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  copyEmail: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_EVENT = "app-lang-change";

function subscribeLang(callback: () => void) {
  const onCustom = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (e.key === "site-lang") callback();
  };
  window.addEventListener(LANG_EVENT, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(LANG_EVENT, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}

function getLangSnapshot(): Locale {
  try {
    return localStorage.getItem("site-lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

function getLangServerSnapshot(): Locale {
  return "es";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );
  const [isSwappingLang, setIsSwappingLang] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const meta = document.querySelector<HTMLMetaElement>(
          'meta[name="color-scheme"]'
        );
        if (meta) meta.content = e.newValue || "light dark";
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const switchLanguage = useCallback(() => {
    const next: Locale = locale === "es" ? "en" : "es";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const applyNext = () => {
      try {
        localStorage.setItem("site-lang", next);
      } catch {
        // Ignore
      }
      window.dispatchEvent(new Event(LANG_EVENT));
    };

    if (reduced) {
      applyNext();
      return;
    }

    setIsSwappingLang(true);
    window.setTimeout(() => {
      applyNext();
      setIsSwappingLang(false);
    }, 140);
  }, [locale]);

  const toggleTheme = useCallback((originX?: number, originY?: number) => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    const systemScheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {
      stored = null;
    }
    const currentRendered = stored || systemScheme;
    const target = currentRendered === "dark" ? "light" : "dark";

    const commitUpdate = () => {
      try {
        if (target === systemScheme) {
          localStorage.removeItem("color-scheme");
          if (meta) meta.content = "light dark";
        } else {
          localStorage.setItem("color-scheme", target);
          if (meta) meta.content = target;
        }
      } catch {
        if (meta) meta.content = target;
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const x = originX ?? window.innerWidth * 0.9;
    const y = originY ?? 36;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);
    document.documentElement.style.setProperty("--vt-r", `${maxRadius}px`);

    const docWithVT = document as Document & {
      startViewTransition?: (
        cbOrOpts: (() => void) | { update: () => void; types?: string[] }
      ) => { finished: Promise<void> };
    };

    if (!reduced && docWithVT.startViewTransition) {
      document.documentElement.classList.add("vt-no-css-transition");
      let transition: { finished: Promise<void> };
      try {
        transition = docWithVT.startViewTransition({
          update: commitUpdate,
          types: ["theme-switch"],
        });
      } catch {
        transition = docWithVT.startViewTransition(commitUpdate);
      }
      transition.finished.finally(() => {
        document.documentElement.classList.remove("vt-no-css-transition");
      });
      return;
    }

    document.documentElement.classList.add("theme-fade-active");
    commitUpdate();
    window.setTimeout(() => {
      document.documentElement.classList.remove("theme-fade-active");
    }, 420);
  }, []);

  const copyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    showToast(UI_COPY[locale].toastCopied);
  }, [locale, showToast]);

  return (
    <AppContext.Provider
      value={{
        locale,
        t: UI_COPY[locale],
        isSwappingLang,
        switchLanguage,
        toggleTheme,
        toastMessage,
        showToast,
        copyEmail,
      }}
    >
      <div
        className={
          isSwappingLang
            ? "opacity-50 transition-opacity duration-150"
            : "transition-opacity duration-200"
        }
      >
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
