"use client";

import { useSyncExternalStore } from "react";
import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from "@/lib/theme-boot";

export type { Theme };

/*
 * Light / dark theme for the home page and the 404 page.
 *
 * - The choice lives in `data-theme` on <html>. `themeBootScript` (lib/theme-boot) sets it before the
 *   first paint: a saved choice wins, otherwise the system setting (prefers-color-scheme).
 * - Styling: Tailwind's `dark:` variant (declared in globals.css for `[data-theme=dark]`) plus a few
 *   scoped token overrides there. Only `.portfolio-shell` (home) and `.site-404` read them, so the case
 *   study pages keep their own fixed palettes whatever the theme is.
 * - Components that need the theme in JS (glass tint, dock tone) read it with `useTheme()`.
 */

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (!observer && typeof MutationObserver !== "undefined") {
    observer = new MutationObserver(() => listeners.forEach((listener) => listener()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  return () => {
    listeners.delete(onChange);
    if (!listeners.size) {
      observer?.disconnect();
      observer = null;
    }
  };
}

/** The current theme. "light" during server render and hydration, then the real value. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "light");
}

/** Point the browser toolbar colour (<meta name="theme-color">) at the theme in use. */
export function syncThemeColor(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = THEME_COLORS[theme];
  });
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  syncThemeColor(theme);
}

/**
 * Switch theme and remember it. With motion allowed (and View Transitions supported), the new theme is
 * revealed as a circle growing from `origin` (the toggle button): the browser snapshots the two states
 * once and animates one clip-path, so nothing on the page transitions colour element by element.
 */
export function setTheme(theme: Theme, origin?: { x: number; y: number }) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode / storage disabled: the choice still applies for this visit.
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (update: () => void) => { ready: Promise<void> } };
  if (reduce || !origin || typeof doc.startViewTransition !== "function") {
    applyTheme(theme);
    return;
  }

  const transition = doc.startViewTransition(() => applyTheme(theme));
  const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => undefined);
}
