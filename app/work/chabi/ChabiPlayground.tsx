"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Rupee } from "@/components/case-study/Rupee";

const frequencies = ["Daily", "Weekly", "Monthly"] as const;
const amounts = [10, 30, 50, 100, 200] as const;

/**
 * Chabi's SIP controls, rebuilt from the app's design (dummy values, as in the Figma file).
 * Visitors can tap through them: a hands-on peek at the design system.
 */
export function ChabiPlayground() {
  const [frequency, setFrequency] = useState<(typeof frequencies)[number]>("Daily");
  const [amount, setAmount] = useState<(typeof amounts)[number]>(50);
  const index = frequencies.indexOf(frequency);

  return (
    <div className="grid gap-5">
      {/* Segmented control with a gliding highlight. */}
      <div className="relative grid grid-cols-3 rounded-full border border-[color-mix(in_srgb,var(--case-secondary)_55%,transparent)] p-1" role="group" aria-label="SIP frequency">
        <span
          className="absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[var(--case-secondary)] shadow-[0_6px_18px_color-mix(in_srgb,var(--case-secondary)_40%,transparent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${index * 100}%)` }}
          aria-hidden="true"
        />
        {frequencies.map((item) => (
          <button
            className={`relative z-[1] min-h-10 rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--case-accent)] ${item === frequency ? "text-[var(--case-deep)]" : "text-[var(--case-ink)]"}`}
            type="button"
            key={item}
            aria-pressed={item === frequency}
            onClick={() => setFrequency(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Quick amount chips; ₹50 carries the "Popular" tag, as in the app. */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="SIP amount">
        {amounts.map((value) => (
          <button
            className={`relative min-h-10 rounded-xl px-4 text-sm font-bold transition-[background-color,color,scale] duration-200 [transition-timing-function:var(--ease-spring)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--case-accent)] motion-reduce:transition-none ${value === amount ? "bg-[var(--case-accent)] text-[var(--case-deep)]" : "bg-[var(--case-primary)] text-[var(--case-ink)] hover:bg-[color-mix(in_srgb,var(--case-primary)_80%,white)]"}`}
            type="button"
            key={value}
            aria-pressed={value === amount}
            onClick={() => setAmount(value)}
          >
            <span className="inline-flex items-center">
              <Rupee />
              {value}
            </span>
            {value === 50 ? (
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[var(--case-deep)] px-1.5 py-px text-[8px] font-semibold tracking-[0.08em] text-[var(--case-ink)]">
                POPULAR
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Total and call to action (display only). */}
      <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl border border-[var(--case-line)] bg-[var(--case-deep)] p-4">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--case-muted)]">{frequency.toUpperCase()} SIP</p>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-[var(--case-ink)] tabular-nums" aria-live="polite">
            <span className="inline-flex items-center">
              <Rupee />
              {amount}.00
            </span>
          </p>
        </div>
        <span className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--case-ink)] px-5 text-sm font-semibold text-[var(--case-deep)]">
          Pay Now <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
