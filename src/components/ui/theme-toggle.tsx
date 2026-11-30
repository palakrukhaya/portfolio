"use client";

import { CloudRain, Sun } from "lucide-react";
import { useEffect, useLayoutEffect } from "react";
import { THEME_STORAGE_KEY, applyTheme, readPreferredTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Stateless toggle: the icon is chosen by CSS (`dark:` variant), so server and
 * client markup are identical and there is no hydration mismatch.
 * Dark mode = "a rainy evening".
 */
export function ThemeToggle({ className }: { className?: string }) {
  // Re-apply after React's dev Strict Mode remount resets <html> attributes.
  useLayoutEffect(() => {
    applyTheme(readPreferredTheme(), false);
  }, []);

  // Follow OS changes until the user makes an explicit choice.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        /* ignore */
      }
      if (!stored) applyTheme(e.matches ? "light" : "dark", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next: Theme = current === "light" ? "dark" : "light";
    applyTheme(next, true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle between a sunny day and a rainy evening"
      title="Sunny day / rainy evening"
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:border-rose hover:text-foreground",
        className,
      )}
    >
      <Sun className="size-4 dark:hidden" aria-hidden />
      <CloudRain className="hidden size-4 dark:block" aria-hidden />
    </button>
  );
}
