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
