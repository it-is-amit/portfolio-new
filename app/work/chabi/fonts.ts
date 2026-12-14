import localFont from "next/font/local";

/** Inter, Chabi's typeface: only for the type specimen on this page, so it is not preloaded. */
export const inter = localFont({
  src: "../../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  preload: false,
  adjustFontFallback: "Arial",
});
