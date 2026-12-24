import Image, { type StaticImageData } from "next/image";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type CanvasFrameProps = {
  src: StaticImageData;
  alt: string;
  /** Shown in the frame's title bar, e.g. "Buy gold". */
  label: string;
  /** Optional step tag above the frame, like a Figma frame name ("Step 1"). */
  step?: string;
  /** Rendered width hint for the optimiser, e.g. "(min-width: 1024px) 300px, 45vw". */
  sizes: string;
  className?: string;
};

/**
 * A small design-file window (title bar + canvas) around a wireframe or board export.
 * Shown as a preview of the work, not a spec: it never renders larger than the export itself,
 * so nothing is upscaled, and there is no zoom.
 */
export function CanvasFrame({ src, alt, label, step, sizes, className }: CanvasFrameProps) {
  return (
    <figure className={cn("m-0 w-full", className)} style={{ maxWidth: src.width }} data-reveal>
      {step ? (
        <figcaption className="mb-2.5 flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--graphite)] uppercase">
          <span className="rounded-full bg-[var(--voltage-violet)] px-2 py-0.5 text-white">{step}</span>
          {label}
        </figcaption>
      ) : null}
      <div className="overflow-hidden rounded-[clamp(14px,1.6vw,20px)] border border-black/10 bg-[#3a3a3a] dark:border-white/10 shadow-[0_24px_50px_-28px_rgba(17,24,39,0.55)] transition-[translate,box-shadow] duration-300 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-28px_rgba(95,37,158,0.45)] motion-reduce:transition-none">
        <div className="flex h-7 items-center gap-2 border-b border-white/10 bg-[#2c2c2c] px-3">
          <span className="flex gap-1" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
          </span>
          <span className="min-w-0 flex-1 truncate font-mono text-[9px] font-semibold tracking-[0.08em] text-white/60 uppercase">Figma · {label}</span>
        </div>
        <Image className="block h-auto w-full" src={src} alt={alt} sizes={sizes} />
      </div>
    </figure>
  );
}
