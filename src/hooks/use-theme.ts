import { useState, useEffect, useCallback } from "react";

type Theme = "dark" | "light";

/** Only an explicit toggle is saved, so visitors who never chose start in light mode. */
const STORAGE_KEY = "portai-theme-choice";
export const DEFAULT_THEME: Theme = "light";

export function readSavedTheme(): Theme {
  if (typeof window === "undefined") return DEFAULT_THEME;
  return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : DEFAULT_THEME;
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(readSavedTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return { theme, toggle, isDark: theme === "dark" };
}
