import { Fragment } from "react";
import { IndianRupee } from "lucide-react";

/**
 * The site font (Bricolage, Latin subset) has no ₹ glyph, so browsers would fall back to another font
 * (or a missing-glyph box). Draws it as an icon sized to the surrounding text instead.
 */
export function Rupee() {
  return (
    <IndianRupee
      className="inline-block h-[0.82em] w-auto shrink-0 -translate-y-[0.04em] align-baseline"
      strokeWidth={2.6}
      aria-label="₹"
      role="img"
    />
  );
}

/** Renders text with every ₹ drawn as <Rupee />. */
export function WithRupee({ text }: { text: string }) {
  const parts = text.split("₹");
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <Rupee /> : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}
