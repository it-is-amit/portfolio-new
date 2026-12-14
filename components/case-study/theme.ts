import type { CSSProperties } from "react";

/**
 * A case study's palette, taken from that project's own design system. Set on the page's root element;
 * every component in components/case-study reads only these variables, so each case study looks like its
 * project while the site's typography, spacing and notch stay the same.
 */
export type CaseTheme = {
  /** Page background and the deepest tone. */
  bg: string;
  deep: string;
  /** Cards and raised surfaces. */
  surface: string;
  surfaceRaised: string;
  /** Brand colours: primary, a bright secondary, and the accent used for highlights. */
  primary: string;
  secondary: string;
  accent: string;
  /** Text on the page background. */
  ink: string;
  muted: string;
  line: string;
};

export function caseThemeStyle(theme: CaseTheme): CSSProperties {
  return {
    "--case-bg": theme.bg,
    "--case-deep": theme.deep,
    "--case-surface": theme.surface,
    "--case-surface-raised": theme.surfaceRaised,
    "--case-primary": theme.primary,
    "--case-secondary": theme.secondary,
    "--case-accent": theme.accent,
    "--case-ink": theme.ink,
    "--case-muted": theme.muted,
    "--case-line": theme.line,
  } as CSSProperties;
}

/**
 * The site's own palette as a case theme (violet on ink), for case studies that stay in the site theme,
 * like the company websites and OCEMS: the shared case-study components read these variables.
 */
export const siteCaseTheme: CaseTheme = {
  bg: "#171521",
  deep: "#10151e",
  surface: "#231d33",
  surfaceRaised: "#2c2440",
  primary: "#862fe7",
  secondary: "#bd8ff0",
  accent: "#ad6df4",
  ink: "#FFFFFF",
  muted: "rgba(255, 255, 255, 0.7)",
  line: "rgba(255, 255, 255, 0.1)",
};
