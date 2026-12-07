"use client";

import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { gsap, registerGsapPlugins, revealSectionHeading, ScrollTrigger } from "@/lib/gsap-client";

type CaseMotionProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Scroll motion for a case study, by data attribute, so pages stay server components:
 * - `data-reveal`: rises and fades in as it enters (batched, staggered).
 * - `data-pop`: small items (chips, dots, swatches) pop in with a soft overshoot.
 * - `data-progress`: a timeline line that draws itself with the scroll (scaleX from lg up, scaleY below).
 * - `data-heading`: the home page's section-heading entrance (rise out of a soft blur).
 * - `data-split`: a display heading whose `[data-word]` spans rise out of their line (and a soft blur), one after another.
 * - `data-mark`: a highlighter stroke (see Mark) that sweeps across its words once the text has arrived;
 *   marks in the same block run one after another.
 * - `data-tilt`: a large figure that swings up flat from a 3D tilt as it arrives.
 * - `data-score`: a score ring (see ScoreRing) that draws itself while its number counts up.
 * - `data-float-scope`: a section with CSS float loops; `data-offscreen` is set on it while it is out of
 *   view, so its loops pause instead of running unseen.
 * Transforms and opacity only; reveals run once. The cover's entrance is CSS (no flash before hydration).
 */
export function CaseMotion({ children, className }: CaseMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Pause float loops that are off screen (also under reduced motion, where they don't run anyway).
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    root.querySelectorAll("[data-float-scope]").forEach((scope) => observer.observe(scope));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;
    registerGsapPlugins();
    const media = gsap.matchMedia();

    const context = gsap.context(() => {
      const reveal = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(reveal, { opacity: 0, y: 36 });
      ScrollTrigger.batch(reveal, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>("[data-heading]").forEach((heading) => revealSectionHeading(heading));

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
        const words = heading.querySelectorAll<HTMLElement>("[data-word]");
        gsap.set(words, { yPercent: 112, filter: "blur(8px)" });
        gsap.to(words, {
          yPercent: 0,
          filter: "blur(0px)",
          clearProps: "filter",
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.09,
          scrollTrigger: { trigger: heading, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((figure) => {
        gsap.set(figure, { rotateX: 22, y: 70, scale: 0.94, opacity: 0.35, transformPerspective: 1600, transformOrigin: "50% 0%" });
        gsap.to(figure, {
          rotateX: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.4,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: figure, start: "top 86%", once: true },
        });
      });

      // Highlighter: background-size only (paints the marked words once; no layout).
      gsap.utils.toArray<HTMLElement>("[data-mark]").forEach((mark) => {
        const block = mark.parentElement?.closest("p, h2, h3") ?? mark.parentElement;
        const order = block ? Array.from(block.querySelectorAll("[data-mark]")).indexOf(mark) : 0;
        gsap.fromTo(
          mark,
          { backgroundSize: "0% 0.78em" },
          {
            backgroundSize: "100% 0.78em",
            duration: 0.85,
            ease: "power2.inOut",
            delay: 0.55 + order * 0.5,
            scrollTrigger: { trigger: mark, start: "top 84%", once: true },
          },
        );
      });

      // Score rings: one tween per ring drives the stroke and the number together.
      gsap.utils.toArray<HTMLElement>("[data-score]").forEach((element) => {
        const score = Number(element.dataset.score);
        const ring = element.querySelector<SVGCircleElement>("[data-ring]");
        const count = element.querySelector<HTMLElement>("[data-count]");
        const state = { value: 0 };
        const paint = () => {
          if (ring) ring.style.strokeDashoffset = String(100 - state.value);
          if (count) count.textContent = String(Math.round(state.value));
        };
        paint();
        gsap.to(state, {
          value: score,
          duration: 1.6,
          ease: "power3.out",
          onUpdate: paint,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      const pop = gsap.utils.toArray<HTMLElement>("[data-pop]");
      gsap.set(pop, { opacity: 0, scale: 0.84 });
      ScrollTrigger.batch(pop, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)", stagger: 0.08, delay: 0.15, overwrite: true }),
      });

      media.add({ wide: "(min-width: 1024px)", narrow: "(max-width: 1023.98px)" }, (mediaContext) => {
        const axis = mediaContext.conditions?.wide ? "scaleX" : "scaleY";
        gsap.utils.toArray<HTMLElement>("[data-progress]").forEach((line) => {
          gsap.fromTo(
            line,
            { [axis]: 0 },
            {
              [axis]: 1,
              ease: "none",
              scrollTrigger: { trigger: line.parentElement, start: "top 78%", end: "bottom 62%", scrub: 0.6 },
            },
          );
        });
      });
    }, root);

    return () => {
      media.revert();
      context.revert();
      // Put score rings back to their final value (they were written directly, not through gsap.set).
      root.querySelectorAll<HTMLElement>("[data-score]").forEach((element) => {
        const score = element.dataset.score ?? "0";
        const ring = element.querySelector<SVGCircleElement>("[data-ring]");
        const count = element.querySelector<HTMLElement>("[data-count]");
        if (ring) ring.style.strokeDashoffset = "";
        if (count) count.textContent = score;
      });
    };
  }, [reducedMotion]);

  return (
    <div className={className} ref={rootRef}>
      {children}
    </div>
  );
}
