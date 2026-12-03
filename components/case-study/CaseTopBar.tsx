import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { profile } from "@/data/profile";

/** Case study chrome in the page's palette: back to the portfolio, and a way to get in touch. */
export function CaseTopBar() {
  const pill =
    "pointer-events-auto inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--case-line)] bg-[color-mix(in_srgb,var(--case-deep)_78%,transparent)] px-4 text-[13px] font-semibold text-[var(--case-ink)] shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-[background-color,border-color,translate] duration-200 hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--case-accent)_55%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--case-accent)] motion-reduce:transition-none";
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))] sm:px-6 lg:px-10">
      <Link className={pill} href="/">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>
          {profile.name}
          <span className="max-sm:hidden"> · Portfolio</span>
        </span>
      </Link>
      <a className={pill} href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>
        <Mail size={16} aria-hidden="true" />
        <span className="max-sm:hidden">Let’s talk</span>
      </a>
    </header>
  );
}
