"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";

const formatter = typeof Intl !== "undefined"
  ? new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: profile.timeZone })
  : null;

/** Re-renders on the minute boundary, never more often. */
function subscribe(onChange: () => void) {
  let timer = 0;
  const schedule = () => {
    timer = window.setTimeout(() => {
      onChange();
      schedule();
    }, 60_000 - (Date.now() % 60_000) + 50);
  };
  schedule();
  return () => window.clearTimeout(timer);
}

const getSnapshot = () => (formatter ? formatter.format(new Date()).toUpperCase() : "");
// Server render: no clock (it would differ from the visitor's moment and break hydration).
const getServerSnapshot = () => "";

type LocalTimeProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** "4:32 PM in Kota · IST": helps visitors in other time zones know when to expect a reply. */
export function LocalTime({ tone = "light", className = "" }: LocalTimeProps) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const city = profile.location.split(",")[0]?.trim() ?? profile.location;
  const muted = tone === "dark" ? "text-[rgba(241,245,249,0.68)]" : "text-[var(--graphite)]";
  const strong = tone === "dark" ? "text-[var(--pure-white)]" : "text-[var(--midnight-ink)]";

  return (
    <p className={`m-0 inline-flex items-center gap-2 text-[12px] font-medium leading-none ${muted} ${className}`}>
      <span className="relative flex size-2 shrink-0" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-[#10b981] opacity-60 motion-safe:animate-ping" />
        <span className="relative size-2 rounded-full bg-[#10b981]" />
      </span>
      <span>
        <time className={`font-semibold tabular-nums ${strong}`} suppressHydrationWarning>{time || "--:--"}</time>
        {" "}in {city} · {profile.timeZoneLabel} (UTC+5:30)
      </span>
    </p>
  );
}
