"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Home, Layers, Mail, PanelsTopLeft, Route, Sparkles } from "lucide-react";
import type { LiquidGlass as LiquidGlassSurface, LiquidGlassMaterial } from "apple-liquid-glass-webgl";
import { navigation } from "@/data/profile";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { useLenis } from "@/components/SmoothScrollProvider";
import { tonePainter } from "@/lib/glass-backdrop";
import { useTheme } from "@/lib/theme";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { queueIdleTask, whenEngaged, whenIntroDone } from "@/lib/idle";

const icons = {
  hero: Home,
  "what-i-do": PanelsTopLeft,
  skills: Sparkles,
  journey: Route,
  work: Layers,
  // gallery: Images, (Selected Work is switched off for now; see components/HomeExperience.tsx)
  contact: Mail,
} as const;

const targetId = (id: (typeof navigation)[number]["id"]) => id === "hero" ? "experience-story" : id;
const scrollEase = (time: number) => 1 - Math.pow(1 - time, 4);
/** Minimum time between active-section / dock-tone checks while scrolling. */
const SCROLL_CHECK_MS = 100;

const dockGlassMaterial = {
  refraction: 104,
  edgeReach: 0.24,
  edgeWidth: 0.16,
  dispersion: 1.45,
  frost: 0,
  backdropBlur: 0,
  body: 0.46,
  absorption: 0.18,
  tint: 0.04,
  rim: 0.86,
  reflection: 0.72,
  highlight: 0.92,
  lightAngle: 132,
  echo: 0.4,
  hairline: 0.88,
  hairWidth: 0.38,
} satisfies Partial<LiquidGlassMaterial>;

export function SectionDock() {
  const [activeId, setActiveId] = useState<(typeof navigation)[number]["id"]>("hero");
  const [darkBackdrop, setDarkBackdrop] = useState(false);
  const [heroDockBackdrop, setHeroDockBackdrop] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();
  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const glassRef = useRef<LiquidGlassSurface | null>(null);
  // The dark theme has no light sections, so the dock keeps its dark glass everywhere there.
  const theme = useTheme();
  const dockDark = darkBackdrop || theme === "dark";
  const darkBackdropRef = useRef(dockDark);

  useEffect(() => {
    let mounted = true;
    let surface: LiquidGlassSurface | null = null;
    let glassElement: HTMLElement | null = null;

    const mountGlass = async () => {
      glassElement = navRef.current?.querySelector<HTMLElement>("[data-dock-glass]") ?? null;
      if (!glassElement) return;

      try {
        // Decoration over a solid fallback: start it after the intro and the first interaction (or a
        // few idle seconds), in an idle period (see lib/idle).
        await whenIntroDone();
        await whenEngaged();
        surface = await queueIdleTask(async () => {
          const { LiquidGlass } = await import("apple-liquid-glass-webgl");
          if (!mounted || !glassElement) return null;
          return new LiquidGlass(glassElement, {
            // A gradient in the tone of the section behind the dock, never the DOM-reading "auto"
            // (see lib/glass-backdrop): the dock sits over every scroll animation on the page.
            backdrop: tonePainter(() => (darkBackdropRef.current ? "dark" : "light")),
            tint: 0.72,
            tintTone: darkBackdropRef.current ? "dark" : "light",
            frost: 0,
            material: dockGlassMaterial,
            live: false,
            maxDpr: 2,
            bleed: 44,
            zIndex: -1,
            respectReducedTransparency: true,
            // Keep the non-WebGL surface in sync with the same light/dark theme.
            fallback: (element) => element.classList.add("section-dock__surface--fallback"),
          });
        });
        if (!surface) return;
        if (!mounted) {
          surface.destroy();
          return;
        }
        glassRef.current = surface;

        const readySurface = await surface.ready;
        if (mounted) navRef.current?.setAttribute("data-glass-state", readySurface.mode);
      } catch (error) {
        if (mounted) {
          glassElement?.setAttribute("data-liquid-glass", "fallback");
          glassElement?.classList.add("section-dock__surface--fallback");
          console.warn("Liquid glass dock could not be initialized; using its accessible solid fallback.", error);
        }
      }
    };

    void mountGlass();
    return () => {
      mounted = false;
      surface?.destroy();
      glassRef.current = null;
    };
  }, []);

  useEffect(() => {
    darkBackdropRef.current = dockDark;
    const surface = glassRef.current;
    if (!surface) return;
    surface.update({ tintTone: dockDark ? "dark" : "light" });
    // Repaint the backdrop gradient in the new tone.
    surface.refresh();
  }, [dockDark]);

  useEffect(() => {
    const sections = navigation
      .map((item) => ({ item, element: document.getElementById(targetId(item.id)) }))
      .filter((entry): entry is { item: (typeof navigation)[number]; element: HTMLElement } => Boolean(entry.element));
    if (!sections.length) return;

    const updateActiveSection = () => {
      const readingLine = window.innerHeight * 0.48;
      let nextActive = sections[0].item.id;
      for (const { item, element } of sections) {
        if (element.getBoundingClientRect().top <= readingLine) nextActive = item.id;
        else break;
      }
      setActiveId((current) => current === nextActive ? current : nextActive);

      const dock = navRef.current;
      if (dock) {
        const box = dock.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const backdropElement = document.elementsFromPoint(x, y).find((element) => !dock.contains(element));
        const darkSelector = ".section-skills, .section-work, .section-gallery__stage, .site-footer, .cap[data-tone='dark']";
        const darkSurface = Boolean(backdropElement?.closest(darkSelector));
        // The site scrollbar (see scrollbarClassName in app/layout.tsx) matches the surface beside it, mid-screen.
        const besideScrollbar = document.elementFromPoint(window.innerWidth - 24, window.innerHeight / 2);
        const themeDark = document.documentElement.dataset.theme === "dark";
        const scrollTone = themeDark || besideScrollbar?.closest(darkSelector) ? "dark" : "light";
        const root = document.documentElement;
        if (root.dataset.scrollTone !== scrollTone) {
          root.dataset.scrollTone = scrollTone;
          // Chromium doesn't restyle the page's ::-webkit-scrollbar when <html> attributes change; a
          // same-frame overflow toggle rebuilds it (no visible change: it's restored before paint).
          const overflow = root.style.overflowY;
          root.style.overflowY = "hidden";
          void root.offsetWidth;
          root.style.overflowY = overflow;
        }
        // Selected Work (switched off for now) also turned the dock dark while its stage was active:
        // const selectedWorkIsActive = !reducedMotion && nextActive === "gallery";
        const atLightHeroTop = nextActive === "hero" && window.scrollY <= 1;
        const showHeroDockBackdrop = nextActive === "hero";
        setHeroDockBackdrop((current) => current === showHeroDockBackdrop ? current : showHeroDockBackdrop);
        const dark = !atLightHeroTop && darkSurface;
        setDarkBackdrop((current) => current === dark ? current : dark);
      }
    };

    // Measuring every section and hit-testing under the dock reads layout, so it runs at most ~10 times
    // a second while scrolling (plus once after the last scroll event), and just after a frame has
    // rendered (rAF, then a task): layout is clean then, so the reads are cheap instead of forcing the
    // style + layout pass that GSAP's writes for that frame have queued up.
    let frame = 0;
    let timer = 0;
    let lastRun = 0;
    const run = () => {
      timer = 0;
      lastRun = performance.now();
      updateActiveSection();
    };
    const afterNextFrame = () => {
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        timer = window.setTimeout(run, 0);
      });
    };
    const onScroll = () => {
      if (frame || timer) return;
      const wait = SCROLL_CHECK_MS - (performance.now() - lastRun);
      if (wait <= 0) afterNextFrame();
      else timer = window.setTimeout(() => {
        timer = 0;
        afterNextFrame();
      }, wait);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [reducedMotion, theme]);

  // Active pill: one element that glides to the active icon (CSS transition on transform/size).
  // Measured only when the active section changes or the dock resizes, never on scroll.
  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>(`[data-dock-link="${activeId}"]`);
      if (!link) return;
      const inset = 4;
      pill.style.width = `${link.offsetWidth - inset * 2}px`;
      pill.style.height = `${link.offsetHeight - inset * 2}px`;
      pill.style.transform = `translate3d(${link.offsetLeft + inset}px, ${link.offsetTop + inset}px, 0)`;
    };
    place();
    // First placement jumps into position; later moves animate.
    let frame = 0;
    if (!pill.hasAttribute("data-ready")) {
      frame = window.requestAnimationFrame(() => {
        pill.setAttribute("data-ready", "");
      });
    }
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    resizeObserver?.observe(nav);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
    };
  }, [activeId]);

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, id: (typeof navigation)[number]["id"]) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(targetId(id));
    if (!target) return;

    event.preventDefault();
    const hash = `#${id}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);

    if (lenis) {
      lenis.scrollTo(target, {
        duration: reducedMotion ? 0 : 1.15,
        immediate: reducedMotion,
        easing: scrollEase,
        offset: 0,
      });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[150] flex justify-center px-3 pb-[max(14px,env(safe-area-inset-bottom))] sm:px-4">
      {/* The glass bar holds two segments: the section links (the <nav>), then, after a divider, the theme switch. */}
      <div
        ref={navRef}
        className="section-dock pointer-events-auto relative isolate flex max-w-full animate-dock-in items-center gap-1 rounded-full p-1.5 motion-reduce:animate-dock-fade sm:gap-1.5 sm:p-2 max-[400px]:gap-0.5 max-[400px]:p-1"
        data-dock-tone={dockDark ? "dark" : "light"}
      >
        <span
          className={`section-dock__hero-backdrop${heroDockBackdrop ? " section-dock__hero-backdrop--visible" : ""}`}
          aria-hidden="true"
        />
        <span className="section-dock__surface pointer-events-none absolute inset-0 rounded-full [&>canvas]:animate-glass-in motion-reduce:[&>canvas]:animate-none" data-dock-glass aria-hidden="true" />
        {/* Before the links, so the icons paint above it. Position and size are set by the effect above. */}
        <span
          className="section-dock__active pointer-events-none absolute top-0 left-0 rounded-full motion-safe:data-ready:[transition:transform_380ms_var(--ease-out),width_380ms_var(--ease-out),height_380ms_var(--ease-out),background-color_280ms_ease,box-shadow_280ms_ease] motion-reduce:transition-none"
          ref={pillRef}
          aria-hidden="true"
        />
        <nav aria-label="Explore portfolio sections" className="flex items-center gap-1 sm:gap-1.5 max-[400px]:gap-0.5">
          {navigation.map((item) => {
            const Icon = icons[item.id];
            const active = activeId === item.id;
            return (
              <a
                className="section-dock__link group relative grid size-11 shrink-0 place-items-center rounded-full text-[var(--dock-icon-color)] outline-none [transition:color_300ms_ease,scale_220ms_var(--ease-spring)] active:scale-[0.93] motion-reduce:transition-none motion-reduce:active:scale-100 hover:text-[var(--dock-icon-hover)] focus-visible:z-10 focus-visible:text-[var(--dock-icon-hover)] focus-visible:ring-2 focus-visible:ring-[var(--dock-icon-hover)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dock-focus-offset)] active:text-[var(--dock-icon-active)] sm:size-12 max-[400px]:size-10 max-[360px]:size-[38px]"
                href={`#${item.id}`}
                key={item.id}
                data-dock-link={item.id}
                aria-label={item.label}
                aria-current={active ? "location" : undefined}
                title={item.label}
                onClick={(event) => handleNavigation(event, item.id)}
              >
                <span className="section-dock__hover absolute inset-0 rounded-full" aria-hidden="true" />
                <Icon className="relative z-[1]" size={19} strokeWidth={active ? 2.15 : 1.8} aria-hidden="true" />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[var(--midnight-ink)] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-white opacity-0 shadow-sm transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                  {item.label}
                </span>
                {active && <span className="section-dock__indicator absolute -bottom-0.5 z-[1] size-1 rounded-full" aria-hidden="true" />}
              </a>
            );
          })}
        </nav>
        <span className="section-dock__divider mx-1 h-7 w-px shrink-0 sm:mx-1.5 max-[360px]:mx-0.5" aria-hidden="true" />
        <ThemeToggle
          className="section-dock__link section-dock__theme group size-11 rounded-full outline-none [transition:color_300ms_ease,scale_220ms_var(--ease-spring)] active:scale-[0.93] motion-reduce:transition-none motion-reduce:active:scale-100 hover:text-[var(--dock-icon-hover)] focus-visible:z-10 focus-visible:text-[var(--dock-icon-hover)] focus-visible:ring-2 focus-visible:ring-[var(--dock-icon-hover)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dock-focus-offset)] sm:size-12 max-[400px]:size-10 max-[360px]:size-[38px]"
          iconSize={18}
        >
          <span className="section-dock__hover absolute inset-0 rounded-full" aria-hidden="true" />
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[var(--midnight-ink)] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-white opacity-0 shadow-sm transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none" aria-hidden="true">
            {theme === "dark" ? "Light theme" : "Dark theme"}
          </span>
        </ThemeToggle>
      </div>
    </div>
  );
}
