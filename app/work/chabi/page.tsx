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

const personas: Array<{ title: string; Icon: LucideIcon; plan: string; rows: Array<[string, string]> }> = [
  {
    title: "Daily wage worker",
    Icon: HardHat,
    plan: "Daily SIP",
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
    rows: [
      ["Earns", "A monthly salary"],
      ["Goal", "Gold for festivals and weddings"],
      ["Pain point", "Physical gold needs a big sum and trust in purity"],
      ["Needs", "Small buys with purity assured"],
    ],
  },
];

const palette = [
  { name: "Navy", hex: "#002B5B", why: "Trust, like a bank" },
  { name: "Deep navy", hex: "#001F45", why: "Depth for cards" },
  { name: "Royal blue", hex: "#276CBA", why: "Chips and actions" },
  { name: "Sky", hex: "#4FBFFB", why: "What’s selected" },
  { name: "Gold", hex: "#FFC72C", why: "Value and the next step" },
  { name: "Silver", hex: "#C5CCD0", why: "The second metal" },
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
const card = "rounded-[28px] border border-white bg-white shadow-[0_22px_50px_-28px_rgba(17,24,39,0.22)]";
const accentText = "text-[var(--case-primary)]";
const label = "font-mono text-[10px] font-semibold tracking-[0.16em] uppercase";
/** Float loops pause while their section is off screen (see CaseMotion's data-float-scope). */
const floatLoop = "motion-safe:animate-case-float group-data-[offscreen]/float:[animation-play-state:paused]";

export default function ChabiCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--surface-warm)] pb-24 text-[var(--midnight-ink)] selection:bg-[var(--case-accent)] selection:text-[var(--case-deep)]"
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
          <div className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] border border-white/75 bg-[radial-gradient(ellipse_55%_70%_at_78%_72%,color-mix(in_srgb,var(--case-accent)_30%,transparent),transparent_70%),radial-gradient(ellipse_50%_60%_at_6%_0%,color-mix(in_srgb,var(--case-secondary)_24%,transparent),transparent_70%),linear-gradient(160deg,var(--case-surface),var(--case-bg)_45%,var(--case-deep))] text-white lg:h-[clamp(600px,calc(88svh-var(--layout-hero-inset)),880px)]">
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
                  className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-accent)_30%,transparent),transparent_66%)]"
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

        {/* 01 Project overview: the basics, short. */}
        <section className={section} aria-labelledby="overview-title" data-dock-label="Project overview" data-dock-index="01">
          <div className={container}>
            <SectionHeading index="01" eyebrow="Project overview" id="overview-title" title={<>Project <span className={accentText}>overview.</span></>} />
            <dl className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
              {overview.map(({ term, detail }) => (
                <div className={`${card} p-6`} key={term} data-reveal>
                  <dt className={`${label} text-[var(--case-primary)]`}>{term}</dt>
                  <dd className="mt-3 text-lg leading-snug font-semibold tracking-[-0.025em]">
                    <WithRupee text={detail} />
                  </dd>
                </div>
              ))}
            </dl>
            <div
              className="mt-4 flex flex-col gap-5 rounded-[28px] bg-[linear-gradient(150deg,var(--case-surface),var(--case-bg))] p-6 text-white shadow-[0_22px_50px_-28px_rgba(0,31,69,0.6)] sm:p-8 lg:flex-row lg:items-center lg:justify-between"
              data-reveal
            >
              <div>
                <p className={`${label} text-[var(--case-accent)]`}>My role</p>
                <p className="mt-2 text-[clamp(1.35rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.045em]">I designed Chabi end to end in Figma.</p>
              </div>
              <ul className="flex flex-wrap gap-2 lg:max-w-[55%] lg:justify-end">
                {myWork.map((item) => (
                  <li className="rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-semibold" key={item} data-pop>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 The challenge: the biggest section, on Chabi navy, so it reads as the heart of the story. */}
        <section className={container} aria-labelledby="challenge-title" data-dock-label="The challenge" data-dock-index="02">
          <div className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] bg-[radial-gradient(ellipse_50%_45%_at_92%_0%,color-mix(in_srgb,var(--case-accent)_24%,transparent),transparent_70%),radial-gradient(ellipse_45%_50%_at_0%_100%,color-mix(in_srgb,var(--case-secondary)_18%,transparent),transparent_70%),linear-gradient(160deg,var(--case-surface),var(--case-bg)_45%,var(--case-deep))] px-[clamp(22px,5vw,72px)] py-[clamp(56px,8vw,112px)] text-white">
            <span
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--case-line)_1px,transparent_1px),linear-gradient(90deg,var(--case-line)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
              aria-hidden="true"
            />
            <div data-reveal>
              <p className={`${label} text-[var(--case-accent)] sm:text-[11px]`}>02 · The challenge</p>
              <h2 className="mt-3 text-[clamp(3.5rem,11vw,10rem)] leading-[0.82] font-semibold tracking-[-0.085em]" id="challenge-title">
                The <span className="text-[var(--case-accent)]">challenge.</span>
              </h2>
              <p className="mt-6 max-w-[780px] text-[clamp(1.15rem,2vw,1.6rem)] leading-snug font-medium text-white/80">
                Design an investing app for people who are not very educated and rarely use a smartphone, and make it work on any phone.
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Designing for">
              {audience.map(({ label: name, Icon }) => (
                <li
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] py-1.5 pr-4 pl-1.5 text-sm font-semibold backdrop-blur-sm"
                  key={name}
                  data-pop
                >
                  <span className="grid size-8 place-items-center rounded-full bg-[var(--case-accent)] text-[var(--case-deep)]">
                    <Icon size={16} strokeWidth={2} aria-hidden="true" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
            <ol className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 2xl:grid-cols-4">
              {challenges.map(({ title, text, solution, Icon }, index) => (
                <li
                  className="group relative flex flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--case-accent)_45%,transparent)] motion-reduce:transition-none sm:p-8"
                  key={title}
                  data-reveal
                >
                  <span className="pointer-events-none absolute -top-6 -right-2 text-[8rem] leading-none font-semibold tracking-[-0.08em] text-white/[0.05]" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-[var(--case-accent)] text-[var(--case-deep)] shadow-[0_14px_34px_color-mix(in_srgb,var(--case-accent)_35%,transparent)]">
                    <Icon size={26} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <p className={`${label} relative mt-7 text-white/55`}>Challenge 0{index + 1}</p>
                  <h3 className="relative mt-2 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.02] font-semibold tracking-[-0.05em]">{title}</h3>
                  <p className="relative mt-3 text-base leading-relaxed font-medium text-white/70">{text}</p>
                  <div className="relative mt-auto pt-7">
                    <div className="rounded-2xl border border-[color-mix(in_srgb,var(--case-accent)_30%,transparent)] bg-[color-mix(in_srgb,var(--case-accent)_10%,transparent)] p-4">
                      <p className={`${label} text-[var(--case-accent)]`}>How I solved it</p>
                      <p className="mt-1.5 text-[15px] leading-relaxed font-semibold">{solution}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 Understanding the users */}
        <section className={section} aria-labelledby="users-title" data-dock-label="Understanding the users" data-dock-index="03">
          <div className={container}>
            <SectionHeading
              index="03"
              eyebrow="Understanding the users"
              id="users-title"
              title={<>Three people, <span className={accentText}>one goal: save a little, often.</span></>}
              intro="Each one earns on a different rhythm, so Chabi lets them save daily, weekly or monthly."
            />
            <ul className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3">
              {personas.map(({ title, Icon, plan, rows }) => (
                <li className={`${card} overflow-hidden`} key={title} data-reveal>
                  <div className="relative flex items-center gap-3 bg-[linear-gradient(150deg,var(--case-surface),var(--case-bg))] p-5 text-white">
                    <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-[var(--case-accent)]">
                      <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.035em]">{title}</p>
                      <p className="mt-1 inline-flex rounded-full bg-[var(--case-accent)] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-[var(--case-deep)] uppercase">
                        Fits: {plan}
                      </p>
                    </div>
                  </div>
                  <dl className="grid gap-4 p-5 sm:p-6 xl:grid-cols-2">
                    {rows.map(([term, detail]) => (
                      <div key={term}>
                        <dt className={`${label} text-[var(--graphite)]`}>{term}</dt>
                        <dd className="mt-1 text-[15px] leading-snug font-semibold">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 Wireframing */}
        <section className={`${section} pt-0`} aria-labelledby="wireframes-title" data-dock-label="Wireframing" data-dock-index="04">
          <div className={container}>
            <SectionHeading
              index="04"
              eyebrow="Wireframing"
              id="wireframes-title"
              title={<>Mapping every <span className={accentText}>screen and flow.</span></>}
              intro="Before any colour, I mapped the whole app, then wireframed the key flows with notes on what each block does."
            />
            <CanvasFrame
              className="mt-10 sm:mt-14"
              src={appMap}
              alt="Map of the Chabi app: top bar with menu, live gold price, help desk and notifications; bottom tabs for Home, Portfolio and Learn, each with its page sections"
              label="App map"
              caption="The app map: three tabs (Home, Portfolio, Learn), with the live gold price, help desk and notifications always one tap away."
            />
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              <CanvasFrame
                src={buyGoldFlow}
                alt="Wireframes: a one-time gold purchase, with quick amounts, a price breakdown and slide to buy"
                label="Buy gold"
                caption="One-time buy, with a price breakdown before paying."
              />
              <CanvasFrame
                src={dailyFlow}
                alt="Wireframes: a daily savings plan, from choosing the amount to setting up UPI AutoPay or bank e-NACH"
                label="Daily savings"
                caption="Daily plan: amount, payment method, slide."
              />
              <CanvasFrame
                src={monthlyFlow}
                alt="Wireframes: a monthly savings plan, from choosing the amount to setting up the payment"
                label="Monthly savings"
                caption="The same pattern for monthly plans."
              />
            </div>
          </div>
        </section>

        {/* 05 Design system: compact. Palette with the reason for each colour, Inter, and live components. */}
        <section className={`${section} pt-0 ${inter.variable}`} aria-labelledby="system-title" data-dock-label="Design system" data-dock-index="05">
          <div className={container}>
            <SectionHeading
              index="05"
              eyebrow="Design system"
              id="system-title"
              title={<>Navy for trust. <span className="text-[#9a7400]">Gold for value.</span></>}
              intro="A small set of colours, one typeface and reusable components keep every screen consistent."
            />
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 xl:grid-cols-6" aria-label="Colour palette">
              {palette.map((swatch) => (
                <li className={`${card} overflow-hidden`} key={swatch.hex} data-pop>
                  <span className="block h-20 sm:h-24" style={{ background: swatch.hex }} aria-hidden="true" />
                  <span className="block px-4 py-3">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <span className="text-sm font-semibold">{swatch.name}</span>
                      <span className="font-mono text-[10px] text-[var(--graphite)]">{swatch.hex}</span>
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug font-medium text-[var(--graphite)]">{swatch.why}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className={`${card} flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8`} data-reveal>
                <div className="shrink-0">
                  <p className={`${label} text-[var(--graphite)]`}>Typeface</p>
                  <p className="mt-2 font-[family-name:var(--font-inter)] text-[clamp(5rem,9vw,7.5rem)] leading-[0.85] font-semibold tracking-[-0.04em] text-[var(--case-bg)]">
                    Aa
                  </p>
                  <p className="mt-3 font-[family-name:var(--font-inter)] text-2xl font-semibold tracking-[-0.02em]">Inter</p>
                  <p className="mt-1 max-w-[240px] text-sm leading-snug font-medium text-[var(--graphite)]">Made for screens: clear numbers, easy to read at small sizes.</p>
                </div>
                <ul className="grid flex-1 gap-3">
                  {typeWeights.map(({ weight, name, use }) => (
                    <li className="flex items-baseline justify-between gap-4 border-b border-[rgba(17,24,39,0.08)] pb-3 last:border-0 last:pb-0" key={name}>
                      <span className="font-[family-name:var(--font-inter)] text-xl tracking-[-0.01em]" style={{ fontWeight: weight }}>
                        {name}
                      </span>
                      <span className="text-[13px] font-medium text-[var(--graphite)]">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[28px] bg-[linear-gradient(160deg,var(--case-surface),var(--case-deep))] p-5 text-white shadow-[0_30px_60px_-30px_rgba(0,31,69,0.6)] sm:p-7" data-reveal>
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">Components · try them</p>
                <div className="mt-6">
                  <ChabiPlayground />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 Figma designs: the whole app on one board. */}
        <section className={`${section} pt-0`} aria-labelledby="figma-title" data-dock-label="Figma designs" data-dock-index="06">
          <div className={container}>
            <SectionHeading
              index="06"
              eyebrow="Figma designs"
              id="figma-title"
              title={<>Every screen, <span className={accentText}>designed end to end.</span></>}
              intro="The complete Chabi app in Figma: 16 modules, from the splash screen to the help center and ticketing."
            />
            <CanvasFrame
              className="mt-10 sm:mt-14"
              src={figmaBoard}
              alt="The full Chabi Figma file: every screen of the app, grouped into modules such as onboarding, homepage, portfolio, SIP, purchase flow and help center"
              label="Chabi app · all screens"
            />
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Modules designed">
              {modules.map((item) => (
                <li
                  className="rounded-full border border-[color-mix(in_srgb,var(--case-primary)_22%,transparent)] bg-[color-mix(in_srgb,var(--case-primary)_7%,white)] px-3.5 py-2 text-sm font-semibold text-[var(--case-bg)]"
                  key={item}
                  data-pop
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 07 Final UI design: a Chabi-coloured stage, echoing the cover. */}
        <section className="group/float px-[clamp(8px,1.6vw,24px)]" aria-labelledby="ui-title" data-float-scope data-dock-label="Final UI design" data-dock-index="07">
          <div className="relative overflow-hidden rounded-[clamp(28px,4vw,54px)] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,color-mix(in_srgb,var(--case-secondary)_18%,transparent),transparent_70%),linear-gradient(180deg,var(--case-bg),var(--case-deep))] py-[clamp(72px,10vw,136px)] text-white">
            <div className={container}>
              <SectionHeading
                index="07"
                eyebrow="Final UI design"
                id="ui-title"
                align="center"
                onDark
                ghost={false}
                title={<>The final <span className="text-[var(--case-accent)]">screens.</span></>}
                intro="Simple, visual and built for first-time users."
              />
              <ul className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pt-4 pb-6 [scrollbar-width:none] max-md:-mx-5 max-md:px-5 sm:mt-16 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 lg:gap-14 [&::-webkit-scrollbar]:hidden">
                {screens.map((screen, index) => (
                  <li className="w-[min(68vw,280px)] shrink-0 snap-center md:w-auto" key={screen.title} data-reveal>
                    <div className={`relative mx-auto max-w-[290px] ${floatLoop}`} style={{ animationDelay: `${index * -2}s` }}>
                      <PhoneFrame src={screen.src} alt={screen.alt} sizes="(min-width: 768px) 290px, 68vw" />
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
                    <p className="mt-6 text-center font-mono text-[11px] font-semibold tracking-[0.16em] text-white/60 uppercase">{screen.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="pt-[clamp(72px,10vw,136px)] pb-10" aria-labelledby="close-title" data-dock-label="Thanks for reading">
          <div className={`${container} text-center`} data-reveal>
            <h2 className="mx-auto max-w-[900px] text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.075em]" id="close-title">
              Thanks for reading. <span className={accentText}>Let’s build yours.</span>
            </h2>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--case-bg)] px-6 text-sm font-semibold text-white transition-[translate,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_14px_30px_rgba(0,43,91,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--case-primary)] motion-reduce:transition-none"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(17,24,39,0.14)] bg-white px-6 text-sm font-semibold transition-[translate,border-color] duration-200 hover:-translate-y-px hover:border-[var(--midnight-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--case-primary)] motion-reduce:transition-none"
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
      <CaseDock total={SECTION_COUNT} />
    </main>
  );
}
