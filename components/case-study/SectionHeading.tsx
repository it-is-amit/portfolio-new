import type { ReactNode } from "react";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type SectionHeadingProps = {
  /** Two-digit step number, shown in the eyebrow and (optionally) drawn large in the brand gradient. */
  index: string;
  eyebrow: string;
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Light text, for headings on a dark (Chabi navy) background. */
  onDark?: boolean;
  /**
   * - `stack`: eyebrow, title, intro under each other.
   * - `split`: title on the left, intro on the right, bottom aligned (from lg up).
   * - `center`: centred, for showcase sections.
   */
  layout?: "stack" | "split" | "center";
  /** Draw the large gradient numeral behind the heading, as on the home page sections. */
  ghost?: boolean;
  className?: string;
};

/**
 * A case study section heading in the home page's language: mono "01 / Label" eyebrow, a large tight
 * display title that rises out of a blur (`data-heading`, see CaseMotion), and a short intro.
 */
export function SectionHeading({
  index,
  eyebrow,
  id,
  title,
  intro,
  onDark = false,
  layout = "stack",
  ghost = true,
  className,
}: SectionHeadingProps) {
  const center = layout === "center";
  return (
    <div
      className={cn(
        "relative",
        center && "mx-auto text-center",
        layout === "split" && "grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16",
        className,
      )}
    >
      {ghost ? (
        <span
          className={cn(
            "pointer-events-none absolute -top-[0.3em] -z-10 bg-clip-text text-[clamp(7rem,17vw,15rem)] leading-[0.8] font-semibold tracking-[-0.1em] text-transparent select-none",
            center ? "right-0 -top-[0.15em] text-[clamp(8rem,22vw,20rem)] max-md:hidden" : "right-0 max-sm:-right-2",
            onDark
              ? "bg-[linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02)_78%)]"
              : "bg-[linear-gradient(160deg,color-mix(in_srgb,var(--case-primary)_26%,transparent),color-mix(in_srgb,var(--case-secondary)_5%,transparent)_78%)]",
          )}
          aria-hidden="true"
        >
          {index}
        </span>
      ) : null}
      <div>
        <p
          className={cn(
            "font-mono text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-[11px]",
            onDark ? "text-[var(--case-accent)]" : "text-[var(--case-primary)]",
          )}
          data-reveal
        >
          {index} / {eyebrow}
        </p>
        <h2
          className={cn(
            "mt-3 max-w-[15ch] text-[clamp(2.75rem,6.6vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.085em] text-balance",
            center && "mx-auto",
            onDark ? "text-white" : "text-[var(--midnight-ink)]",
          )}
          id={id}
          data-heading
        >
          {title}
        </h2>
      </div>
      {intro ? (
        <p
          className={cn(
            "max-w-[560px] text-base leading-relaxed font-medium sm:text-lg",
            layout === "split" ? "lg:mb-2 lg:justify-self-end" : "mt-5",
            center && "mx-auto",
            onDark ? "text-white/70" : "text-[var(--graphite)]",
          )}
          data-reveal
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
