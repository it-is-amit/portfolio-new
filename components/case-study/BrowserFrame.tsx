import Image, { type StaticImageData } from "next/image";
import { Lock } from "lucide-react";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type BrowserFrameProps = {
  src: StaticImageData;
  alt: string;
  /** Shown in the address bar, e.g. "kriscent.in". */
  url: string;
  /** Rendered width hint for next/image, e.g. "(min-width: 1024px) 1100px, 92vw". */
  sizes: string;
  /** The page's largest image (LCP): load it first. */
  eager?: boolean;
  className?: string;
};

/**
 * A neutral dark browser window around a website screenshot, so the site reads as a framed piece of work
 * on the portfolio page rather than the page itself. Never wider than the screenshot (no upscaling).
 */
export function BrowserFrame({ src, alt, url, sizes, eager = false, className }: BrowserFrameProps) {
  return (
    <figure
      className={cn(
        "m-0 w-full overflow-hidden rounded-[clamp(12px,1.4vw,20px)] border border-white/12 bg-[#1b1726] shadow-[0_40px_80px_-36px_rgba(23,21,33,0.75),0_0_0_1px_rgba(23,21,33,0.06)]",
        className,
      )}
      style={{ maxWidth: src.width }}
    >
      <div className="relative flex h-[clamp(24px,2.4vw,34px)] items-center border-b border-white/10 bg-[#221d30] px-[clamp(8px,1vw,14px)]" aria-hidden="true">
        <span className="flex gap-[clamp(3px,0.4vw,6px)]">
          <span className="size-[clamp(6px,0.6vw,9px)] rounded-full bg-white/22" />
          <span className="size-[clamp(6px,0.6vw,9px)] rounded-full bg-white/22" />
          <span className="size-[clamp(6px,0.6vw,9px)] rounded-full bg-white/22" />
        </span>
        <span className="absolute left-1/2 flex h-[62%] w-[min(46%,320px)] -translate-x-1/2 items-center justify-center gap-1.5 rounded-full bg-white/8 font-mono text-[clamp(7px,0.7vw,11px)] text-white/80">
          <Lock className="size-[1.1em] shrink-0" strokeWidth={2.2} />
          <span className="truncate">{url}</span>
        </span>
      </div>
      <Image
        className="block h-auto w-full"
        src={src}
        alt={alt}
        sizes={sizes}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      />
    </figure>
  );
}
