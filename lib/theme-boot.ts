/*
 * Theme boot script (server-safe: no React). Runs inline in <head>, before the first paint, so a dark
 * visitor never sees a light flash: a saved choice wins, otherwise the system setting
 * (prefers-color-scheme). The runtime side (hook, toggle) is lib/theme.ts.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";
export const THEME_COLORS: Record<Theme, string> = { light: "#F1F5F9", dark: "#13111C" };

export const themeBootScript = `(function () {
  try {
    var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = saved === "light" || saved === "dark"
      ? saved
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;
