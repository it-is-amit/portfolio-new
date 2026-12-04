import type { ReactNode } from "react";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type SectionHeadingProps = {
  /** Two-digit step number, also drawn large and faint behind the heading (like the home page sections). */
  index: string;
  eyebrow: string;
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Light text, for headings that sit on a themed (dark) card. */
  onDark?: boolean;
  align?: "left" | "center";
  /** Draw the large faint number behind the heading (off when the heading shares its row). */
  ghost?: boolean;
  className?: string;
};

/** A case study section heading, in the site's type: mono eyebrow, tight display title, short intro. */
export function SectionHeading({ index, eyebrow, id, title, intro, onDark = false, align = "left", ghost = true, className }: SectionHeadingProps) {
  return (
    <div className={cn("relative", align === "center" && "mx-auto text-center", className)} data-reveal>
      {ghost ? (
        <span
          className={cn(
            "pointer-events-none absolute -top-[0.32em] -z-10 select-none text-[clamp(6rem,15vw,12.5rem)] font-semibold leading-none tracking-[-0.08em]",
            align === "center" ? "left-1/2 -translate-x-1/2" : "right-0 max-sm:-right-2",
            onDark ? "text-white/[0.05]" : "text-[color-mix(in_srgb,var(--case-primary)_9%,transparent)]",
          )}
          aria-hidden="true"
        >
          {index}
        </span>
      ) : null}
      <p
        className={cn(
          "font-mono text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[11px]",
          onDark ? "text-[var(--case-accent)]" : "text-[var(--case-primary)]",
        )}
      >
        {index} · {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 max-w-[820px] text-[clamp(2.25rem,5.4vw,4.5rem)] font-semibold leading-[0.94] tracking-[-0.07em] text-balance",
          align === "center" && "mx-auto",
          onDark ? "text-white" : "text-[var(--midnight-ink)]",
        )}
        id={id}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 max-w-[580px] text-base leading-relaxed font-medium sm:text-lg",
            align === "center" && "mx-auto",
            onDark ? "text-white/70" : "text-[var(--graphite)]",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
