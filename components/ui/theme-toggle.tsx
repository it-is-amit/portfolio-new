"use client";

import { useEffect, type MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { setTheme, syncThemeColor, useTheme } from "@/lib/theme";

type ThemeToggleProps = {
  className?: string;
};

/**
 * Sun / moon switch. The two icons cross-fade with a quarter turn (transform and opacity only), and the
 * page itself switches with a circular reveal from the button (lib/theme `setTheme`).
 */
export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const theme = useTheme();
  const dark = theme === "dark";

  // The browser toolbar colour follows the theme in use, also when it came from a saved choice.
  useEffect(() => syncThemeColor(theme), [theme]);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTheme(dark ? "light" : "dark", { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`group/theme relative grid size-8 shrink-0 place-items-center rounded-full text-[var(--graphite)] transition-colors duration-200 hover:bg-[var(--lavender-field)] hover:text-[var(--ultra-violet)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none dark:text-[#e2d4f7] dark:hover:bg-white/10 dark:hover:text-[#ffd36b] dark:focus-visible:outline-[var(--lavender-mist)] ${className}`}
    >
      <Sun
        className="absolute size-4 rotate-90 scale-50 opacity-0 transition-[rotate,scale,opacity] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none dark:rotate-0 dark:scale-100 dark:opacity-100"
        strokeWidth={2}
        aria-hidden="true"
      />
      <Moon
        className="absolute size-4 rotate-0 scale-100 opacity-100 transition-[rotate,scale,opacity] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none dark:-rotate-90 dark:scale-50 dark:opacity-0"
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  );
}
