import { cn } from "@/components/ui/shader-canvas-utils/cn";

type ScoreRingProps = {
  score: number;
  label: string;
  className?: string;
};

/**
 * A Lighthouse-style score ring. Rendered at its final value (no JS, reduced motion); CaseMotion draws the
 * ring and counts the number up when it scrolls in (`data-score`).
 */
export function ScoreRing({ score, label, className }: ScoreRingProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3 text-center", className)} data-score={score} role="img" aria-label={`${label}: ${score} out of 100`}>
      <span className="relative grid size-[clamp(84px,8.5vw,124px)] place-items-center" aria-hidden="true">
        <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="52" strokeWidth="7" className="stroke-white/10" />
          <circle
            cx="60"
            cy="60"
            r="52"
            strokeWidth="7"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - score}
            className="stroke-[var(--lavender-mist)] drop-shadow-[0_0_8px_rgba(173,109,244,0.55)]"
            data-ring
          />
        </svg>
        <span className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums" data-count>
          {score}
        </span>
      </span>
      <span className="text-[13px] leading-tight font-semibold text-white/70 sm:text-sm" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
