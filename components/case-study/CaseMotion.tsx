"use client";

import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap-client";

type CaseMotionProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Scroll motion for a case study, by data attribute, so pages stay server components:
 * - `data-reveal`: rises and fades in as it enters (batched, staggered).
 * - `data-pop`: small items (chips, dots, swatches) pop in with a soft overshoot.
 * - `data-progress`: a timeline line that draws itself with the scroll (scaleX from lg up, scaleY below).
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
    };
  }, [reducedMotion]);

  return (
    <div className={className} ref={rootRef}>
      {children}
    </div>
  );
}
