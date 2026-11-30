"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "@/lib/gsap-client";

type MagneticProps = {
  children: ReactNode;
  /** Share of the pointer offset the content follows (0.3 = 30%). */
  strength?: number;
  className?: string;
};

/**
 * Magnetic hover for primary calls to action: the content leans towards the pointer and springs back
 * when it leaves. Mouse and trackpad only (never touch), and off with reduced motion. Only the
 * wrapper's transform changes, so the button's own hover styles keep working.
 */
export function Magnetic({ children, strength = 0.3, className = "" }: MagneticProps) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    const moveX = gsap.quickTo(root, "x", { duration: 0.45, ease: "power3.out" });
    const moveY = gsap.quickTo(root, "y", { duration: 0.45, ease: "power3.out" });
    // Resting centre of the wrapper (its box minus the current pull), re-measured after scrolling.
    let centre: { x: number; y: number } | null = null;
    const measure = () => {
      const box = root.getBoundingClientRect();
      const pullX = Number(gsap.getProperty(root, "x")) || 0;
      const pullY = Number(gsap.getProperty(root, "y")) || 0;
      centre = { x: box.left - pullX + box.width / 2, y: box.top - pullY + box.height / 2 };
    };
    const forget = () => {
      centre = null;
    };

    const onEnter = () => {
      measure();
      window.addEventListener("scroll", forget, { passive: true });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!centre) measure();
      if (!centre) return;
      moveX((event.clientX - centre.x) * strength);
      moveY((event.clientY - centre.y) * strength);
    };
    const onLeave = () => {
      centre = null;
      window.removeEventListener("scroll", forget);
      moveX(0);
      moveY(0);
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", forget);
      gsap.killTweensOf(root);
      gsap.set(root, { clearProps: "transform" });
    };
  }, [strength]);

  return (
    <span ref={rootRef} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}
