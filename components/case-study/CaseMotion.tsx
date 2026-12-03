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
 * Scroll reveals for a case study, by data attribute, so pages stay server components:
 * - `data-reveal`: rises and fades in as it enters (batched, staggered).
 * - `data-pop`: small items (callouts, swatches) pop in with a soft overshoot.
 * Transforms and opacity only, each runs once. The cover's entrance is CSS (no flash before hydration).
 */
export function CaseMotion({ children, className }: CaseMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;
    registerGsapPlugins();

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
    }, root);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <div className={className} ref={rootRef}>
      {children}
    </div>
  );
}
