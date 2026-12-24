"use client";

import { useEffect, useRef } from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import type {
  LiquidGlass as LiquidGlassSurface,
  LiquidGlassBackdropInput,
  LiquidGlassMaterial,
} from "apple-liquid-glass-webgl";
import { darkGlassBackdrop, lightGlassBackdrop } from "@/lib/glass-backdrop";
import { useTheme } from "@/lib/theme";
import { queueIdleTask, whenEngaged, whenIntroDone, whenNearViewport } from "@/lib/idle";

type GlassButtonBaseProps = {
  children: ReactNode;
  className?: string;
  /** Glass tint. Defaults to the page theme (light sections are night-toned in the dark theme). */
  tone?: "light" | "dark";
  variant?: "primary" | "secondary";
  size?: "default" | "compact";
  /**
   * For buttons over an animated canvas (the hero shader): repaint the refracted backdrop this many
   * times per second instead of every frame. The shader drifts slowly, so ~10 fps looks identical
   * and costs a sixth of the work. Repaints pause while the canvas inside the closest
   * `[data-glass-host]` is paused (`data-paused="true"`), the button is off-screen, or the tab is hidden.
   */
  liveFps?: number;
  /**
   * What the glass refracts. Never the library's DOM-reading `"auto"` (see lib/glass-backdrop):
   * defaults to the section gradient of the current theme; the hero passes its shader canvas.
   */
  backdrop?: LiquidGlassBackdropInput;
  /**
   * `false`: keep the styled CSS glass surface and never start WebGL. For buttons over a plain
   * background, where refraction has nothing to bend: saves a WebGL context, a shader compile and
   * repaints on scroll.
   */
  liquid?: boolean;
};

type GlassButtonLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof GlassButtonBaseProps | "href"
> & { href: string };

type GlassButtonNativeProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  keyof GlassButtonBaseProps
>;

type GlassButtonProps = GlassButtonBaseProps &
  (GlassButtonLinkProps | GlassButtonNativeProps);

// body / absorption lowered so a slightly-off backdrop capture can't turn the button gray.
const glassButtonMaterial = {
  refraction: 64,
  edgeReach: 0.25,
  edgeWidth: 0.16,
  dispersion: 1.15,
  frost: 0,
  backdropBlur: 0,
  body: 0.25, // was 0.43
  absorption: 0.06, // was 0.16
  tint: 0.05,
  rim: 0.86,
  reflection: 0.8,
  highlight: 0.92,
  lightAngle: 132,
  echo: 0.36,
  hairline: 0.88,
  hairWidth: 0.34,
} satisfies Partial<LiquidGlassMaterial>;

export function GlassButton({
  children,
  className = "",
  tone: toneProp,
  variant = "primary",
  size = "default",
  liveFps,
  backdrop: backdropProp,
  liquid = true,
  ...elementProps
}: GlassButtonProps) {
  const theme = useTheme();
  const tone = toneProp ?? theme;
  const backdrop = backdropProp ?? (theme === "dark" ? darkGlassBackdrop : lightGlassBackdrop);
  const surfaceRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = surfaceRef.current;
    if (!element || !liquid) return;

    let mounted = true;
    let glass: LiquidGlassSurface | null = null;
    let refreshTimer: number | undefined;
    let visibilityObserver: IntersectionObserver | null = null;

    // Throttled repaint for buttons over an animated canvas (see `liveFps`).
    const startThrottledRefresh = (surface: LiquidGlassSurface, fps: number) => {
      const host = element.closest<HTMLElement>("[data-glass-host]");
      let inView = true;
      visibilityObserver = new IntersectionObserver(([entry]) => {
        inView = Boolean(entry?.isIntersecting);
      });
      visibilityObserver.observe(element);
      const tick = () => {
        refreshTimer = window.setTimeout(tick, 1000 / fps);
        if (!mounted || document.hidden || !inView || surface.mode !== "webgl") return;
        if (host?.querySelector("canvas[data-paused='true']")) return;
        // `refresh({ backdrop: false })` (runtime API, not in the typings) only marks the backdrop
        // dirty; a bare refresh() would also re-resolve layers and observers.
        (surface.refresh as (options?: { backdrop?: boolean }) => unknown).call(surface, { backdrop: false });
      };
      refreshTimer = window.setTimeout(tick, 1000 / fps);
    };

    // The glass is decoration over a styled fallback, so it starts after the intro, on the first
    // interaction (or a few idle seconds later), once the button is near the screen, one surface per
    // idle period: never in the busy first seconds of the page.
    const initialize = async () => {
      try {
        await whenIntroDone();
        await whenEngaged();
        await whenNearViewport(element);
        if (!mounted) return;
        await queueIdleTask(async () => {
          if (!mounted || !element.isConnected) return;
          const { LiquidGlass } = await import("apple-liquid-glass-webgl");
          if (!mounted || !element.isConnected) return;

          element.classList.remove("glass-button__surface--fallback");
          glass = new LiquidGlass(element, {
            backdrop,
            tint: 0.52,
            tintTone: tone === "dark" ? "dark" : "light",
            frost: 0,
            material: glassButtonMaterial,
            // Default: LiquidGlass' auto mode, which keeps sampling a canvas behind the lens every frame.
            ...(liveFps ? { live: false } : {}),
            maxDpr: 1.5,
            bleed: 14,
            zIndex: -1,
            respectReducedTransparency: true,
            fallback: (surface) =>
              surface.classList.add("glass-button__surface--fallback"),
          });

          // Wait for the first frame before the next queued surface starts (capped, so one slow
          // surface never holds the others back).
          const surface = glass;
          const readySurface = await Promise.race([
            surface.ready,
            new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 1500)),
          ]);
          if (!mounted) return;
          if (readySurface && readySurface.mode !== "webgl") {
            element.classList.add("glass-button__surface--fallback");
          } else if (liveFps) {
            startThrottledRefresh(surface, liveFps);
          }
        });
      } catch {
        if (mounted) {
          element.dataset.liquidGlass = "fallback";
          element.classList.add("glass-button__surface--fallback");
        }
      }
    };

    void initialize();

    return () => {
      mounted = false;
      window.clearTimeout(refreshTimer);
      visibilityObserver?.disconnect();
      glass?.destroy();
    };
  }, [tone, liveFps, backdrop, liquid]);

  const controlClassName = `glass-button ${className}`.trim();
  const surface = (
    <span
      className="glass-button__surface [&>canvas]:animate-glass-in motion-reduce:[&>canvas]:animate-none"
      data-glass-button-surface
      ref={surfaceRef}
      aria-hidden="true"
    />
  );
  const content = <span className="glass-button__content">{children}</span>;
  const glassAttributes = {
    "data-glass-tone": tone,
    "data-glass-variant": variant,
    "data-glass-size": size,
  } as const;

  if ("href" in elementProps) {
    const { href, ...linkProps } = elementProps;
    return (
      <a
        {...linkProps}
        href={href}
        className={controlClassName}
        {...glassAttributes}
      >
        {surface}
        {content}
      </a>
    );
  }

  const buttonProps = elementProps as GlassButtonNativeProps;
  return (
    <button
      {...buttonProps}
      type={buttonProps.type ?? "button"}
      className={controlClassName}
      {...glassAttributes}
    >
      {surface}
      {content}
    </button>
  );
}
