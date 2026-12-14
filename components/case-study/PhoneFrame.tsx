import Image, { type StaticImageData } from "next/image";
import { cn } from "@/components/ui/shader-canvas-utils/cn";

type PhoneFrameProps = {
  src: StaticImageData;
  alt: string;
  /** Rendered width hint for next/image, e.g. "(min-width: 1024px) 280px, 42vw". */
  sizes: string;
  /** The page's largest image (LCP): load it first. */
  eager?: boolean;
  className?: string;
};

/**
 * A neutral device frame around an app screen. Percent radii keep the corners round at any width
 * (13% of the width equals 6% of the height at this 9:19.5 aspect).
 */
export function PhoneFrame({ src, alt, sizes, eager = false, className }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19.5] rounded-[13%/6%] bg-[linear-gradient(150deg,#3a4456,#0c121d_42%,#1c2433)] p-[2.6%] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_0_rgba(255,255,255,0.18)]",
        className,
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[11%/5.1%] bg-[var(--case-bg)]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
          {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        />
      </div>
    </div>
  );
}
