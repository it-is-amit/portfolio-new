"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { House, Mail } from "lucide-react";
import { profile } from "@/data/profile";

type Section = { index: string; label: string };

/** Two digits, like the section numbers. */
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * The case study dock: home, the section you're reading with a reading-progress bar, and email.
 * Plain CSS glass (no WebGL, unlike the home dock). Sections opt in with `data-dock-label` and `data-dock-index`.
 * The bar is written straight to the DOM on scroll (one transform per frame, no React re-render);
 * React only re-renders when the current section changes.
 */
type CaseDockProps = {
  /** Number of numbered sections, for the "03/07" counter. */
  total: number;
};

export function CaseDock({ total }: CaseDockProps) {
  const barRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [section, setSection] = useState<Section | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    const percent = percentRef.current;
    let frame = 0;
    let shown = -1;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      // The individual `scale` property (not `transform`): it is what Tailwind's scale-x-0 sets, so the two can't cancel out.
      if (bar) bar.style.scale = `${progress} 1`;
      const rounded = Math.round(progress * 100);
      if (percent && rounded !== shown) {
        shown = rounded;
        percent.textContent = `${rounded}%`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // The section crossing the middle of the viewport is the one being read.
    const sections = document.querySelectorAll<HTMLElement>("[data-dock-label]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const { dockIndex = "", dockLabel = "" } = (entry.target as HTMLElement).dataset;
          setSection((current) => (current?.label === dockLabel ? current : { index: dockIndex, label: dockLabel }));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((element) => observer.observe(element));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const button =
    "group relative grid size-11 shrink-0 place-items-center rounded-full text-white/85 transition-[background-color,color,scale] duration-200 hover:bg-white/12 hover:text-[var(--case-accent)] active:scale-[0.93] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--case-accent)] motion-reduce:transition-none motion-reduce:active:scale-100";
  const tooltip =
    "pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-white px-2 py-1 font-mono text-[9px] font-semibold tracking-[0.08em] text-[var(--case-deep)] uppercase opacity-0 shadow-md transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[150] flex justify-center px-3 pb-[max(14px,env(safe-area-inset-bottom))]">
      {/* Navy glass: stands out on the ivory sections; the light rim and outer ring keep it clear on the navy ones. */}
      <nav
        className="pointer-events-auto flex w-[min(420px,100%)] animate-dock-in items-center gap-1 rounded-full border border-white/20 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--case-surface)_92%,transparent),color-mix(in_srgb,var(--case-deep)_94%,transparent))] p-1.5 text-white shadow-[0_20px_44px_-8px_rgba(0,21,47,0.55),0_0_0_1px_rgba(0,31,69,0.18),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl motion-reduce:animate-dock-fade"
        aria-label="Case study"
      >
        <Link className={button} href="/" aria-label="Back to the portfolio home">
          <House size={19} strokeWidth={1.9} aria-hidden="true" />
          <span className={tooltip}>Home</span>
        </Link>

        <span className="h-7 w-px shrink-0 bg-white/14" aria-hidden="true" />

        <div className="min-w-0 flex-1 px-2.5">
          <p className="flex items-baseline gap-2 leading-none" aria-live="polite">
            <span className="shrink-0 font-mono text-[10px] font-bold tracking-[0.1em] text-[var(--case-accent)]">
              {section?.index && total ? `${section.index}/${pad(total)}` : "Chabi"}
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold tracking-[-0.02em]">{section?.label ?? "Case study"}</span>
            <span className="shrink-0 font-mono text-[10px] font-semibold text-white/60 tabular-nums" ref={percentRef} aria-hidden="true">
              0%
            </span>
          </p>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/14" role="presentation">
            <span
              className="block h-full origin-left scale-x-0 rounded-full bg-[linear-gradient(90deg,var(--case-secondary),var(--case-accent))] shadow-[0_0_10px_color-mix(in_srgb,var(--case-accent)_55%,transparent)]"
              ref={barRef}
            />
          </span>
        </div>

        <span className="h-7 w-px shrink-0 bg-white/14" aria-hidden="true" />

        <a className={button} href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>
          <Mail size={19} strokeWidth={1.9} aria-hidden="true" />
          <span className={tooltip}>Email</span>
        </a>
      </nav>
    </div>
  );
}
