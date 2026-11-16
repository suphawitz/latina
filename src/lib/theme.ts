"use client";

import { useCallback, useEffect, useState } from "react";

export const THEME_EVENT = "latina-dev:theme";
export const THEME_KEY = "latina-dev:theme";

export type Theme = "light" | "dark";

export function readStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

export function systemTheme(): Theme {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-idept-theme", theme);
  document.documentElement.style.colorScheme = theme;
}

export function initialTheme(): Theme {
  return readStoredTheme() ?? systemTheme();
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  // Keep the html attribute in sync with state on mount (head bootstrap
  // script normally wins the race; this covers standalone mounts).
  useEffect(() => {
    applyTheme(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onEvent = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener(THEME_EVENT, onEvent);
    return () => window.removeEventListener(THEME_EVENT, onEvent);
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode */
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  }, [theme]);

  return { theme, toggle };
}
