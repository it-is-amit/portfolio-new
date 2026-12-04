import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type CanvasFrameProps = {
  src: StaticImageData;
  alt: string;
  /** Shown in the frame's title bar, e.g. "Wireframes / Gold SIP". */
  label: string;
  caption?: string;
  className?: string;
};

/**
 * A design-file window (title bar + dark canvas) around a wireframe or board export.
 * Served as-is (unoptimized): the exports are small lossless WebPs, and re-encoding would blur their fine text.
 */
export function CanvasFrame({ src, alt, label, caption, className }: CanvasFrameProps) {
  return (
    <figure className={cn("m-0", className)} data-reveal>
      <div className="overflow-hidden rounded-[clamp(18px,2.2vw,28px)] border border-black/10 bg-[#3a3a3a] shadow-[0_30px_70px_-34px_rgba(17,24,39,0.55)]">
        <div className="flex h-10 items-center gap-3 border-b border-white/10 bg-[#2c2c2c] px-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="min-w-0 flex-1 truncate font-mono text-[10px] font-semibold tracking-[0.08em] text-white/60 uppercase sm:text-[11px]">
            Figma · {label}
          </span>
          <a
            className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-white/70 uppercase transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white motion-reduce:transition-none"
            href={src.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${label} full size (opens in a new tab)`}
          >
            Zoom
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
        <Image className="block h-auto w-full" src={src} alt={alt} unoptimized />
      </div>
      {caption ? <figcaption className="mt-3 text-sm font-medium text-[var(--graphite)]">{caption}</figcaption> : null}
    </figure>
  );
}
