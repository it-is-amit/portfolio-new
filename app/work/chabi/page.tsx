import type { Metadata } from "next";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, Bike, HardHat, House, LayoutTemplate, Mail, MousePointerClick, Palette, Search } from "lucide-react";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { CaseTopBar } from "@/components/case-study/CaseTopBar";
import { PhoneFrame } from "@/components/case-study/PhoneFrame";
import { WithRupee } from "@/components/case-study/Rupee";
import { caseThemeStyle, type CaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";
import goldSipScreen from "@/assets/case-studies/chabi/gold-sip.webp";
import homeScreen from "@/assets/case-studies/chabi/home.webp";
import portfolioScreen from "@/assets/case-studies/chabi/portfolio.webp";
import { ChabiPlayground } from "./ChabiPlayground";

export const metadata: Metadata = {
  title: `Chabi · UI/UX case study | ${profile.name}`,
  description:
    "Chabi: a digital gold and silver app designed for India's daily earners. Research, wireframes, UI design and prototype by Amit Verma.",
  alternates: { canonical: "/work/chabi" },
};

/** Chabi's own palette, sampled from the app's screens. */
const chabiTheme: CaseTheme = {
  bg: "#002B5B",
  deep: "#001F45",
  surface: "#0B3A70",
  surfaceRaised: "#154C85",
  primary: "#276CBA",
  secondary: "#4FBFFB",
  accent: "#FFC72C",
  ink: "#FFFFFF",
  muted: "rgba(255, 255, 255, 0.7)",
  line: "rgba(255, 255, 255, 0.12)",
};

/** Swatches shown in the design-system section (the theme above plus the silver tone). */
const palette = [
  { name: "Navy", hex: "#002B5B" },
  { name: "Deep navy", hex: "#001F45" },
  { name: "Royal blue", hex: "#276CBA" },
  { name: "Sky", hex: "#4FBFFB" },
  { name: "Gold", hex: "#FFC72C" },
  { name: "Silver", hex: "#C5CCD0" },
] as const;

const audience: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "Daily wage workers", Icon: HardHat },
  { label: "Delivery partners", Icon: Bike },
  { label: "Lower-middle-class families", Icon: House },
];

const goals = [
  { value: "₹10", label: "to start saving" },
  { value: "Few taps", label: "to buy gold or silver" },
  { value: "Seconds", label: "from open to owned" },
] as const;

const process: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "Research", Icon: Search },
  { label: "Wireframes", Icon: LayoutTemplate },
  { label: "UI design", Icon: Palette },
  { label: "Prototype", Icon: MousePointerClick },
];

const screens: Array<{ title: string; src: StaticImageData; alt: string; callouts: [string, string] }> = [
  {
    title: "Home",
    src: homeScreen,
    alt: "Chabi home screen: fixed deposits, gold and silver products, and refer and earn",
    callouts: ["Gold, silver and FD in one place", "Start from just ₹10"],
  },
  {
    title: "Gold SIP",
    src: goldSipScreen,
    alt: "Chabi gold SIP setup: daily, weekly or monthly plans, quick amount chips and a price lock timer",
    callouts: ["Daily, weekly or monthly", "Price locked with a timer"],
  },
  {
    title: "Portfolio",
    src: portfolioScreen,
    alt: "Chabi portfolio: gold holdings, live price, and every daily and weekly saving",
    callouts: ["Live gold price", "Every saving tracked"],
  },
];

const eyebrow = "font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--case-accent)] sm:text-[11px]";
const sectionTitle = "mt-3 text-[clamp(2.25rem,5.5vw,4.75rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-[var(--case-ink)]";
const container = "mx-auto w-[min(1200px,calc(100%-40px))]";

export default function ChabiCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--case-bg)] text-[var(--case-ink)] selection:bg-[var(--case-accent)] selection:text-[var(--case-deep)]"
      style={caseThemeStyle(chabiTheme)}
    >
      <CaseTopBar />
      <CaseMotion>
        {/* 1. Cover */}
        <section
          className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_55%_at_76%_58%,color-mix(in_srgb,var(--case-accent)_26%,transparent),transparent_70%),radial-gradient(ellipse_55%_50%_at_8%_6%,color-mix(in_srgb,var(--case-secondary)_20%,transparent),transparent_70%),linear-gradient(180deg,var(--case-bg),var(--case-deep))] pt-[clamp(96px,14vh,140px)] pb-16 lg:min-h-svh lg:pb-0"
          aria-labelledby="case-title"
        >
          {/* Faint grid, fading out towards the edges. */}
          <span
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--case-line)_1px,transparent_1px),linear-gradient(90deg,var(--case-line)_1px,transparent_1px)] bg-[size:64px_64px] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
            aria-hidden="true"
          />
          <div className={`${container} grid items-center gap-12 lg:min-h-[calc(100svh-140px)] lg:grid-cols-[1fr_1.05fr] lg:gap-6`}>
            <div className="max-lg:text-center">
              <p className={`${eyebrow} animate-case-rise motion-reduce:animate-none`}>Case study · UI/UX design</p>
              <h1
                className="mt-4 animate-case-rise text-[clamp(5rem,15vw,11.5rem)] font-semibold leading-[0.8] tracking-[-0.09em] [animation-delay:80ms] motion-reduce:animate-none"
                id="case-title"
              >
                Chabi<span className="text-[var(--case-accent)]">.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-[460px] animate-case-rise text-[clamp(1.05rem,1.6vw,1.35rem)] leading-snug font-medium text-[var(--case-muted)] [animation-delay:160ms] motion-reduce:animate-none lg:mx-0">
                Digital gold and silver, bought in a few taps. Designed for India’s daily earners.
              </p>
              <dl className="mx-auto mt-9 grid max-w-[520px] animate-case-rise grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[var(--case-line)] bg-[var(--case-line)] text-left [animation-delay:240ms] motion-reduce:animate-none lg:mx-0">
                {[
                  ["Role", "UI/UX Designer"],
                  ["Scope", "Research to prototype"],
                  ["Platform", "Android + iOS"],
                ].map(([term, detail]) => (
                  <div className="bg-[color-mix(in_srgb,var(--case-deep)_86%,transparent)] px-3.5 py-3 sm:px-4" key={term}>
                    <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--case-muted)]">{term}</dt>
                    <dd className="mt-1 text-[13px] font-semibold leading-tight sm:text-sm">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Three real screens, fanned out. */}
            <div className="relative mx-auto h-[clamp(400px,118vw,560px)] w-full max-w-[640px] lg:h-[min(660px,76svh)]" aria-label="Chabi app screens" role="group">
              <span
                className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-accent)_34%,transparent),transparent_66%)]"
                aria-hidden="true"
              />
              <div className="absolute top-1/2 left-1/2 w-[clamp(132px,34vw,230px)] -translate-x-[122%] -translate-y-[44%] -rotate-[9deg] lg:w-[clamp(170px,15vw,236px)]">
                <PhoneFrame className="animate-case-phone [animation-delay:260ms] motion-reduce:animate-none" src={goldSipScreen} alt="" sizes="(min-width: 1024px) 236px, 34vw" />
              </div>
              <div className="absolute top-1/2 left-1/2 w-[clamp(132px,34vw,230px)] translate-x-[22%] -translate-y-[44%] rotate-[9deg] lg:w-[clamp(170px,15vw,236px)]">
                <PhoneFrame className="animate-case-phone [animation-delay:340ms] motion-reduce:animate-none" src={portfolioScreen} alt="" sizes="(min-width: 1024px) 236px, 34vw" />
              </div>
              <div className="absolute top-1/2 left-1/2 z-10 w-[clamp(168px,44vw,280px)] -translate-x-1/2 -translate-y-1/2 lg:w-[clamp(210px,19vw,290px)]">
                <PhoneFrame className="animate-case-phone [animation-delay:120ms] motion-reduce:animate-none" src={homeScreen} alt="Chabi home screen" sizes="(min-width: 1024px) 290px, 44vw" eager />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Built for */}
        <section className="py-[clamp(88px,12vw,160px)]" aria-labelledby="built-for-title">
          <div className={container}>
            <div className="max-w-[760px]" data-reveal>
              <p className={eyebrow}>Built for</p>
              <h2 className={sectionTitle} id="built-for-title">
                People who save a little, <span className="text-[var(--case-accent)]">every day.</span>
              </h2>
            </div>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="Audience">
              {audience.map(({ label, Icon }) => (
                <li
                  className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[var(--case-line)] bg-[var(--case-surface)] py-2 pr-5 pl-2 text-sm font-semibold sm:text-base"
                  key={label}
                  data-pop
                >
                  <span className="grid size-9 place-items-center rounded-full bg-[color-mix(in_srgb,var(--case-accent)_16%,transparent)] text-[var(--case-accent)]">
                    <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <ul className="mt-14 grid gap-4 sm:grid-cols-3" aria-label="Design goals">
              {goals.map((goal) => (
                <li
                  className="relative overflow-hidden rounded-3xl border border-[var(--case-line)] bg-[linear-gradient(160deg,var(--case-surface-raised),var(--case-surface))] p-6 sm:p-7"
                  key={goal.value}
                  data-reveal
                >
                  <span className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-accent)_24%,transparent),transparent_70%)]" aria-hidden="true" />
                  <p className="text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-none tracking-[-0.07em] text-[var(--case-accent)]"><WithRupee text={goal.value} /></p>
                  <p className="mt-3 text-sm font-medium text-[var(--case-muted)] sm:text-base">{goal.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Process (screens from each step to follow) */}
        <section className="pb-[clamp(72px,9vw,128px)]" aria-labelledby="process-title">
          <div className={container}>
            <div data-reveal>
              <p className={eyebrow}>Process</p>
              <h2 className={sectionTitle} id="process-title">From research to prototype.</h2>
            </div>
            <ol className="relative mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
              <span
                className="pointer-events-none absolute top-[38px] right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--case-accent)_55%,transparent),transparent)] lg:block"
                aria-hidden="true"
              />
              {process.map(({ label, Icon }, index) => (
                <li className="relative rounded-3xl border border-[var(--case-line)] bg-[var(--case-deep)] p-4 sm:p-6" key={label} data-reveal>
                  <span className="relative grid size-11 place-items-center rounded-2xl sm:size-[52px] bg-[var(--case-accent)] text-[var(--case-deep)] shadow-[0_12px_28px_color-mix(in_srgb,var(--case-accent)_30%,transparent)]">
                    <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--case-muted)] sm:mt-6">0{index + 1}</p>
                  <p className="mt-1 text-lg font-semibold tracking-[-0.04em] sm:text-xl">{label}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Screens */}
        <section
          className="relative mx-[clamp(8px,1.6vw,24px)] overflow-hidden rounded-[clamp(28px,4vw,56px)] border border-[var(--case-line)] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,color-mix(in_srgb,var(--case-secondary)_16%,transparent),transparent_70%),var(--case-deep)] py-[clamp(72px,10vw,140px)]"
          aria-labelledby="screens-title"
        >
          <div className={container}>
            <div className="text-center" data-reveal>
              <p className={eyebrow}>Inside the app</p>
              <h2 className={sectionTitle} id="screens-title">Simple by design.</h2>
            </div>
            <ul className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:none] max-md:-mx-5 max-md:px-5 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 lg:gap-14 [&::-webkit-scrollbar]:hidden">
              {screens.map((screen) => (
                <li className="w-[min(68vw,280px)] shrink-0 snap-center md:w-auto" key={screen.title} data-reveal>
                  <div className="relative mx-auto max-w-[300px]">
                    <PhoneFrame src={screen.src} alt={screen.alt} sizes="(min-width: 768px) 300px, 68vw" />
                    {/* Feature callouts, floating over the phone's edges. */}
                    <span
                      className="absolute top-[18%] -left-3 max-w-[78%] rounded-full border border-[color-mix(in_srgb,var(--case-accent)_40%,transparent)] bg-[var(--case-surface-raised)] px-3.5 py-2 text-[12px] font-semibold leading-tight shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:text-[13px] lg:-left-12"
                      data-pop
                    >
                      <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-[var(--case-accent)]" aria-hidden="true" />
                      <WithRupee text={screen.callouts[0]} />
                    </span>
                    <span
                      className="absolute -right-3 bottom-[22%] max-w-[78%] rounded-full border border-[color-mix(in_srgb,var(--case-secondary)_45%,transparent)] bg-[var(--case-surface-raised)] px-3.5 py-2 text-[12px] font-semibold leading-tight shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:text-[13px] lg:-right-12"
                      data-pop
                    >
                      <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-[var(--case-secondary)]" aria-hidden="true" />
                      <WithRupee text={screen.callouts[1]} />
                    </span>
                  </div>
                  <p className="mt-6 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--case-muted)]">{screen.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Design system */}
        <section className="py-[clamp(88px,12vw,160px)]" aria-labelledby="system-title">
          <div className={container}>
            <div data-reveal>
              <p className={eyebrow}>Design system</p>
              <h2 className={sectionTitle} id="system-title">Navy for trust. Gold for value.</h2>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Colour palette">
                {palette.map((swatch) => (
                  <li className="overflow-hidden rounded-3xl border border-[var(--case-line)] bg-[var(--case-deep)]" key={swatch.hex} data-pop>
                    <span className="block h-24 border-b border-[var(--case-line)] sm:h-28" style={{ background: swatch.hex }} aria-hidden="true" />
                    <span className="block px-4 py-3">
                      <span className="block text-sm font-semibold">{swatch.name}</span>
                      <span className="block font-mono text-[11px] text-[var(--case-muted)]">{swatch.hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[28px] border border-[var(--case-line)] bg-[linear-gradient(160deg,var(--case-surface),var(--case-deep))] p-5 sm:p-7" data-reveal>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--case-muted)]">Components · try them</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--case-line)] bg-[var(--case-deep)] px-2.5 py-1 text-[11px] font-semibold">
                    <span className="relative flex size-1.5" aria-hidden="true">
                      <span className="absolute inset-0 rounded-full bg-[var(--case-accent)] opacity-70 motion-safe:animate-ping" />
                      <span className="relative size-1.5 rounded-full bg-[var(--case-accent)]" />
                    </span>
                    <span className="text-[var(--case-accent)]">LIVE</span> <WithRupee text="₹12,829.98/g" />
                  </span>
                </div>
                <div className="mt-6">
                  <ChabiPlayground />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Outro */}
        <section className="pb-[clamp(64px,9vw,112px)]" aria-labelledby="next-title">
          <div className={container}>
            <div
              className="relative overflow-hidden rounded-[32px] border border-[var(--case-line)] bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,color-mix(in_srgb,var(--case-accent)_24%,transparent),transparent_70%),var(--case-surface)] p-7 sm:p-10 lg:p-14"
              data-reveal
            >
              <p className={eyebrow}>Up next</p>
              <h2 className="mt-3 max-w-[720px] text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.06em]" id="next-title">
                The Chabi admin dashboard, built in Next.js. <span className="text-[var(--case-muted)]">Coming soon.</span>
              </h2>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--case-accent)] px-6 text-sm font-semibold text-[var(--case-deep)] transition-[translate,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_14px_30px_color-mix(in_srgb,var(--case-accent)_35%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--case-accent)] motion-reduce:transition-none"
                  href="/"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to the portfolio
                </Link>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--case-line)] px-6 text-sm font-semibold transition-[translate,border-color] duration-200 hover:-translate-y-px hover:border-[var(--case-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--case-accent)] motion-reduce:transition-none"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={16} aria-hidden="true" />
                  {profile.email}
                </a>
              </div>
            </div>
            <p className="mt-8 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--case-muted)]">
              {profile.copyright} · Screens show dummy data
            </p>
          </div>
        </section>
      </CaseMotion>
    </main>
  );
}
