import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
};

/** 404 in the site's language: the loader's lavender curtain (night violet in the dark theme) and oversized numerals. */
export default function NotFound() {
  return (
    <main className="site-404 relative isolate flex min-h-svh flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_76%_28%,rgba(173,109,244,0.36),transparent_38%),radial-gradient(circle_at_12%_92%,rgba(173,109,244,0.16),transparent_34%),linear-gradient(135deg,#f1f5f9,#ebdafd_72%)] p-[clamp(22px,5vw,72px)] text-[var(--midnight-ink)] dark:bg-[radial-gradient(circle_at_76%_28%,rgba(134,47,231,0.34),transparent_38%),radial-gradient(circle_at_12%_92%,rgba(173,109,244,0.12),transparent_34%),linear-gradient(135deg,#13111c,#1f1733_72%)] dark:text-[#f4f2fa]">
      <div className="flex items-start justify-between gap-5">
        <Link className="text-[clamp(22px,2.2vw,30px)] font-bold leading-none tracking-[-0.045em] text-[var(--ultra-violet)] dark:text-[var(--orchid-wash)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)]" href="/">
          {profile.name}<span className="text-[var(--lavender-mist)]">.</span>
        </Link>
        <span className="pt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-strong)] sm:text-[10px]">Error 404</span>
      </div>

      <div className="flex flex-col items-center text-center">
        <p className="m-0 block text-[clamp(124px,34vw,330px)] font-bold leading-[0.8] tabular-nums tracking-[-0.04em] sm:tracking-[-0.08em]" aria-hidden="true">
          4<span className="text-[var(--voltage-violet)] dark:text-[var(--lavender-mist)]">0</span>4
        </p>
        <h1 className="mt-6 text-[clamp(1.6rem,4vw,2.75rem)] font-semibold leading-[1] tracking-[-0.06em]">
          This page isn’t part of the build.
        </h1>
        <p className="mt-3 max-w-[460px] text-sm leading-relaxed text-[var(--graphite)] dark:text-[#c9c3da] sm:text-base">
          The link may be old or mistyped. Everything else is one click away.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--ultra-violet)] px-6 text-sm font-semibold text-[var(--pure-white)] shadow-[0_14px_30px_rgba(95,37,158,0.28)] dark:shadow-[0_14px_30px_rgba(0,0,0,0.4)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[var(--voltage-violet)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none"
            href="/"
          >
            <ArrowLeft size={16} aria-hidden="true" />Back to the portfolio
          </Link>
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/80 bg-white/60 px-6 text-sm font-semibold text-[var(--ultra-violet)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none dark:border-white/15 dark:bg-white/[0.07] dark:text-[#e7d6fc] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/[0.12]"
            href={`mailto:${profile.email}`}
          >
            <Mail size={16} aria-hidden="true" />Email me
          </a>
        </div>
      </div>

      <div className="grid gap-3.5">
        <span className="relative block h-px overflow-hidden bg-[rgba(95,37,158,0.14)] dark:bg-white/10" aria-hidden="true" />
        <span className="flex flex-col gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-strong)] sm:flex-row sm:justify-between sm:gap-5 sm:text-[10px]">
          <span>{profile.hero.roleLabel}</span>
          <span className="shrink-0">{profile.location}</span>
        </span>
      </div>
    </main>
  );
}
