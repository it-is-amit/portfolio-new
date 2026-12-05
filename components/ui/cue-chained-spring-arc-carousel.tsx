"use client";

/**
 * Chained Spring Arc Carousel
 * Adapted from Cue Foundations "Chained Spring Arc Carousel" (cue063, https://cuedesign.space/component/cue063).
 *
 * Cards sit on the rim of a large wheel whose pivot is below the stage. When the active card changes,
 * the last card springs to its new angle and every other card springs after its neighbour, so the change
 * ripples along the arc like a plucked string. On first view the stacked cards rise and fan out.
 *
 * Size hooks (CSS variables on the root, overridable from the parent): --card-w (card height follows),
 * --arc-lift (gap between the stage bottom and the centred card's bottom edge) and --arc-r (wheel radius;
 * measured and set from JS, the CSS value only covers the first paint).
 *
 * Changes from the original, for this site:
 * - Controlled: the parent passes `activeIndex` (the home page drives it from scroll position), instead of
 *   the original's window-wide wheel listener, which would hijack page scrolling and fight Lenis.
 * - The rAF loop runs only while the stage is on screen and the cards are still moving; it stops once
 *   settled. Physics uses a fixed 60 Hz step, so springs feel the same on 60 and 120 Hz screens.
 * - Responsive: the wheel radius and the gap between cards are measured from the stage and card size.
 * - No inline <style>, remote images or fixed full-screen layout: Tailwind classes, cards come from children.
 * - Reduced motion: no intro and no springs, cards are placed directly.
 * Transforms only, written straight to the DOM (no React render per frame).
 */

import { useEffect, useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type ArcCarouselProps = {
  /** One element per card, in order. */
  items: ReactNode[];
  /** The card the arc settles on (centred, upright). */
  activeIndex: number;
  /** Called when the card closest to the centre changes, while the arc moves. */
  onFocusChange?: (index: number) => void;
  /** Spring stiffness and damping for the chained ripple (per 60 Hz step), as in the original. */
  stiffness?: number;
  damping?: number;
  /** Place cards directly: no intro and no springs (reduced motion). */
  still?: boolean;
  className?: string;
  /** Accessible name for the carousel. */
  label: string;
  /** Accessible name for each card, e.g. "1 of 5: Chabi". */
  itemLabel: (index: number) => string;
};

/** Wheel radius from the stage width: large and gentle on desktop, tighter on phones. Must match --arc-r below. */
const radiusFor = (width: number) => Math.min(980, Math.max(480, width * 0.62));
const STEP_MS = 1000 / 60;

export function ArcCarousel({
  items,
  activeIndex,
  onFocusChange,
  stiffness = 0.2,
  damping = 0.4,
  still = false,
  className,
  label,
  itemLabel,
}: ArcCarouselProps) {
  const count = items.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const armsRef = useRef<Array<HTMLDivElement | null>>([]);
  const focusRef = useRef(onFocusChange);
  const startRef = useRef<() => void>(() => undefined);
  const stateRef = useRef({
    active: activeIndex,
    angles: new Float64Array(count),
    velocities: new Float64Array(count),
    /** "stacked": waiting off screen for the intro; "intro": fanning out; "chain": normal. */
    phase: "stacked" as "stacked" | "intro" | "chain",
    gap: 16,
    radius: 800,
    focused: activeIndex,
    /** The stage has been on screen (the intro only ever plays once). */
    seen: false,
  });

  useEffect(() => {
    focusRef.current = onFocusChange;
  }, [onFocusChange]);

  // Physics loop, measuring and the intro.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const st = stateRef.current;
    let frame = 0;
    let last = 0;
    let carry = 0;
    let visible = false;
    let introTimer: ReturnType<typeof setTimeout> | undefined;

    const target = (index: number) => (index - st.active) * st.gap;

    const write = () => {
      let closest = 0;
      let nearest = Infinity;
      for (let index = 0; index < count; index += 1) {
        const arm = armsRef.current[index];
        if (arm) arm.style.transform = `rotate(${st.angles[index].toFixed(3)}deg) translate3d(0, ${-st.radius}px, 0)`;
        const distance = Math.abs(st.angles[index]);
        if (distance < nearest) {
          nearest = distance;
          closest = index;
        }
      }
      if (st.phase !== "stacked" && closest !== st.focused) {
        st.focused = closest;
        // Nearer cards on top.
        armsRef.current.forEach((arm, index) => {
          if (arm) arm.style.zIndex = String(count - Math.abs(index - closest));
        });
        focusRef.current?.(closest);
      }
    };

    const snap = () => {
      for (let index = 0; index < count; index += 1) {
        st.angles[index] = target(index);
        st.velocities[index] = 0;
      }
    };

    /** One fixed 60 Hz step. Returns true once everything has settled. */
    const step = () => {
      if (st.phase === "intro") {
        // Phase 1 (original): a slow, soft spring that fans the stack out.
        let settled = true;
        for (let index = 0; index < count; index += 1) {
          const goal = target(index);
          st.velocities[index] = (st.velocities[index] + (goal - st.angles[index]) * 0.01) * 0.88;
          st.angles[index] += st.velocities[index];
          if (Math.abs(goal - st.angles[index]) > 0.5 || Math.abs(st.velocities[index]) > 0.5) settled = false;
        }
        if (settled) st.phase = "chain";
        return false;
      }
      // Phase 2 (original): chained spring. The last card leads; each card follows its neighbour one gap behind.
      const lead = count - 1;
      st.velocities[lead] = (st.velocities[lead] + (target(lead) - st.angles[lead]) * stiffness) * damping;
      st.angles[lead] += st.velocities[lead];
      let settled = Math.abs(target(lead) - st.angles[lead]) < 0.01 && Math.abs(st.velocities[lead]) < 0.01;
      for (let index = lead - 1; index >= 0; index -= 1) {
        const goal = st.angles[index + 1] - st.gap;
        st.velocities[index] = (st.velocities[index] + (goal - st.angles[index]) * stiffness) * damping;
        st.angles[index] += st.velocities[index];
        if (Math.abs(target(index) - st.angles[index]) > 0.01 || Math.abs(st.velocities[index]) > 0.01) settled = false;
      }
      if (settled) snap();
      return settled;
    };

    const tick = (time: number) => {
      frame = 0;
      carry = Math.min(carry + (last ? time - last : STEP_MS), STEP_MS * 6);
      last = time;
      let settled = false;
      while (carry >= STEP_MS) {
        carry -= STEP_MS;
        settled = step();
      }
      write();
      if (!settled && visible) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (still) {
        snap();
        write();
        return;
      }
      if (frame || !visible || st.phase === "stacked") return;
      last = 0;
      carry = 0;
      frame = requestAnimationFrame(tick);
    };
    startRef.current = start;

    const measure = () => {
      const width = root.clientWidth || window.innerWidth;
      const card = armsRef.current[0]?.offsetWidth ?? 220;
      st.radius = radiusFor(width);
      // Enough angle between neighbours that the cards just clear each other along the rim.
      st.gap = (Math.asin(Math.min(0.95, (card * 1.1) / st.radius)) * 180) / Math.PI;
      root.style.setProperty("--arc-r", `${st.radius}px`);
      if (st.phase === "chain" && !frame) {
        snap();
        write();
      } else start();
    };

    if (still || st.seen) {
      st.phase = "chain";
      snap();
    } else {
      // Stack the cards at the centre (hidden by data-intro) until the stage first comes into view.
      st.phase = "stacked";
      st.angles.fill(0);
      st.velocities.fill(0);
      root.dataset.intro = "pending";
    }
    measure();
    write();

    const resize = new ResizeObserver(() => measure());
    resize.observe(root);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) st.seen = true;
        if (visible && st.phase === "stacked" && !still) {
          // Rise, then fan out.
          root.dataset.intro = "arrived";
          introTimer = setTimeout(() => {
            st.phase = "intro";
            start();
          }, 450);
        } else if (visible) start();
        else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(root);

    return () => {
      resize.disconnect();
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      if (introTimer) clearTimeout(introTimer);
      delete root.dataset.intro;
      startRef.current = () => undefined;
    };
  }, [count, stiffness, damping, still]);

  // New active card: the chain ripples to it.
  useEffect(() => {
    stateRef.current.active = Math.min(count - 1, Math.max(0, activeIndex));
    startRef.current();
  }, [activeIndex, count]);

  return (
    <div
      className={cn(
        "relative h-full w-full [--arc-lift:clamp(104px,14vh,150px)] [--arc-r:clamp(480px,62vw,980px)] [--card-h:calc(var(--card-w)*1.42)] [--card-w:clamp(168px,17vw,264px)]",
        className,
      )}
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
    >
      {/* The wheel itself: a glowing dome whose rim the cards ride along. */}
      <div
        className="pointer-events-none absolute left-1/2 size-[calc(var(--arc-r)*2+var(--card-h)*0.2)] -translate-x-1/2 rounded-full border-t border-white/16 bg-[radial-gradient(circle_at_50%_0%,rgba(173,109,244,0.32),rgba(134,47,231,0.12)_28%,transparent_52%)] shadow-[0_-30px_90px_-30px_rgba(173,109,244,0.55)] transition-[translate,opacity] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] in-data-[intro=pending]:translate-y-[18%] in-data-[intro=pending]:opacity-0"
        style={{ bottom: "calc(var(--arc-lift) + var(--card-h) * 0.4 - var(--arc-r) * 2)" }}
        aria-hidden="true"
      />
      {/* Pivot: the wheel's centre, below the stage. Rises into place on first view. */}
      <div
        className="absolute left-1/2 size-0 transition-[translate,opacity] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] in-data-[intro=pending]:translate-y-[60vh] in-data-[intro=pending]:opacity-0"
        style={{ bottom: "calc(var(--arc-lift) + var(--card-h) * 0.5 - var(--arc-r))" }}
      >
        {items.map((item, index) => (
          <div
            className="group/arm absolute top-[calc(var(--card-h)/-2)] left-[calc(var(--card-w)/-2)] h-[var(--card-h)] w-[var(--card-w)] will-change-transform"
            key={index}
            ref={(element) => {
              armsRef.current[index] = element;
            }}
            style={{
              transform: `rotate(calc(${index - activeIndex} * 16deg)) translate3d(0, calc(-1 * var(--arc-r)), 0)`,
              zIndex: count - Math.abs(index - activeIndex),
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={itemLabel(index)}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
