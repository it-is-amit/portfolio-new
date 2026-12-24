import type { LiquidGlassBackdropInput, LiquidGlassBackdropPainter } from "apple-liquid-glass-webgl";

/*
 * Backdrops for the liquid-glass surfaces.
 *
 * Why not the library's default (`backdrop: "auto"`)? "auto" repaints the real page behind the glass,
 * and to do that it keeps a display list of the whole document: every inline-style change anywhere on
 * the page (which GSAP makes on every frame of every scroll animation) throws that list away, and the
 * next glass frame rebuilds it by reading the computed style of every element and measuring every word
 * of text. During scroll that ran on every frame and was the main cause of the site's lag.
 *
 * These backdrops never read the DOM: a soft gradient in the tone of the section behind the glass, or
 * (hero buttons) the hero's own shader canvas. The glass shader still renders its refraction, rim,
 * highlight and dispersion over them, so the surfaces look the same apart from page text no longer
 * showing through the dock.
 */

export type GlassBackdropTone = "light" | "dark";

/** Top and bottom colours of the backdrop gradient, matched to the page's light and night surfaces. */
const TONES: Record<GlassBackdropTone, readonly [string, string]> = {
  // --surface-warm into a faint lavender, like the light sections.
  light: ["#fbfaf8", "#efe8f9"],
  // The Tools & Tech / footer night gradient.
  dark: ["#1d1a2b", "#10141d"],
};

/** A painter that fills the glass's region with the gradient of the current tone (read on every paint). */
export function tonePainter(getTone: () => GlassBackdropTone): LiquidGlassBackdropPainter {
  return (context, region) => {
    const [top, bottom] = TONES[getTone()];
    const gradient = context.createLinearGradient(0, region.y, 0, region.y + region.height);
    gradient.addColorStop(0, top);
    gradient.addColorStop(1, bottom);
    context.fillStyle = gradient;
    context.fillRect(region.x, region.y, region.width, region.height);
  };
}

/** Light-section backdrop for glass buttons outside the hero. */
export const lightGlassBackdrop: LiquidGlassBackdropInput = tonePainter(() => "light");

/** The same sections in the dark theme. */
export const darkGlassBackdrop: LiquidGlassBackdropInput = tonePainter(() => "dark");

/**
 * Hero buttons: the card colour, the hero's animated shader canvas (the only thing behind them), and
 * the card's light wash at roughly the buttons' height.
 */
export const heroGlassBackdrop: LiquidGlassBackdropInput = [
  { color: "#e6dff3" },
  "[data-hero-card] > [data-shader-status] > canvas",
  { color: "rgba(230, 223, 243, 0.2)" },
];

/** Hero buttons in the dark theme: the dark card colour (see ExperienceStory) under the shader. */
export const heroGlassBackdropDark: LiquidGlassBackdropInput = [
  { color: "#1a1527" },
  "[data-hero-card] > [data-shader-status] > canvas",
  { color: "rgba(26, 21, 39, 0.2)" },
];
