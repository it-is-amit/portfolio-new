import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, ArrowUpRight, Code2, Gauge, ImageDown, LayoutTemplate, Paintbrush, Search, Workflow, X } from "lucide-react";
import { BrowserFrame } from "@/components/case-study/BrowserFrame";
import { CanvasFrame } from "@/components/case-study/CanvasFrame";
import { CaseDock } from "@/components/case-study/CaseDock";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { Mark } from "@/components/case-study/Mark";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { caseThemeStyle, siteCaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";
import figmaBoard from "@/assets/case-studies/websites/figma-board.webp";
import comHome from "@/assets/case-studies/websites/kriscent-com-home.webp";
import inHome from "@/assets/case-studies/websites/kriscent-in-home.webp";
import lighthouseCom from "@/assets/case-studies/websites/lighthouse-com.webp";
import lighthouseIn from "@/assets/case-studies/websites/lighthouse-in.webp";

export const metadata: Metadata = {
  title: `Company websites revamp · Case study | ${profile.name}`,
  description:
    "How Amit Verma revamped two company websites: redesigned in Figma and rebuilt end to end with Next.js, TypeScript, Tailwind and Framer Motion, improving performance, SEO and UX.",
  alternates: { canonical: "/work/websites" },
};

/** In the site's own theme: the two websites appear only inside browser frames. Numbered sections, for the dock's counter. */
const SECTION_COUNT = 6;

const facts = [
  ["Role", "Designer + developer"],
  ["Stack", "Next.js · TypeScript"],
  ["Timeline", "3 months + 15 days"],
  ["Websites", "2, both live"],
] as const;

const process = [
  { step: "Audit", detail: "What made the old sites slow and hard to use" },
  { step: "Redesign", detail: "New structure and UI, designed in Figma" },
  { step: "Build", detail: "Next.js, TypeScript, Tailwind, Framer Motion" },
  { step: "Optimise", detail: "Assets, bundles and SEO" },
  { step: "Launch", detail: "Both sites live" },
];

const problems = [
  {
    site: "kriscent.in",
    kind: "IT services website",
    issues: ["Outdated design", "Poor performance", "Old technology held back SEO", "Unoptimised images and assets", "Heavy CSS and JS bundles"],
  },
  {
    site: "kriscent.com",
    kind: "Ready-made software website",
    issues: ["Unstructured content", "Confusing to find your way around", "Slow to load"],
  },
];

const inChanges: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "Redesigned from scratch", text: "A modern look, designed in Figma around current design trends.", Icon: Paintbrush },
  { title: "Rebuilt in Next.js", text: "Off the old stack and onto Next.js, TypeScript and Tailwind.", Icon: Code2 },
  { title: "Optimised every asset", text: "Compressed images and lighter CSS and JS bundles.", Icon: ImageDown },
  { title: "SEO built in", text: "Modern tech plus on-page SEO work, so search engines read it well.", Icon: Search },
];

const comChanges: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "Restructured the whole site", text: "Clear paths: solutions, how it works, about and clients.", Icon: LayoutTemplate },
  { title: "Practical, guided UX", text: "Visitors pick their industry first and see the software that fits.", Icon: Workflow },
  { title: "Rebuilt for speed and SEO", text: "Next.js, TypeScript and Tailwind, with performance and SEO improved.", Icon: Gauge },
];

/** The real Lighthouse reports, as captured on the live sites (scores repeated in the alt text). */
const results = [
  {
    site: "kriscent.com",
    href: "https://kriscent.com",
    report: lighthouseCom,
    alt: "Google Lighthouse report for kriscent.com: Performance 100, Accessibility 100, Best Practices 96, SEO 100.",
  },
  {
    site: "kriscent.in",
    href: "https://kriscent.in",
    report: lighthouseIn,
    alt: "Google Lighthouse report for kriscent.in: Performance 98, Best Practices 96, SEO 92.",
  },
];

/** The home page's dark section background (as on the Case studies and Tools sections). */
const siteDark =
  "bg-[radial-gradient(ellipse_70%_55%_at_88%_0%,rgba(134,47,231,0.24),transparent_66%),radial-gradient(ellipse_55%_45%_at_6%_34%,rgba(189,143,240,0.09),transparent_70%),linear-gradient(162deg,#171521_0%,#10151e_55%,#191523_100%)]";
const container = "px-[var(--layout-hero-inset)]";
const section = "relative py-[clamp(72px,10vw,136px)]";
const accentText = "text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]";
const label = "font-mono text-[10px] font-semibold tracking-[0.16em] uppercase";
const floatLoop = "motion-safe:animate-case-float group-data-[offscreen]/float:[animation-play-state:paused]";
const gridLines =
  "pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:56px_56px]";

function Mist({ className }: { className: string }) {
  return <span className={`pointer-events-none absolute inset-0 -z-10 ${className}`} aria-hidden="true" />;
}

/** "Visit live site" pill. */
function LiveLink({ href, site, onDark = false }: { href: string; site: string; onDark?: boolean }) {
  return (
    <a
      className={
        onDark
          ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[var(--midnight-ink)] transition-[translate,background-color] duration-200 hover:-translate-y-px hover:bg-[var(--lavender-field)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lavender-mist)] motion-reduce:transition-none"
          : "inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--midnight-ink)] px-5 text-sm font-semibold text-white dark:bg-white dark:text-[var(--midnight-ink)] dark:hover:bg-[var(--orchid-wash)] dark:hover:text-[var(--midnight-ink)] dark:focus-visible:outline-[var(--lavender-mist)] transition-[translate,background-color,box-shadow] duration-200 hover:-translate-y-px hover:bg-[var(--ultra-violet)] hover:shadow-[0_14px_30px_rgba(95,37,158,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none"
      }
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit {site}
      <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Small mono chip: "3 months", "Figma → Next.js". */
function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex min-h-9 items-center rounded-full border border-[rgba(17,24,39,0.12)] bg-white px-3.5 font-mono dark:border-white/12 dark:bg-white/[0.06] text-[10px] font-semibold tracking-[0.12em] text-[var(--graphite)] uppercase">
      {children}
    </span>
  );
}

/** A floating label beside a browser frame. */
function Callout({ text, className, delay }: { text: string; className: string; delay: string }) {
  return (
    <span className={`absolute z-10 ${className}`} data-pop>
      <span
        className={`flex items-center gap-2 rounded-full border border-white bg-white/92 px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap text-[var(--midnight-ink)] dark:border-white/14 dark:bg-[#231d33]/92 dark:text-[#f4f2fa] dark:shadow-[0_16px_34px_-14px_rgba(0,0,0,0.7)] shadow-[0_16px_34px_-14px_rgba(95,37,158,0.5)] sm:text-[13px] ${floatLoop}`}
        style={{ animationDelay: delay }}
      >
        <span className="size-2 rounded-full bg-[var(--voltage-violet)]" aria-hidden="true" />
        {text}
      </span>
    </span>
  );
}

export default function WebsitesCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--surface-warm)] pb-24 text-[var(--midnight-ink)] case-shell dark:text-[#f4f2fa] dark:selection:bg-[var(--ultra-violet)] dark:selection:text-white selection:bg-[var(--lavender-field)] selection:text-[var(--midnight-ink)]"
      style={caseThemeStyle(siteCaseTheme)}
    >
      <CaseMotion>
        {/* Cover: a dark violet card, the two new homepages fanned in browser windows. */}
        <section
          className="group/float px-[var(--layout-hero-inset)] pt-[var(--layout-hero-inset)]"
          aria-labelledby="case-title"
          data-float-scope
          data-dock-label="Case study"
        >
          <div
            className={`relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] border border-white/10 ${siteDark} text-white lg:h-[clamp(600px,calc(88svh-var(--layout-hero-inset)),880px)]`}
          >
            <span className={`${gridLines} opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_65%_50%,black,transparent)]`} aria-hidden="true" />
            <div className="grid h-full gap-8 px-[clamp(22px,5vw,72px)] pt-[clamp(44px,8vw,64px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-4 lg:pt-0">
              <div className="relative z-10 lg:pb-6">
                <p className="animate-case-rise font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--lavender-mist)] uppercase motion-reduce:animate-none sm:text-[11px]">
                  Case study · Company websites
                </p>
                <h1
                  className="mt-3 animate-case-rise text-[clamp(3.25rem,7vw,7.25rem)] leading-[0.86] font-semibold tracking-[-0.085em] [animation-delay:80ms] motion-reduce:animate-none"
                  id="case-title"
                >
                  Company websites, <span className="text-[var(--lavender-mist)]">revamped.</span>
                </h1>
                <p className="mt-5 max-w-[480px] animate-case-rise text-[clamp(1rem,1.5vw,1.25rem)] leading-snug font-medium text-white/75 [animation-delay:160ms] motion-reduce:animate-none">
                  Two company websites I redesigned in Figma and rebuilt end to end in Next.js: faster, clearer and easier to find on Google.
                </p>
                <dl className="mt-8 grid max-w-[480px] animate-case-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 [animation-delay:240ms] motion-reduce:animate-none">
                  {facts.map(([term, detail]) => (
                    <div className="bg-[rgba(23,21,33,0.86)] px-4 py-3" key={term}>
                      <dt className="font-mono text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">{term}</dt>
                      <dd className="mt-1 text-sm leading-tight font-semibold">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Two windows rise from below the card's edge, then hover in place. */}
              <div className="relative h-[clamp(330px,96vw,540px)] lg:h-full" role="group" aria-label="The two revamped websites">
                <span
                  className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(134,47,231,0.34),transparent_66%)]"
                  aria-hidden="true"
                />
                <div className="absolute top-[24%] right-[-4%] w-[84%] rotate-[4deg] lg:top-[20%] lg:right-[-8%]">
                  <div className="animate-case-phone [animation-delay:380ms] motion-reduce:animate-none">
                    <div className={`${floatLoop} [animation-delay:-3s] [animation-duration:7s]`}>
                      <BrowserFrame src={comHome} alt="The revamped kriscent.com homepage" url="kriscent.com" sizes="(min-width: 1024px) 46vw, 84vw" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-[8%] left-[-2%] z-10 w-[84%] -rotate-[3deg] lg:bottom-[18%] lg:left-[-4%]">
                  <div className="animate-case-phone [animation-delay:220ms] motion-reduce:animate-none">
                    <div className={floatLoop}>
                      <BrowserFrame src={inHome} alt="The revamped kriscent.in homepage" url="kriscent.in" sizes="(min-width: 1024px) 46vw, 84vw" eager />
                    </div>
                  </div>
                </div>
                {/* Real score: kriscent.com, Lighthouse performance. */}
                <div className="absolute top-[2%] left-0 z-20 lg:top-[12%] lg:left-[2%]">
                  <div className="animate-case-rise [animation-delay:700ms] motion-reduce:animate-none">
                    <div className={`flex items-center gap-3 rounded-2xl border border-white/15 bg-[rgba(23,21,33,0.82)] py-2 pr-4 pl-2 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md ${floatLoop} [animation-delay:-1.5s]`}>
                      <span className="grid size-11 place-items-center rounded-full border-[3px] border-[var(--lavender-mist)] text-sm font-bold tabular-nums">100</span>
                      <span className="leading-tight">
                        <span className="block text-[13px] font-semibold">Lighthouse performance</span>
                        <span className="block font-mono text-[10px] text-white/55">kriscent.com</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 Project overview: the statement, then my process as a line that draws itself. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="overview-title" data-dock-label="Project overview" data-dock-index="01">
          <Mist className="bg-[radial-gradient(ellipse_42%_48%_at_96%_8%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_36%_40%_at_0%_96%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="01"
              eyebrow="Project overview"
              id="overview-title"
              layout="split"
              title={<>Two sites, <span className={accentText}>end to end.</span></>}
              intro="Kriscent’s two company websites: kriscent.in for IT services and hiring, kriscent.com for ready-made software."
            />
            <p className="mt-12 max-w-[1100px] text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.1] font-semibold tracking-[-0.055em] text-balance sm:mt-16" data-heading>
              I <Mark tone="violet">designed both websites in Figma</Mark> and <Mark tone="violet">coded them end to end</Mark>, from the first audit to launch.
            </p>

            <div className="relative mt-[clamp(48px,7vw,88px)] rounded-[clamp(24px,3vw,36px)] border border-white bg-white p-[clamp(22px,3.4vw,44px)] dark:border-white/10 dark:bg-[#1c1728] dark:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.8)] shadow-[0_30px_60px_-34px_rgba(17,24,39,0.28)]" data-reveal>
              <p className={`${label} text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]`}>How I worked</p>
              <ol className="relative mt-8 grid gap-6 lg:grid-cols-5 lg:gap-4">
                <span className="absolute bg-[rgba(17,24,39,0.1)] max-lg dark:bg-white/12:top-2 max-lg:bottom-2 max-lg:left-[17px] max-lg:w-px lg:inset-x-[10%] lg:top-[17px] lg:h-px" aria-hidden="true" />
                <span
                  className="absolute origin-top bg-[linear-gradient(var(--voltage-violet),var(--lavender-mist))] max-lg:top-2 max-lg:bottom-2 max-lg:left-[17px] max-lg:w-px lg:inset-x-[10%] lg:top-[17px] lg:h-px lg:origin-left lg:bg-[linear-gradient(90deg,var(--voltage-violet),var(--lavender-mist))]"
                  data-progress
                  aria-hidden="true"
                />
                {process.map(({ step, detail }, index) => (
                  <li className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center" key={step}>
                    <span
                      className="grid size-[35px] shrink-0 place-items-center rounded-full bg-[var(--voltage-violet)] font-mono text-[11px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(134,47,231,0.7)]"
                      data-pop
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-lg leading-tight font-semibold tracking-[-0.03em]">{step}</span>
                      <span className="mt-1 block text-sm leading-snug font-medium text-[var(--graphite)]">{detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 02 What was broken: full-bleed dark violet band, one card per old site. */}
        <section
          className={`relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="broken-title"
          data-dock-label="What was broken"
          data-dock-index="02"
        >
          <span className={`${gridLines} opacity-50 [mask-image:radial-gradient(ellipse_80%_45%_at_50%_10%,black,transparent)]`} aria-hidden="true" />
          <div className={container}>
            <p className={`${label} text-[var(--lavender-mist)] sm:text-[11px]`} data-reveal>
              02 / The problem
            </p>
            <h2 className="mt-4 text-[clamp(3.5rem,12vw,12rem)] leading-[0.82] font-semibold tracking-[-0.09em]" id="broken-title" data-split>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block" data-word>
                  What was
                </span>
              </span>{" "}
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block text-[var(--lavender-mist)]" data-word>
                  broken.
                </span>
              </span>
            </h2>
            <p className="mt-8 max-w-[760px] text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.25] font-medium tracking-[-0.03em] text-white/85 lg:mt-12" data-heading>
              Two sites, two problems. One was <Mark tone="violetSolid" className="text-white">outdated and slow</Mark>, the other{" "}
              <Mark tone="violetSolid" className="text-white">unstructured and confusing</Mark>.
            </p>
            <div className="mt-[clamp(48px,7vw,96px)] grid gap-5 md:grid-cols-2 lg:gap-8">
              {problems.map(({ site, kind, issues }, index) => (
                <article
                  className="relative isolate overflow-hidden rounded-[clamp(24px,3vw,36px)] border border-white/12 bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,rgba(134,47,231,0.2),transparent_70%),linear-gradient(155deg,#231d33,#1a1726_55%,#141320)] p-[clamp(22px,3.2vw,44px)]"
                  key={site}
                  data-reveal
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={`${label} text-white/50`}>Old site 0{index + 1}</p>
                      <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)] leading-none font-semibold tracking-[-0.06em]">{site}</h3>
                      <p className="mt-2 text-sm font-medium text-white/60">{kind}</p>
                    </div>
                    <span className="w-fit bg-[linear-gradient(165deg,var(--lavender-mist),rgba(134,47,231,0.15))] bg-clip-text pr-[0.1em] text-[clamp(3.5rem,6vw,5.5rem)] leading-[0.8] font-semibold tracking-[-0.09em] text-transparent" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <ul className="mt-8 grid gap-3">
                    {issues.map((issue) => (
                      <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] font-semibold sm:text-base" key={issue} data-pop>
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--lavender-mist)]">
                          <X size={14} strokeWidth={2.6} aria-hidden="true" />
                        </span>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 Revamp 01, kriscent.in: domain as the display title, a large framed homepage with callouts, then the changes. */}
        <section className={`${section} group/float isolate overflow-clip`} id="revamp-in" aria-labelledby="in-title" data-float-scope data-dock-label="Revamp: kriscent.in" data-dock-index="03">
          <Mist className="bg-[radial-gradient(ellipse_50%_40%_at_50%_60%,color-mix(in_srgb,var(--lavender-mist)_18%,transparent),transparent_70%)]" />
          <div className={container}>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <p className={`${label} text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)] sm:text-[11px]`} data-heading>
                  03 / Revamp 01 · IT services website
                </p>
                <h2 className="mt-3 w-fit pr-[0.06em] text-[clamp(3.5rem,10vw,9.5rem)] leading-[0.85] font-semibold tracking-[-0.085em]" id="in-title" data-heading>
                  kriscent<span className={accentText}>.in</span>
                </h2>
              </div>
              <div className="flex flex-col gap-5 lg:items-end lg:pb-3" data-heading>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  <Chip>3 months</Chip>
                  <Chip>Figma to Next.js</Chip>
                  <Chip>Design + code</Chip>
                </div>
                <LiveLink href="https://kriscent.in" site="kriscent.in" />
              </div>
            </div>

            <div className="relative mx-auto mt-12 max-w-[1120px] sm:mt-16">
              <span
                className="pointer-events-none absolute inset-x-[6%] top-[12%] -bottom-[6%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(134,47,231,0.28),transparent_70%)]"
                aria-hidden="true"
              />
              <div data-tilt>
                <BrowserFrame src={inHome} alt="The revamped kriscent.in homepage: an AI services hero with a circuit-board visual and four service highlights" url="kriscent.in" sizes="(min-width: 1180px) 1120px, 92vw" />
              </div>
              <Callout text="Rebuilt in Next.js" className="top-[22%] -left-2 max-sm:hidden sm:-left-6 lg:-left-16" delay="0s" />
              <Callout text="Optimised assets" className="top-[46%] -right-2 max-sm:hidden sm:-right-6 lg:-right-16" delay="-2s" />
              <Callout text="Modern redesign" className="-bottom-4 left-[12%] max-sm:hidden" delay="-4s" />
            </div>

            <ul className="mt-[clamp(48px,7vw,88px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {inChanges.map(({ title, text, Icon }, index) => (
                <li className="rounded-[26px] border border-white bg-white p-6 dark:border-white/10 dark:bg-[#1c1728] dark:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.8)] shadow-[0_24px_50px_-32px_rgba(17,24,39,0.28)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_34px_60px_-32px_rgba(95,37,158,0.35)] motion-reduce:transition-none" key={title} data-reveal>
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-[var(--lavender-field)] text-[var(--ultra-violet)] dark:bg-white/[0.08] dark:text-[var(--orchid-wash)]">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--graphite)]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl leading-tight font-semibold tracking-[-0.04em]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 Revamp 02, kriscent.com: mirrored split, sticky story on the left, the framed homepage on a lavender stage. */}
        <section className={`${section} group/float isolate overflow-clip pt-0`} id="revamp-com" aria-labelledby="com-title" data-float-scope data-dock-label="Revamp: kriscent.com" data-dock-index="04">
          <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-[clamp(40px,5vw,96px)]`}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className={`${label} text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)] sm:text-[11px]`} data-heading>
                04 / Revamp 02 · Ready-made software website
              </p>
              <h2 className="mt-3 w-fit pr-[0.06em] text-[clamp(3rem,7vw,7rem)] leading-[0.85] font-semibold tracking-[-0.085em]" id="com-title" data-heading>
                kriscent<span className={accentText}>.com</span>
              </h2>
              <div className="mt-6 flex flex-wrap gap-2" data-heading>
                <Chip>15 days</Chip>
                <Chip>New structure</Chip>
                <Chip>Design + code</Chip>
              </div>
              <ol className="mt-10 grid gap-6">
                {comChanges.map(({ title, text, Icon }) => (
                  <li className="flex gap-4" key={title} data-reveal>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--voltage-violet)] text-white shadow-[0_12px_26px_-10px_rgba(134,47,231,0.7)]">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xl leading-tight font-semibold tracking-[-0.04em]">{title}</span>
                      <span className="mt-1.5 block text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-10" data-reveal>
                <LiveLink href="https://kriscent.com" site="kriscent.com" />
              </div>
            </div>

            <div className="relative">
              <div
                className="relative isolate overflow-hidden rounded-[clamp(26px,3.4vw,44px)] dark:bg-[radial-gradient(ellipse_70%_60%_at_80%_10%,rgba(189,143,240,0.22),transparent_70%),linear-gradient(150deg,#2b2045,#221a37_60%,#1a1528)] dark:ring-1 dark:ring-white/10 dark:ring-inset bg-[radial-gradient(ellipse_70%_60%_at_80%_10%,rgba(255,255,255,0.7),transparent_70%),linear-gradient(150deg,var(--lavender-field),#d9bff8_60%,var(--orchid-wash))] px-[clamp(18px,4vw,56px)] py-[clamp(48px,7vw,96px)]"
                data-reveal
              >
                <span className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(95,37,158,0.18)_1px,transparent_1.4px)] dark:bg-[radial-gradient(rgba(189,143,240,0.2)_1px,transparent_1.4px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" aria-hidden="true" />
                <div className="relative mx-auto -rotate-[1.5deg]">
                  <BrowserFrame
                    src={comHome}
                    alt="The revamped kriscent.com homepage: “Ready-made software. Live in 15 days.” with an industry picker"
                    url="kriscent.com"
                    sizes="(min-width: 1024px) 52vw, 88vw"
                  />
                </div>
              </div>
              <Callout text="Industry picker" className="top-[16%] -left-2 max-sm:hidden lg:-left-10" delay="-1s" />
              <Callout text="Search with Ctrl K" className="-right-2 bottom-[18%] max-sm:hidden lg:-right-8" delay="-3s" />
            </div>
          </div>
        </section>

        {/* 05 Designed in Figma: the board, small, just to show the work. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="figma-title" data-dock-label="Designed in Figma" data-dock-index="05">
          <span
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(17,24,39,0.14)_1px,transparent_1.4px)] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1.4px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_55%,black,transparent)]"
            aria-hidden="true"
          />
          <div className={container}>
            <SectionHeading
              index="05"
              eyebrow="Designed in Figma"
              id="figma-title"
              layout="center"
              title={<>Designed first, <span className={accentText}>then built.</span></>}
              intro={
                <>
                  Every page started in Figma: <Mark tone="violet">four homepage flows</Mark>, then the about, hire and career pages.
                </>
              }
            />
            <div className="mx-auto mt-12 flex justify-center sm:mt-16" data-tilt>
              <CanvasFrame src={figmaBoard} alt="The Figma file for the website revamp: four homepage flows, plus about, hire talent and career pages" label="Kriscent websites" sizes="(min-width: 860px) 805px, 92vw" />
            </div>
          </div>
        </section>

        {/* 06 Results: the real Lighthouse reports of both live sites. */}
        <section
          className={`relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="results-title"
          data-dock-label="Results"
          data-dock-index="06"
        >
          <span className={`${gridLines} opacity-40 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,black,transparent)]`} aria-hidden="true" />
          <div className={container}>
            <SectionHeading
              index="06"
              eyebrow="Results"
              id="results-title"
              layout="split"
              onDark
              ghost={false}
              title={<>Green across <span className="text-[var(--lavender-mist)]">the board.</span></>}
              intro="The real Google Lighthouse reports of both live websites after the revamp. Every score is 90 or above."
            />
            <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-2 lg:gap-8">
              {results.map(({ site, href, report, alt }) => (
                <article className="rounded-[clamp(24px,3vw,36px)] border border-white/12 bg-white/[0.04] p-[clamp(14px,2vw,28px)]" key={site} data-reveal>
                  <div className="flex items-center justify-between gap-4 px-[clamp(6px,0.8vw,12px)] pt-[clamp(6px,0.8vw,12px)]">
                    <h3 className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-none font-semibold tracking-[-0.055em]">{site}</h3>
                    <a
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 px-3.5 text-[13px] font-semibold text-white/80 transition-colors duration-200 hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lavender-mist)] motion-reduce:transition-none"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live site
                      <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only">: {site} (opens in a new tab)</span>
                    </a>
                  </div>
                  <figure className="m-0 mt-[clamp(14px,1.8vw,24px)]">
                    <div className="overflow-hidden rounded-[clamp(12px,1.4vw,20px)] border border-white/10 bg-[#212121] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                      <Image className="block h-auto w-full" src={report} alt={alt} sizes="(min-width: 1024px) 46vw, 92vw" />
                    </div>
                    <figcaption className="mt-3 px-[clamp(6px,0.8vw,12px)] font-mono text-[10px] font-semibold tracking-[0.12em] text-white/60 uppercase">
                      Google Lighthouse · real report
                    </figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="relative isolate overflow-clip pt-[clamp(88px,12vw,160px)] pb-10" aria-labelledby="close-title" data-dock-label="Thanks for reading">
          <Mist className="bg-[radial-gradient(ellipse_50%_60%_at_50%_30%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_30%_40%_at_80%_70%,color-mix(in_srgb,var(--voltage-violet)_10%,transparent),transparent_70%)]" />
          <div className={`${container} text-center`}>
            <h2 className="mx-auto max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.085em]" id="close-title" data-heading>
              Thanks for reading. <span className={accentText}>Let’s build yours.</span>
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row" data-reveal>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--midnight-ink)] px-6 text-sm font-semibold text-white dark:bg-white dark:text-[var(--midnight-ink)] dark:hover:bg-[var(--orchid-wash)] dark:hover:text-[var(--midnight-ink)] dark:focus-visible:outline-[var(--lavender-mist)] transition-[translate,box-shadow,background-color] duration-200 hover:-translate-y-px hover:bg-[var(--ultra-violet)] hover:shadow-[0_14px_30px_rgba(95,37,158,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(17,24,39,0.14)] bg-white px-6 text-sm font-semibold dark:border-white/15 dark:bg-white/[0.06] dark:text-[#f4f2fa] dark:hover:border-[var(--orchid-wash)] dark:hover:text-[var(--orchid-wash)] dark:focus-visible:outline-[var(--lavender-mist)] transition-[translate,border-color] duration-200 hover:-translate-y-px hover:border-[var(--ultra-violet)] hover:text-[var(--ultra-violet)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none"
                href="/"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to portfolio
              </Link>
            </div>
            <p className="mt-12 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--graphite)] uppercase">{profile.copyright} · Screens show the live websites</p>
          </div>
        </section>
      </CaseMotion>
      <CaseDock total={SECTION_COUNT} name="Websites" />
    </main>
  );
}
