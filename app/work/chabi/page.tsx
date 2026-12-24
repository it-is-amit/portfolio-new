import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bike,
  Car,
  Feather,
  GraduationCap,
  HardHat,
  House,
  MousePointerClick,
  Smartphone,
} from "lucide-react";
import { CanvasFrame } from "@/components/case-study/CanvasFrame";
import { CaseDock } from "@/components/case-study/CaseDock";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { Mark } from "@/components/case-study/Mark";
import { PhoneFrame } from "@/components/case-study/PhoneFrame";
import { WithRupee } from "@/components/case-study/Rupee";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { caseThemeStyle, type CaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";
import figmaBoard from "@/assets/case-studies/chabi/figma-board.webp";
import goldSipScreen from "@/assets/case-studies/chabi/gold-sip.webp";
import homeScreen from "@/assets/case-studies/chabi/home.webp";
import portfolioScreen from "@/assets/case-studies/chabi/portfolio.webp";
import appMap from "@/assets/case-studies/chabi/wireframe-app-map.webp";
import buyGoldFlow from "@/assets/case-studies/chabi/wireframe-buy-gold.webp";
import dailyFlow from "@/assets/case-studies/chabi/wireframe-daily-sip.webp";
import monthlyFlow from "@/assets/case-studies/chabi/wireframe-monthly-sip.webp";
import { ChabiPlayground } from "./ChabiPlayground";
import { inter } from "./fonts";

export const metadata: Metadata = {
  title: `Chabi · UI/UX case study | ${profile.name}`,
  description:
    "How Amit Verma designed Chabi, a digital gold and silver app for daily wage workers, auto rickshaw drivers and delivery workers: the challenge, the users, wireframes, design system and the full Figma app.",
  alternates: { canonical: "/work/chabi" },
};

/** Chabi's own palette, sampled from the app's screens. Used for the cover, the challenge, the UI stage and accents only. */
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

/** Numbered sections, for the dock's counter. */
const SECTION_COUNT = 7;

const facts = [
  ["Role", "UI/UX Designer"],
  ["Platform", "Android + iOS"],
  ["Scope", "Research to prototype"],
  ["Tool", "Figma"],
] as const;

const overview = [
  { term: "What it is", detail: "A fintech mobile app to buy digital gold and silver in a few taps." },
  { term: "Who it’s for", detail: "Daily wage workers, auto rickshaw drivers, delivery workers and lower-middle-class families." },
  { term: "Platform", detail: "Android and iOS." },
  { term: "What it does", detail: "Buy gold and silver from ₹10, save daily, weekly or monthly, track savings and learn with short videos." },
] as const;

const myWork = ["User research", "Personas", "App structure", "Wireframes", "UI design", "Design system", "Prototype"];

const audience: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "Daily wage workers", Icon: HardHat },
  { label: "Auto rickshaw drivers", Icon: Car },
  { label: "Delivery workers", Icon: Bike },
];

const challenges: Array<{ title: string; text: string; solution: string; Icon: LucideIcon }> = [
  {
    title: "Users with little formal education",
    text: "Long text and finance words would lose them before they ever invest.",
    solution: "Pictures over words: 3D gold and silver, clear icons, big rupee amounts, short labels and a language choice at sign-up.",
    Icon: GraduationCap,
  },
  {
    title: "People who rarely use a smartphone",
    text: "Many barely use apps at all, so nothing could feel new or tricky.",
    solution: "One main action per screen, big thumb-sized buttons, slide to confirm, and how-to videos in Learn.",
    Icon: Smartphone,
  },
  {
    title: "Invest in just 2 to 3 taps",
    text: "Buying gold or silver had to take seconds, not forms.",
    solution: "Tap an amount, choose UPI AutoPay, slide to pay. Done.",
    Icon: MousePointerClick,
  },
  {
    title: "Light enough for any phone",
    text: "It had to run smoothly on low-end devices too.",
    solution: "Simple flat layouts, a dark navy base and few heavy effects, so screens stay fast on budget phones.",
    Icon: Feather,
  },
];

const personas: Array<{ title: string; Icon: LucideIcon; plan: string; rhythm: "daily" | "weekly" | "monthly"; rows: Array<[string, string]> }> = [
  {
    title: "Daily wage worker",
    Icon: HardHat,
    plan: "Daily SIP",
    rhythm: "daily",
    rows: [
      ["Earns", "Every day"],
      ["Goal", "Put a little aside each day"],
      ["Pain point", "Investing looks complex and costly"],
      ["Needs", "Tiny daily savings, no paperwork"],
    ],
  },
  {
    title: "Delivery partner",
    Icon: Bike,
    plan: "Weekly SIP",
    rhythm: "weekly",
    rows: [
      ["Earns", "Per delivery"],
      ["Goal", "Save between shifts"],
      ["Pain point", "No time for long forms"],
      ["Needs", "A buy in a few taps"],
    ],
  },
  {
    title: "Lower-middle-class family",
    Icon: House,
    plan: "Monthly SIP",
    rhythm: "monthly",
    rows: [
      ["Earns", "A monthly salary"],
      ["Goal", "Gold for festivals and weddings"],
      ["Pain point", "Physical gold needs a big sum and trust in purity"],
      ["Needs", "Small buys with purity assured"],
    ],
  },
];

const palette = [
  { name: "Navy", hex: "#002B5B", light: false, why: "Trust, like a bank" },
  { name: "Deep navy", hex: "#001F45", light: false, why: "Depth for cards" },
  { name: "Royal blue", hex: "#276CBA", light: false, why: "Chips and actions" },
  { name: "Sky", hex: "#4FBFFB", light: true, why: "What’s selected" },
  { name: "Gold", hex: "#FFC72C", light: true, why: "Value and the next step" },
  { name: "Silver", hex: "#C5CCD0", light: true, why: "The second metal" },
] as const;

const typeWeights = [
  { weight: 400, name: "Regular", use: "Body and labels" },
  { weight: 500, name: "Medium", use: "Buttons" },
  { weight: 600, name: "SemiBold", use: "Titles" },
  { weight: 700, name: "Bold", use: "Amounts" },
] as const;

/** The module groups on the Figma board. */
const modules = [
  "Splash screen",
  "Auth & onboarding",
  "Language & security",
  "Homepage",
  "Profile",
  "Life goals",
  "Nominee",
  "Notifications & prices",
  "Portfolio",
  "Refer & earn",
  "Learn & earn",
  "One time buy",
  "Set SIP",
  "Purchase flow",
  "Help center",
  "Ticketing system",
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

/** Full width with the home hero's inset, so sections line up with the cover card at every screen size. */
const container = "px-[var(--layout-hero-inset)]";
const section = "relative py-[clamp(72px,10vw,136px)]";
/**
 * Two palettes, never mixed in one block: the page is in the site's theme (ivory, ink, violet, and the home
 * page's dark violet bands); only the three product moments (cover, design system, final product) are Chabi
 * navy and gold.
 */
const accentText = "text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]";
/** The home page's dark section background (as on the Case studies and Tools sections). */
const siteDark =
  "bg-[radial-gradient(ellipse_70%_55%_at_88%_0%,rgba(134,47,231,0.24),transparent_66%),radial-gradient(ellipse_55%_45%_at_6%_34%,rgba(189,143,240,0.09),transparent_70%),linear-gradient(162deg,#171521_0%,#10151e_55%,#191523_100%)]";
const label = "font-mono text-[10px] font-semibold tracking-[0.16em] uppercase";
/** Float loops pause while their section is off screen (see CaseMotion's data-float-scope). */
const floatLoop = "motion-safe:animate-case-float group-data-[offscreen]/float:[animation-play-state:paused]";

/** Soft colour wash behind a section: static radial gradients (no blur filter), so it costs nothing to scroll. */
function Mist({ className }: { className: string }) {
  return <span className={`pointer-events-none absolute inset-0 -z-10 ${className}`} aria-hidden="true" />;
}

export default function ChabiCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--surface-warm)] pb-24 text-[var(--midnight-ink)] case-shell dark:text-[#f4f2fa] dark:selection:bg-[var(--ultra-violet)] dark:selection:text-white selection:bg-[var(--lavender-field)] selection:text-[var(--midnight-ink)]"
      style={caseThemeStyle(chabiTheme)}
    >
      <CaseMotion>
        {/* Cover: a full-width card like the home hero, in Chabi's colours. */}
        <section
          className="group/float px-[var(--layout-hero-inset)] pt-[var(--layout-hero-inset)]"
          aria-labelledby="case-title"
          data-float-scope
          data-dock-label="Case study"
        >
          <div className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] border border-white/75 dark:border-white/10 bg-[radial-gradient(ellipse_55%_70%_at_78%_72%,color-mix(in_srgb,var(--case-primary)_45%,transparent),transparent_70%),radial-gradient(ellipse_50%_60%_at_6%_0%,color-mix(in_srgb,var(--case-secondary)_24%,transparent),transparent_70%),linear-gradient(160deg,var(--case-surface),var(--case-bg)_45%,var(--case-deep))] text-white lg:h-[clamp(600px,calc(88svh-var(--layout-hero-inset)),880px)]">
            <span
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--case-line)_1px,transparent_1px),linear-gradient(90deg,var(--case-line)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_75%_70%_at_60%_50%,black,transparent)]"
              aria-hidden="true"
            />
            <div className="grid h-full gap-6 px-[clamp(22px,5vw,72px)] pt-[clamp(44px,8vw,64px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-4 lg:pt-0">
              <div className="lg:pb-6">
                <p className="animate-case-rise font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--case-accent)] uppercase motion-reduce:animate-none sm:text-[11px]">
                  Case study · Fintech mobile app
                </p>
                <h1
                  className="mt-3 animate-case-rise text-[clamp(4.5rem,12vw,9.5rem)] font-semibold leading-[0.82] tracking-[-0.09em] [animation-delay:80ms] motion-reduce:animate-none"
                  id="case-title"
                >
                  Chabi<span className="text-[var(--case-accent)]">.</span>
                </h1>
                <p className="mt-5 max-w-[470px] animate-case-rise text-[clamp(1rem,1.5vw,1.25rem)] leading-snug font-medium text-white/75 [animation-delay:160ms] motion-reduce:animate-none">
                  Digital gold and silver for India’s daily earners, bought in a few taps. I designed it from the first research to the final prototype.
                </p>
                <dl className="mt-8 grid max-w-[480px] animate-case-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 [animation-delay:240ms] motion-reduce:animate-none">
                  {facts.map(([term, detail]) => (
                    <div className="bg-[color-mix(in_srgb,var(--case-deep)_82%,transparent)] px-4 py-3" key={term}>
                      <dt className="font-mono text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">{term}</dt>
                      <dd className="mt-1 text-sm font-semibold leading-tight">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Three screens rise from below the card's edge, then hover in place. */}
              <div className="relative h-[clamp(380px,112vw,520px)] lg:h-full" role="group" aria-label="Chabi app screens">
                <span
                  className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-secondary)_30%,transparent),transparent_66%)]"
                  aria-hidden="true"
                />
                <div className="absolute top-[56%] left-1/2 w-[clamp(124px,32vw,214px)] -translate-x-[118%] -translate-y-1/2 -rotate-[7deg] lg:w-[clamp(160px,13.5vw,224px)]">
                  <div className="animate-case-phone [animation-delay:340ms] motion-reduce:animate-none">
                    <div className={`${floatLoop} [animation-delay:-2s] [animation-duration:7s]`}>
                      <PhoneFrame src={goldSipScreen} alt="" sizes="(min-width: 1024px) 224px, 32vw" />
                    </div>
                  </div>
                </div>
                <div className="absolute top-[56%] left-1/2 w-[clamp(124px,32vw,214px)] translate-x-[18%] -translate-y-1/2 rotate-[7deg] lg:w-[clamp(160px,13.5vw,224px)]">
                  <div className="animate-case-phone [animation-delay:440ms] motion-reduce:animate-none">
                    <div className={`${floatLoop} [animation-delay:-4s] [animation-duration:6.5s]`}>
                      <PhoneFrame src={portfolioScreen} alt="" sizes="(min-width: 1024px) 224px, 32vw" />
                    </div>
                  </div>
                </div>
                <div className="absolute top-[52%] left-1/2 z-10 w-[clamp(156px,41vw,264px)] -translate-x-1/2 -translate-y-1/2 lg:w-[clamp(200px,17vw,280px)]">
                  <div className="animate-case-phone [animation-delay:200ms] motion-reduce:animate-none">
                    <div className={floatLoop}>
                      <PhoneFrame src={homeScreen} alt="Chabi home screen" sizes="(min-width: 1024px) 280px, 41vw" eager />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 Project overview: editorial split. Sticky heading on the left, statement and spec sheet on the right. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="overview-title" data-dock-label="Project overview" data-dock-index="01">
          <Mist className="bg-[radial-gradient(ellipse_42%_48%_at_96%_8%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_36%_40%_at_0%_96%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[clamp(40px,6vw,120px)]`}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <SectionHeading index="01" eyebrow="Project overview" id="overview-title" ghost={false} title={<>Project <span className={accentText}>overview.</span></>} />
              <span
                className="pointer-events-none mt-6 hidden w-fit bg-[linear-gradient(160deg,color-mix(in_srgb,var(--voltage-violet)_26%,transparent),color-mix(in_srgb,var(--lavender-mist)_6%,transparent)_80%)] dark:bg-[linear-gradient(160deg,color-mix(in_srgb,var(--lavender-mist)_26%,transparent),color-mix(in_srgb,var(--lavender-mist)_4%,transparent)_80%)] bg-clip-text pr-[0.14em] text-[clamp(9rem,15vw,15rem)] leading-[0.8] font-semibold tracking-[-0.1em] text-transparent select-none lg:block"
                aria-hidden="true"
              >
                01
              </span>
            </div>
            <div>
              <p className="text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-balance" data-heading>
                A <Mark tone="violet">fintech app</Mark> that helps India’s daily earners buy <Mark tone="violet">digital gold and silver</Mark> from{" "}
                <WithRupee text="₹10" />, in a few taps.
              </p>
              <dl className="mt-12 grid sm:grid-cols-2 sm:gap-x-10">
                {overview.map(({ term, detail }) => (
                  <div className="border-t border-[rgba(17,24,39,0.12)] py-6 dark:border-white/10" key={term} data-reveal>
                    <dt className={`${label} text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]`}>{term}</dt>
                    <dd className="mt-2.5 text-lg leading-snug font-semibold tracking-[-0.025em]">
                      <WithRupee text={detail} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* My role: what I did, as a process line that draws itself with the scroll. */}
          <div className={`${container} mt-[clamp(56px,8vw,104px)]`}>
            <div
              className={`relative isolate overflow-hidden rounded-[clamp(26px,3.4vw,44px)] ${siteDark} p-[clamp(24px,4vw,56px)] text-white shadow-[0_40px_80px_-40px_rgba(23,21,33,0.7)] dark:ring-1 dark:ring-white/10 dark:ring-inset`}
              data-reveal
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className={`${label} text-[var(--lavender-mist)]`}>My role</p>
                  <p className="mt-3 text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[0.98] font-semibold tracking-[-0.06em]">
                    I designed Chabi <span className="text-[var(--lavender-mist)]">end to end</span> in Figma.
                  </p>
                </div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-white/55 uppercase">UI/UX Designer · Android + iOS</p>
              </div>
              <ol className="relative mt-10 grid gap-5 lg:mt-14 lg:grid-cols-7 lg:gap-3">
                <span className="absolute bg-white/12 max-lg:top-2 max-lg:bottom-2 max-lg:left-[15px] max-lg:w-px lg:inset-x-[7%] lg:top-[15px] lg:h-px" aria-hidden="true" />
                <span
                  className="absolute origin-top bg-[linear-gradient(var(--voltage-violet),var(--lavender-mist))] lg:bg-[linear-gradient(90deg,var(--voltage-violet),var(--lavender-mist))] max-lg:top-2 max-lg:bottom-2 max-lg:left-[15px] max-lg:w-px lg:inset-x-[7%] lg:top-[15px] lg:h-px lg:origin-left"
                  data-progress
                  aria-hidden="true"
                />
                {myWork.map((item, index) => (
                  <li className="relative flex items-center gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center" key={item}>
                    <span
                      className="grid size-[31px] shrink-0 place-items-center rounded-full border border-[var(--lavender-mist)] bg-[#171521] font-mono text-[10px] font-bold text-[var(--lavender-mist)]"
                      data-pop
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] leading-tight font-semibold">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 02 The challenge: full-bleed dark violet band (the home page's dark sections), with a stacking deck of challenges. */}
        <section
          className={`relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="challenge-title"
          data-dock-label="The challenge"
          data-dock-index="02"
        >
          <Mist className="bg-[radial-gradient(ellipse_50%_30%_at_70%_100%,color-mix(in_srgb,var(--voltage-violet)_18%,transparent),transparent_70%)]" />
          <span
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:64px_64px] opacity-40 [mask-image:radial-gradient(ellipse_80%_45%_at_50%_10%,black,transparent)]"
            aria-hidden="true"
          />
          <div className={container}>
            <p className={`${label} text-[var(--lavender-mist)] sm:text-[11px]`} data-reveal>
              02 / The challenge
            </p>
            <h2 className="mt-4 text-[clamp(4rem,14vw,14rem)] leading-[0.8] font-semibold tracking-[-0.09em]" id="challenge-title" data-split>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block" data-word>
                  The
                </span>
              </span>{" "}
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block text-[var(--lavender-mist)]" data-word>
                  challenge.
                </span>
              </span>
            </h2>
            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <p className="max-w-[760px] text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.25] font-medium tracking-[-0.03em] text-white/85" data-heading>
                Design an investing app for people who are <Mark tone="violetSolid" className="text-white">not very educated</Mark> and{" "}
                <Mark tone="violetSolid" className="text-white">rarely use a smartphone</Mark>, and make it work on any phone.
              </p>
              <div data-reveal>
                <p className={`${label} text-white/50`}>Designing for</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {audience.map(({ label: name, Icon }) => (
                    <li
                      className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pr-4 pl-1.5 text-sm font-semibold"
                      key={name}
                      data-pop
                    >
                      <span className="grid size-8 place-items-center rounded-full bg-[var(--voltage-violet)] text-white">
                        <Icon size={16} strokeWidth={2} aria-hidden="true" />
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Deck: from md up each card sticks a little lower than the last, so they stack as you read. */}
            <ol className="mt-[clamp(56px,8vw,112px)] grid gap-5 md:gap-8">
              {challenges.map(({ title, text, solution, Icon }, index) => (
                <li
                  className="md:sticky"
                  key={title}
                  style={{ top: `calc(clamp(72px, 10vh, 108px) + ${index * 22}px)` }}
                >
                  <article
                    className="relative isolate grid gap-6 overflow-hidden rounded-[clamp(24px,3vw,40px)] border border-white/12 bg-[radial-gradient(ellipse_60%_90%_at_100%_0%,rgba(134,47,231,0.22),transparent_70%),linear-gradient(155deg,#231d33,#1a1726_55%,#141320)] p-[clamp(22px,3.4vw,48px)] shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.55)] md:min-h-[300px] lg:grid-cols-[auto_minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12"
                    data-reveal
                  >
                    {/* pr: the tight tracking makes the last digit overhang the box the gradient fills. */}
                    <span
                      className="w-fit bg-[linear-gradient(165deg,var(--lavender-mist),var(--voltage-violet))] bg-clip-text pr-[0.1em] text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.8] font-semibold tracking-[-0.09em] text-transparent"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid size-11 place-items-center rounded-xl bg-[var(--voltage-violet)] text-white shadow-[0_12px_30px_rgba(134,47,231,0.4)]">
                          <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                        </span>
                        <p className={`${label} text-white/55`}>Challenge 0{index + 1}</p>
                      </div>
                      <h3 className="mt-5 text-[clamp(1.7rem,3vw,2.75rem)] leading-[0.98] font-semibold tracking-[-0.06em]">{title}</h3>
                      <p className="mt-3 max-w-[460px] text-base leading-relaxed font-medium text-white/70 sm:text-[17px]">{text}</p>
                    </div>
                    <div className="rounded-[22px] border border-white/14 border-l-[3px] border-l-[var(--lavender-mist)] bg-white/[0.05] p-5 sm:p-6">
                      <p className={`${label} text-[var(--lavender-mist)]`}>How I solved it</p>
                      <p className="mt-2.5 text-[17px] leading-relaxed font-semibold sm:text-lg">{solution}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 Understanding the users: split heading, then rich persona cards with their saving rhythm. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="users-title" data-dock-label="Understanding the users" data-dock-index="03">
          <Mist className="bg-[radial-gradient(ellipse_40%_42%_at_0%_10%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_36%_40%_at_100%_90%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="03"
              eyebrow="Understanding the users"
              id="users-title"
              layout="split"
              ghost={false}
              title={<>Three people, <span className={accentText}>one goal.</span></>}
              intro={
                <>
                  Save a little, often. Each one earns on a different rhythm, so Chabi lets them save <Mark tone="violet">daily, weekly or monthly</Mark>.
                </>
              }
            />
            <ul className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3 lg:gap-6">
              {personas.map(({ title, Icon, plan, rhythm, rows }) => (
                <li
                  className="group flex flex-col overflow-hidden rounded-[30px] border border-white bg-white shadow-[0_30px_60px_-34px_rgba(17,24,39,0.3)] dark:border-white/10 dark:bg-[#1c1728] dark:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.8)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-34px_rgba(95,37,158,0.35)] motion-reduce:transition-none"
                  key={title}
                  data-reveal
                >
                  <div className={`relative isolate overflow-hidden ${siteDark} p-6 text-white`}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-14 place-items-center rounded-2xl border border-white/15 bg-white/10 text-[var(--lavender-mist)]">
                        <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[var(--lavender-field)] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.1em] text-[var(--ultra-violet)] uppercase">
                        Fits {plan}
                      </span>
                    </div>
                    <h3 className="mt-8 text-[clamp(1.5rem,2.2vw,2rem)] leading-none font-semibold tracking-[-0.055em]">{title}</h3>
                    {/* One month of saving: a dot per day, filled on the days this person would save. */}
                    <div className="mt-6">
                      <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-white/55 uppercase">A month of saving</p>
                      <span className="mt-2.5 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5" aria-hidden="true">
                        {Array.from({ length: 30 }, (_, day) => {
                          const saves = rhythm === "daily" || (rhythm === "weekly" && (day + 1) % 7 === 0) || (rhythm === "monthly" && day === 29);
                          return (
                            <i
                              className={saves ? "aspect-square rounded-full bg-[var(--lavender-mist)] shadow-[0_0_10px_rgba(173,109,244,0.6)]" : "aspect-square rounded-full bg-white/14"}
                              key={day}
                            />
                          );
                        })}
                      </span>
                    </div>
                  </div>
                  <dl className="grid flex-1 gap-5 p-6">
                    {rows.map(([term, detail]) => (
                      <div key={term}>
                        <dt className={`${label} text-[var(--graphite)]`}>{term}</dt>
                        <dd className="mt-1.5 text-[15px] leading-snug font-semibold">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 Wireframing: a Figma-style dotted canvas; the frames are small previews, not specs. */}
        <section
          className={`${section} group/float isolate overflow-clip`}
          aria-labelledby="wireframes-title"
          data-float-scope
          data-dock-label="Wireframing"
          data-dock-index="04"
        >
          <span
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(17,24,39,0.16)_1px,transparent_1.4px)] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1.4px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_55%,black,transparent)]"
            aria-hidden="true"
          />
          <Mist className="bg-[radial-gradient(ellipse_40%_36%_at_100%_0%,color-mix(in_srgb,var(--lavender-mist)_18%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="04"
              eyebrow="Wireframing"
              id="wireframes-title"
              layout="split"
              title={<>Mapping every <span className={accentText}>screen and flow.</span></>}
              intro={
                <>
                  Before any colour, I <Mark tone="violet">mapped the whole app</Mark>, then wireframed the key flows: buying gold, and daily and monthly savings.
                </>
              }
            />
            <div className="relative mt-14 sm:mt-20">
              <div className="grid grid-cols-2 items-start justify-items-center gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))] lg:items-center lg:gap-x-[clamp(24px,3vw,48px)]">
                <CanvasFrame
                  className="col-span-2 lg:col-span-1 lg:-rotate-2"
                  src={appMap}
                  alt="Map of the Chabi app: top bar with menu, live gold price, help desk and notifications; bottom tabs for Home, Portfolio and Learn"
                  label="App map"
                  step="Step 1"
                  sizes="(min-width: 1024px) 30vw, 92vw"
                />
                <CanvasFrame
                  className="lg:translate-y-12 lg:rotate-2"
                  src={buyGoldFlow}
                  alt="Wireframes: a one-time gold purchase, with quick amounts, a price breakdown and slide to buy"
                  label="Buy gold"
                  step="Step 2"
                  sizes="(min-width: 1024px) 20vw, 45vw"
                />
                <CanvasFrame
                  className="lg:-translate-y-8 lg:-rotate-1"
                  src={dailyFlow}
                  alt="Wireframes: a daily savings plan, from choosing the amount to setting up UPI AutoPay or bank e-NACH"
                  label="Daily savings"
                  step="Step 2"
                  sizes="(min-width: 1024px) 20vw, 45vw"
                />
                <CanvasFrame
                  className="max-lg:col-span-2 max-lg:w-[min(100%,340px)] lg:translate-y-6 lg:rotate-1"
                  src={monthlyFlow}
                  alt="Wireframes: a monthly savings plan, from choosing the amount to setting up the payment"
                  label="Monthly savings"
                  step="Step 2"
                  sizes="(min-width: 1024px) 20vw, 340px"
                />
              </div>
              {/* A collaborator cursor drifting across the canvas (decorative). */}
              <span className="pointer-events-none absolute inset-0 z-10 max-md:hidden" aria-hidden="true">
                <span className="absolute inset-0 motion-safe:animate-case-cursor motion-reduce:translate-x-[60%] motion-reduce:translate-y-[22%] group-data-[offscreen]/float:[animation-play-state:paused]">
                  <span className="absolute top-0 left-0 flex items-start">
                    <svg className="size-5 drop-shadow-[0_4px_8px_rgba(95,37,158,0.35)]" viewBox="0 0 20 20" fill="none">
                      <path d="M3 2l13 6.2-5.6 1.7L8 15.6 3 2z" fill="var(--voltage-violet)" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                    <span className="mt-4 -ml-1 rounded-full rounded-tl-[4px] bg-[var(--voltage-violet)] px-2.5 py-1 text-[11px] leading-none font-semibold text-white shadow-[0_8px_18px_-6px_rgba(95,37,158,0.6)]">
                      Amit
                    </span>
                  </span>
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* 05 Design system: Chabi's own palette, type and components, so the whole block is in Chabi's colours. */}
        <section
          className={`px-[clamp(8px,1.6vw,24px)] pt-[clamp(120px,14vw,190px)] ${inter.variable}`}
          aria-labelledby="system-title"
          data-dock-label="Design system"
          data-dock-index="05"
        >
          <div className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] bg-[radial-gradient(ellipse_50%_40%_at_100%_0%,color-mix(in_srgb,var(--case-secondary)_18%,transparent),transparent_70%),radial-gradient(ellipse_45%_40%_at_0%_100%,color-mix(in_srgb,var(--case-primary)_34%,transparent),transparent_70%),linear-gradient(170deg,var(--case-bg),var(--case-deep))] py-[clamp(72px,10vw,136px)] text-white">
          <div className={container}>
            <SectionHeading
              index="05"
              eyebrow="Design system"
              id="system-title"
              layout="split"
              ghost={false}
              onDark
              title={<>Navy for trust. <span className="text-[var(--case-accent)]">Gold for value.</span></>}
              intro={
                <>
                  A small set of colours, one typeface and reusable components <Mark tone="chabi">keep every screen consistent</Mark>.
                </>
              }
            />
            <div className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-12 lg:gap-5">
              {/* Palette: paint chips; the hovered one widens. */}
              <div className="rounded-[30px] border border-white/10 bg-[var(--case-surface)] p-3 lg:col-span-7" data-reveal>
                <p className={`${label} px-3 pt-3 pb-4 text-white/60`}>Colour · and why</p>
                <ul className="grid grid-cols-2 gap-2 sm:flex sm:h-[340px] sm:flex-row" aria-label="Colour palette">
                  {palette.map((swatch) => (
                    <li
                      className="group/chip flex min-h-[84px] flex-col justify-end rounded-[20px] p-4 ring-1 ring-white/10 ring-inset transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:min-w-0 sm:flex-1 sm:hover:flex-[2.2] sm:focus-within:flex-[2.2]"
                      key={swatch.hex}
                      style={{ background: swatch.hex, color: swatch.light ? "var(--midnight-ink)" : "#fff" }}
                    >
                      <span className="text-[15px] leading-tight font-semibold">{swatch.name}</span>
                      <span className="mt-1 font-mono text-[10px]">{swatch.hex}</span>
                      <span className="mt-2 text-[13px] leading-snug font-medium opacity-95 sm:line-clamp-2 sm:min-h-[2.5em]">{swatch.why}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Type: Inter specimen. */}
              <div className="relative isolate overflow-hidden rounded-[30px] border border-white/10 bg-[var(--case-surface)] p-6 sm:p-8 lg:col-span-5" data-reveal>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`${label} text-white/60`}>Typeface</p>
                    <p className="mt-2 font-[family-name:var(--font-inter)] text-2xl font-semibold tracking-[-0.02em]">Inter</p>
                  </div>
                  <p className="max-w-[200px] text-right text-sm leading-snug font-medium text-white/65">Made for screens: clear numbers, easy to read at small sizes.</p>
                </div>
                <p
                  className="mt-4 w-fit bg-[linear-gradient(160deg,#ffffff,var(--case-secondary))] bg-clip-text pr-[0.08em] font-[family-name:var(--font-inter)] text-[clamp(6rem,11vw,9rem)] leading-[0.85] font-semibold tracking-[-0.05em] text-transparent"
                  aria-hidden="true"
                >
                  Aa
                </p>
                <p className="mt-3 font-[family-name:var(--font-inter)] text-2xl font-medium tracking-[0.02em] text-white/60" aria-hidden="true">
                  0123456789
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5">
                  {typeWeights.map(({ weight, name, use }) => (
                    <li key={name}>
                      <span className="block font-[family-name:var(--font-inter)] text-lg tracking-[-0.01em]" style={{ fontWeight: weight }}>
                        {name} <span className="font-mono text-[10px] font-normal text-white/60">{weight}</span>
                      </span>
                      <span className="text-[13px] font-medium text-white/60">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Components: the real controls, to try. */}
              <div
                className="relative isolate grid gap-8 overflow-hidden rounded-[30px] bg-[radial-gradient(ellipse_50%_90%_at_0%_100%,color-mix(in_srgb,var(--case-secondary)_18%,transparent),transparent_70%),linear-gradient(160deg,var(--case-surface-raised),var(--case-surface))] p-6 text-white ring-1 ring-white/10 ring-inset sm:p-8 lg:col-span-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14 lg:p-12"
                data-reveal
              >
                <div>
                  <p className={`${label} text-[var(--case-accent)]`}>Components · try them</p>
                  <p className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.98] font-semibold tracking-[-0.06em]">
                    Pick a plan. Tap an amount. <span className="text-[var(--case-accent)]">Pay.</span>
                  </p>
                </div>
                <ChabiPlayground />
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* 06 Figma designs: centred showcase, the board swings up flat, then a module strip like the home page's Tools band. */}
        <section className={`${section} group/float isolate overflow-clip pb-0`} aria-labelledby="figma-title" data-float-scope data-dock-label="Figma designs" data-dock-index="06">
          <Mist className="bg-[radial-gradient(ellipse_50%_40%_at_50%_55%,color-mix(in_srgb,var(--lavender-mist)_18%,transparent),transparent_70%),radial-gradient(ellipse_30%_30%_at_10%_10%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="06"
              eyebrow="Figma designs"
              id="figma-title"
              layout="center"
              title={<>Every screen, <span className={accentText}>designed end to end.</span></>}
              intro={
                <>
                  The complete Chabi app in Figma: <Mark tone="violet">16 modules</Mark>, from the splash screen to the help center and ticketing.
                </>
              }
            />
            <div className="relative mx-auto mt-12 w-full max-w-[720px] sm:mt-16">
              <span
                className="pointer-events-none absolute inset-x-[4%] top-[18%] -bottom-[8%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--voltage-violet)_30%,transparent),transparent_70%)]"
                aria-hidden="true"
              />
              <div data-tilt>
                <CanvasFrame
                  src={figmaBoard}
                  alt="The full Chabi Figma file: every screen of the app, grouped into modules such as onboarding, homepage, portfolio, SIP, purchase flow and help center"
                  label="Chabi app · all screens"
                  sizes="(min-width: 780px) 720px, 92vw"
                />
              </div>
              {[
                { text: "16 modules", place: "top-[16%] -left-2 sm:-left-8 lg:-left-20", delay: "0s" },
                { text: "Android + iOS", place: "-right-2 bottom-[14%] sm:-right-8 lg:-right-20", delay: "-3s" },
              ].map(({ text, place, delay }) => (
                <span className={`absolute ${place} z-10`} key={text} data-pop>
                  <span
                    className={`flex items-center gap-2 rounded-full border border-white bg-white/90 px-3.5 py-2 text-[12px] font-semibold text-[var(--midnight-ink)] dark:border-white/14 dark:bg-[#231d33]/92 dark:text-[#f4f2fa] dark:shadow-[0_16px_34px_-14px_rgba(0,0,0,0.7)] shadow-[0_16px_34px_-14px_rgba(95,37,158,0.45)] sm:text-[13px] ${floatLoop}`}
                    style={{ animationDelay: delay }}
                  >
                    <span className="size-2 rounded-full bg-[var(--voltage-violet)]" aria-hidden="true" />
                    {text}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <div className={`relative mt-[clamp(56px,8vw,104px)] overflow-hidden border-y border-white/10 ${siteDark} py-[clamp(18px,2.4vw,30px)] text-white`}>
            <p className="sr-only">Modules designed:</p>
            <div className="flex w-max motion-safe:animate-case-marquee group-data-[offscreen]/float:[animation-play-state:paused] hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap">
              {[0, 1].map((copyIndex) => (
                <ul
                  className="flex shrink-0 items-center gap-[clamp(20px,3vw,40px)] px-[clamp(10px,1.5vw,20px)] motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:px-[var(--layout-hero-inset)] motion-reduce:[&:nth-child(2)]:hidden"
                  key={copyIndex}
                  aria-hidden={copyIndex === 1 ? true : undefined}
                >
                  {modules.map((item) => (
                    <li
                      className="inline-flex items-center gap-[clamp(20px,3vw,40px)] text-[clamp(1.4rem,3.4vw,3.25rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap motion-reduce:text-xl"
                      key={item}
                    >
                      {item}
                      <i className="size-2 shrink-0 rotate-45 rounded-[2px] bg-[var(--lavender-mist)]" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* 07 Final product: a Chabi-coloured stage, echoing the cover. */}
        <section className="group/float px-[clamp(8px,1.6vw,24px)] pt-[clamp(72px,10vw,136px)]" aria-labelledby="ui-title" data-float-scope data-dock-label="Final product" data-dock-index="07">
          <div className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,color-mix(in_srgb,var(--case-secondary)_20%,transparent),transparent_70%),radial-gradient(ellipse_45%_40%_at_10%_90%,color-mix(in_srgb,var(--case-secondary)_14%,transparent),transparent_70%),radial-gradient(ellipse_45%_40%_at_95%_75%,color-mix(in_srgb,var(--case-primary)_30%,transparent),transparent_70%),linear-gradient(180deg,var(--case-bg),var(--case-deep))] py-[clamp(72px,10vw,136px)] text-white">
            <div className={container}>
              <SectionHeading
                index="07"
                eyebrow="Final product"
                id="ui-title"
                layout="center"
                onDark
                title={<>The final <span className="text-[var(--case-accent)]">product.</span></>}
                intro="Simple, visual and built for first-time users."
              />
              <ul className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pt-4 pb-6 [scrollbar-width:none] max-md:-mx-5 max-md:px-5 sm:mt-16 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 lg:gap-14 [&::-webkit-scrollbar]:hidden">
                {screens.map((screen, index) => (
                  <li className="w-[min(68vw,280px)] shrink-0 snap-center md:w-auto" key={screen.title} data-reveal>
                    <div className={`relative mx-auto max-w-[290px] ${floatLoop}`} style={{ animationDelay: `${index * -2}s` }}>
                      <PhoneFrame src={screen.src} alt={screen.alt} sizes="(min-width: 768px) 290px, 68vw" />
                      <span
                        className="absolute top-[6%] -left-3 max-w-[78%] rounded-full border border-white/16 bg-[var(--case-surface-raised)] px-3.5 py-2 text-[12px] font-semibold leading-tight shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:text-[13px] lg:-left-12"
                        data-pop
                      >
                        <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-[var(--case-accent)]" aria-hidden="true" />
                        <WithRupee text={screen.callouts[0]} />
                      </span>
                      <span
                        className="absolute -right-3 bottom-[22%] max-w-[78%] rounded-full border border-white/16 bg-[var(--case-surface-raised)] px-3.5 py-2 text-[12px] font-semibold leading-tight shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:text-[13px] lg:-right-12"
                        data-pop
                      >
                        <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-[var(--case-secondary)]" aria-hidden="true" />
                        <WithRupee text={screen.callouts[1]} />
                      </span>
                    </div>
                    <p className="mt-6 text-center font-mono text-[11px] font-semibold tracking-[0.16em] text-white/60 uppercase">{screen.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="relative isolate overflow-clip pt-[clamp(88px,12vw,160px)] pb-10" aria-labelledby="close-title" data-dock-label="Thanks for reading">
          <Mist className="bg-[radial-gradient(ellipse_50%_60%_at_50%_30%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_30%_40%_at_80%_70%,color-mix(in_srgb,var(--voltage-violet)_10%,transparent),transparent_70%)]" />
          <div className={`${container} text-center`}>
            <h2 className="mx-auto max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.085em]" id="close-title" data-heading>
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
            <p className="mt-12 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--graphite)] uppercase">
              {profile.copyright} · Screens show dummy data · Client kept private
            </p>
          </div>
        </section>
      </CaseMotion>
      <CaseDock total={SECTION_COUNT} name="Chabi" />
    </main>
  );
}
