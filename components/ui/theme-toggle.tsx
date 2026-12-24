"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { setTheme, syncThemeColor, useTheme } from "@/lib/theme";

type ThemeToggleProps = {
  /** The button's look (size, colours, hover); the docks style it like their own buttons. */
  className?: string;
  /** Icon size in px. */
  iconSize?: number;
  /** Extra content inside the button, e.g. a dock tooltip or hover layer. */
  children?: ReactNode;
};

/**
 * Sun / moon switch. The icon pair follows `data-theme` through `dark:` classes, so it is right from
 * the first paint; the two icons cross-fade with a quarter turn (transform and opacity only). The page
 * itself switches with a circular reveal from the button (lib/theme `setTheme`).
 */
export function ThemeToggle({ className = "", iconSize = 18, children }: ThemeToggleProps) {
  const theme = useTheme();
  const dark = theme === "dark";

  // The browser toolbar colour follows the theme in use, also when it came from a saved choice.
  useEffect(() => syncThemeColor(theme), [theme]);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTheme(dark ? "light" : "dark", { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  const icon = "absolute transition-[rotate,scale,opacity] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative grid shrink-0 place-items-center ${className}`}
    >
      {children}
      <span className="relative z-[1] grid place-items-center" style={{ width: iconSize, height: iconSize }} aria-hidden="true">
        <Sun className={`${icon} rotate-90 scale-50 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100`} size={iconSize} strokeWidth={1.9} />
        <Moon className={`${icon} rotate-0 scale-100 opacity-100 dark:-rotate-90 dark:scale-50 dark:opacity-0`} size={iconSize} strokeWidth={1.9} />
      </span>
    </button>
  );
}

