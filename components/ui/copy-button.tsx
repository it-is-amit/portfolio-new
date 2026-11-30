"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copy } from "@/data/profile";

type CopyButtonProps = {
  /** Text placed on the clipboard. */
  value: string;
  /** Accessible name, e.g. "Copy email address". */
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

async function writeClipboard(value: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  // Older browsers and non-secure contexts: a hidden textarea and the legacy copy command.
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.className = "fixed -left-[9999px] top-0 opacity-0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  if (!copied) throw new Error("Copy command was rejected");
}

/**
 * One-click copy with a short "Copied" confirmation: the icon swaps to a check, a label slides in,
 * screen readers hear it through a polite live region, and touch devices get a tiny haptic tick.
 */
export function CopyButton({ value, label, tone = "light", className = "" }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleCopy = async () => {
    window.clearTimeout(resetTimer.current);
    try {
      await writeClipboard(value);
      setState("copied");
      navigator.vibrate?.(8);
    } catch {
      setState("failed");
    }
    resetTimer.current = window.setTimeout(() => setState("idle"), 1800);
  };

  const copied = state === "copied";
  const toneClass = tone === "dark"
    ? "border-white/16 bg-white/[0.055] text-[var(--lavender-mist)] shadow-[inset_0_1px_0_rgba(255,255,255,0.11)] hover:border-[rgba(173,109,244,0.58)] hover:bg-white/[0.09] focus-visible:outline-[var(--lavender-mist)] data-[state=copied]:border-[rgba(52,211,153,0.5)] data-[state=copied]:text-[#6ee7b7]"
    : "border-[rgba(95,37,158,0.18)] bg-white/70 text-[var(--ultra-violet)] shadow-[0_8px_22px_rgba(95,37,158,0.08),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-md hover:border-[rgba(95,37,158,0.38)] hover:bg-white focus-visible:outline-[var(--voltage-violet)] data-[state=copied]:border-[rgba(5,150,105,0.4)] data-[state=copied]:text-[#047857]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-state={state}
      aria-label={label}
      title={label}
      className={`group/copy relative inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border px-3.5 text-[12px] font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 ${toneClass} ${className}`}
    >
      <span className="relative grid size-4 place-items-center" aria-hidden="true">
        <Copy className={`absolute size-4 transition-[opacity,transform] duration-200 motion-reduce:transition-none ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`} strokeWidth={2} />
        <Check className={`absolute size-4 transition-[opacity,transform] duration-200 motion-reduce:transition-none ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} strokeWidth={2.4} />
      </span>
      <span aria-hidden="true">{copied ? copy.copied : state === "failed" ? "Copy failed" : "Copy"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${copy.copied} ${value}` : state === "failed" ? "Copy failed. Select the text and copy it manually." : ""}
      </span>
    </button>
  );
}
