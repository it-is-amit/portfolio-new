import localFont from "next/font/local";

/**
 * Self-hosted through next/font: the files are fingerprinted, Bricolage is preloaded from the HTML
 * (no HTML -> CSS -> font request chain), and size-adjusted fallbacks keep the swap from shifting text.
 * Latin subsets only, the same files @fontsource served for this English-only site.
 */
export const bricolage = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-bricolage",
  adjustFontFallback: "Arial",
});

/** Small labels only, so it is not preloaded: the inline CSS requests it as soon as it is used. */
export const plexMono = localFont({
  src: [
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-plex-mono",
  preload: false,
  adjustFontFallback: false,
  fallback: ["SFMono-Regular", "Consolas", "monospace"],
});
