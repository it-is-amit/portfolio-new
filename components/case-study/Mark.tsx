import type { ReactNode } from "react";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

const tones = {
  /** Chabi gold, for light backgrounds. */
  gold: "[--mark:color-mix(in_srgb,#FFC72C_72%,transparent)]",
  /** The site's violet, light, for light backgrounds (a deeper violet under light text in the dark theme). */
  violet: "[--mark:color-mix(in_srgb,var(--orchid-wash)_55%,transparent)] dark:[--mark:color-mix(in_srgb,var(--voltage-violet)_60%,transparent)]",
  /** The site's violet, solid, for white text on the dark violet bands. */
  violetSolid: "[--mark:var(--voltage-violet)]",
  /** Chabi's royal blue, solid, for white text inside the Chabi-coloured blocks. */
  chabi: "[--mark:var(--case-primary)]",
} as const;

type MarkProps = {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
};

/**
 * Highlighter-pen emphasis. The stroke is drawn full by default (no JS, reduced motion); CaseMotion
 * resets it to empty and sweeps it across, line after line, when the text scrolls in (`data-mark`).
 */
export function Mark({ children, tone = "gold", className }: MarkProps) {
  return (
    <mark
      className={cn(
        "rounded-[0.12em] bg-transparent bg-[linear-gradient(var(--mark),var(--mark))] bg-[length:100%_0.78em] bg-[position:0_72%] bg-no-repeat px-[0.06em] text-inherit [-webkit-box-decoration-break:slice] [box-decoration-break:slice]",
        tones[tone],
        className,
      )}
      data-mark
    >
      {children}
    </mark>
  );
}
