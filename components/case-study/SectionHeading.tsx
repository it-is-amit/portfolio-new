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
  /** Draw the large gradient numeral behind the heading, as on the home page sections (not for `center`). */
  ghost?: boolean;
  className?: string;
};

/**
 * A case study section heading in the home page's language: mono "01 / Label" eyebrow, a large tight
 * display title and a short intro, each rising out of a soft blur (`data-heading`, see CaseMotion).
 * Light sections use the site's violet (orchid in the dark theme); dark (Chabi navy) ones use Chabi's gold.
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
      {/* Centred headings span the width, so a numeral behind them would collide with the words. */}
      {ghost && !center ? (
        <span
          className={cn(
            // px: with the tight tracking the glyphs overhang their box, and a clipped background only paints inside it.
            "pointer-events-none absolute -top-[0.3em] -z-10 bg-clip-text px-[0.12em] text-[clamp(7rem,17vw,15rem)] leading-[0.8] font-semibold tracking-[-0.1em] text-transparent select-none",
            "right-0",
            onDark
              ? "bg-[linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02)_78%)]"
              : "bg-[linear-gradient(160deg,color-mix(in_srgb,var(--voltage-violet)_22%,transparent),color-mix(in_srgb,var(--lavender-mist)_5%,transparent)_80%)] dark:bg-[linear-gradient(160deg,color-mix(in_srgb,var(--lavender-mist)_24%,transparent),color-mix(in_srgb,var(--lavender-mist)_4%,transparent)_80%)]",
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
            onDark ? "text-[var(--case-accent)]" : "text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]",
          )}
          data-heading
        >
          {index} / {eyebrow}
        </p>
        <h2
          className={cn(
            "mt-3 max-w-[15ch] text-[clamp(2.75rem,6.6vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.085em] text-balance",
            center && "mx-auto",
            onDark ? "text-white" : "text-[var(--midnight-ink)] dark:text-[#f4f2fa]",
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
          data-heading
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
