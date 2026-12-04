import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bike,
  CalendarDays,
  ChartNoAxesColumn,
  Coins,
  Gem,
  Hand,
  HardHat,
  House,
  Layers,
  LifeBuoy,
  ListOrdered,
  Search,
  ShieldCheck,
  Timer,
  WalletCards,
} from "lucide-react";
import { CanvasFrame } from "@/components/case-study/CanvasFrame";
import { CaseDock } from "@/components/case-study/CaseDock";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { PhoneFrame } from "@/components/case-study/PhoneFrame";
import { WithRupee } from "@/components/case-study/Rupee";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { caseThemeStyle, type CaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";
import goldSipScreen from "@/assets/case-studies/chabi/gold-sip.webp";
import homeScreen from "@/assets/case-studies/chabi/home.webp";
import portfolioScreen from "@/assets/case-studies/chabi/portfolio.webp";
import metalCards from "@/assets/case-studies/chabi/detail-metal-cards.webp";
import sipControls from "@/assets/case-studies/chabi/detail-sip-controls.webp";
import appMap from "@/assets/case-studies/chabi/wireframe-app-map.webp";
import buyGoldFlow from "@/assets/case-studies/chabi/wireframe-buy-gold.webp";
import dailyFlow from "@/assets/case-studies/chabi/wireframe-daily-sip.webp";
import monthlyFlow from "@/assets/case-studies/chabi/wireframe-monthly-sip.webp";
import { ChabiPlayground } from "./ChabiPlayground";

export const metadata: Metadata = {
  title: `Chabi · UI/UX case study | ${profile.name}`,
  description:
    "How Amit Verma designed Chabi, a digital gold and silver app for India's daily earners: the challenge, the users, research, user flow, wireframes, visual direction, design system and final UI.",
  alternates: { canonical: "/work/chabi" },
};

/** Chabi's own palette, sampled from the app's screens. Used for the cover, the UI stage and accents only. */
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

const facts = [
  ["Role", "UI/UX Designer"],
  ["Platform", "Android + iOS"],
  ["Scope", "Research to prototype"],
  ["Tool", "Figma"],
] as const;

const deliverables = ["Competitor research", "User personas", "User flows", "Information architecture", "Wireframes", "Visual design", "Design system", "Prototype"];

const challenges: Array<{ problem: string; problemText: string; fix: string; fixText: string; Icon: LucideIcon }> = [
  {
    problem: "“Investing needs big money”",
    problemText: "Most of these users think you need thousands to start.",
    fix: "Start from ₹10",
    fixText: "Gold and silver SIPs and one-time buys begin at just ₹10.",
    Icon: Coins,
  },
  {
    problem: "Grams and charts confuse",
    problemText: "Rates, grams and returns are hard to read.",
    fix: "Rupees first, one-tap amounts",
    fixText: "Pick an amount in rupees from preset chips. The app works out the grams.",
    Icon: ListOrdered,
  },
  {
    problem: "Fear of losing money",
    problemText: "New users don’t trust where their money goes.",
    fix: "Trust at every step",
    fixText: "24K and 99.9% purity labels, a price breakdown with GST, and “withdraw or stop anytime”.",
    Icon: ShieldCheck,
  },
  {
    problem: "Prices move while you decide",
    problemText: "The gold rate can change before you pay.",
    fix: "Price locked with a timer",
    fixText: "The buy price holds, with a visible countdown.",
    Icon: Timer,
  },
  {
    problem: "Stuck, with no one to ask",
    problemText: "First-time users don’t know what to do next.",
    fix: "Help one tap away",
    fixText: "A Learn tab with how-to videos, and a help desk in the top bar.",
    Icon: LifeBuoy,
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

const insights: Array<{ saw: string; so: string; Icon: LucideIcon }> = [
  { saw: "Built for people who already invest: charts and jargon up front.", so: "Chabi opens on simple actions: Start SIP or One Time.", Icon: ChartNoAxesColumn },
  { saw: "Starting a savings plan takes many screens.", so: "A plan in 3 steps: amount, payment, slide.", Icon: ListOrdered },
  { saw: "Help and learning hidden deep in menus.", so: "Learn is one of only three main tabs.", Icon: LifeBuoy },
  { saw: "One product per app.", so: "Gold, silver and fixed deposits live in one place.", Icon: Layers },
];

const flow: Array<{ screen: string; action: string; note: string; Icon: LucideIcon }> = [
  { screen: "Home", action: "Tap “Start SIP”", note: "Simple product cards, no charts", Icon: House },
  { screen: "Gold SIP", action: "Pick daily and ₹10", note: "One-tap amount chips", Icon: CalendarDays },
  { screen: "Payment", action: "Choose UPI AutoPay", note: "Fastest option, recommended", Icon: WalletCards },
  { screen: "Confirm", action: "Slide to set up", note: "No accidental payments", Icon: Hand },
  { screen: "Portfolio", action: "Watch it grow", note: "Every saving tracked", Icon: Gem },
];

const palette = [
  { name: "Navy", hex: "#002B5B", role: "Trust · backgrounds" },
  { name: "Deep navy", hex: "#001F45", role: "Depth · cards" },
  { name: "Royal blue", hex: "#276CBA", role: "Actions · chips" },
  { name: "Sky", hex: "#4FBFFB", role: "Selection" },
  { name: "Gold", hex: "#FFC72C", role: "Value · key actions" },
  { name: "Silver", hex: "#C5CCD0", role: "The second metal" },
] as const;

const components = ["Product cards", "Amount chips", "Segmented control", "Slide to confirm", "Price lock timer", "Projection banner", "Bottom navigation"];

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

const container = "mx-auto w-[min(1200px,calc(100%-40px))]";
const section = "relative py-[clamp(72px,10vw,136px)]";
const card = "rounded-[28px] border border-white bg-white shadow-[0_22px_50px_-28px_rgba(17,24,39,0.22)]";
const accentText = "text-[var(--case-primary)]";
const label = "font-mono text-[10px] font-semibold tracking-[0.16em] uppercase";
/** Float loops pause while their section is off screen (see CaseMotion's data-float-scope). */
const floatLoop = "motion-safe:animate-case-float group-data-[offscreen]/float:[animation-play-state:paused]";

/** A close-up cut from an app screen, for the visual direction mood board. */
function Detail({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <div className="relative min-h-[200px] overflow-hidden rounded-[28px] bg-[var(--case-bg)]" data-reveal>
      <Image className="object-cover object-top" src={src} alt={alt} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 90vw" />
      <p className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/90 px-3 py-2 text-[13px] leading-snug font-semibold backdrop-blur-sm">{caption}</p>
    </div>
  );
}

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

        {/* 01 Project overview */}
        <section className={section} aria-labelledby="overview-title" data-dock-label="Project overview" data-dock-index="01">
          <div className={`${container} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16`}>
            <SectionHeading
              index="01"
              eyebrow="Project overview"
              id="overview-title"
              ghost={false}
              title={<>Saving in gold, <span className={accentText}>made for everyday people.</span></>}
              intro="Chabi is a fintech app for buying digital gold and silver in a few taps and a few seconds. It is built for people who save a little at a time."
            />
            <div className={`${card} p-6 sm:p-8`} data-reveal>
              <p className={`${label} text-[var(--graphite)]`}>What I did</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {deliverables.map((item) => (
                  <li className="rounded-full border border-[color-mix(in_srgb,var(--case-primary)_22%,transparent)] bg-[color-mix(in_srgb,var(--case-primary)_7%,white)] px-3.5 py-2 text-sm font-semibold text-[var(--case-bg)]" key={item} data-pop>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 The challenge: each problem paired with the fix. */}
        <section className={`${section} pt-0`} aria-labelledby="challenge-title" data-dock-label="The challenge" data-dock-index="02">
          <div className={container}>
            <SectionHeading
              index="02"
              eyebrow="The challenge"
              id="challenge-title"
              title={<>Make investing feel <span className={accentText}>simple and safe.</span></>}
              intro="Chabi’s users earn daily, save in small amounts and are careful with every rupee. Five problems stood in the way. Here is how I solved each one."
            />
            <div className="mt-10 hidden grid-cols-[1fr_56px_1fr] px-1 sm:mt-14 md:grid">
              <p className={`${label} text-[var(--graphite)]`}>The problem</p>
              <span />
              <p className={`${label} text-[var(--case-primary)]`}>How I fixed it</p>
            </div>
            <ol className="mt-8 grid gap-4 md:mt-4">
              {challenges.map((item, index) => (
                <li className="grid items-stretch gap-2 md:grid-cols-[1fr_56px_1fr] md:gap-0" key={item.fix} data-reveal>
                  <div className={`${card} flex gap-4 p-5 sm:p-6`}>
                    <span className="font-mono text-[11px] font-bold text-[var(--graphite)]">0{index + 1}</span>
                    <div>
                      <p className={`${label} text-[var(--graphite)] md:hidden`}>The problem</p>
                      <p className="mt-1 text-lg font-semibold tracking-[-0.035em] md:mt-0 sm:text-xl">{item.problem}</p>
                      <p className="mt-1 text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{item.problemText}</p>
                    </div>
                  </div>
                  <span className="grid place-items-center text-[var(--case-primary)]" aria-hidden="true">
                    <ArrowRight className="max-md:hidden" size={22} strokeWidth={2} />
                    <ArrowDown className="md:hidden" size={20} strokeWidth={2} />
                  </span>
                  <div className="relative flex gap-4 overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,var(--case-surface),var(--case-bg))] p-5 text-white shadow-[0_22px_50px_-28px_rgba(0,31,69,0.6)] sm:p-6">
                    <span className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-accent)_30%,transparent),transparent_70%)]" aria-hidden="true" />
                    <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--case-accent)] text-[var(--case-deep)]">
                      <item.Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="relative">
                      <p className={`${label} text-[var(--case-accent)] md:hidden`}>How I fixed it</p>
                      <p className="mt-1 text-lg font-semibold tracking-[-0.035em] md:mt-0 sm:text-xl"><WithRupee text={item.fix} /></p>
                      <p className="mt-1 text-[15px] leading-relaxed font-medium text-white/75"><WithRupee text={item.fixText} /></p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 Understanding the users */}
        <section className="relative bg-[radial-gradient(ellipse_60%_70%_at_100%_0%,color-mix(in_srgb,var(--case-secondary)_16%,transparent),transparent_70%),radial-gradient(ellipse_50%_60%_at_0%_100%,color-mix(in_srgb,var(--case-accent)_14%,transparent),transparent_70%),#eef3f9] py-[clamp(72px,10vw,136px)]" aria-labelledby="users-title" data-dock-label="Understanding the users" data-dock-index="03">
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
                      <p className="mt-1 inline-flex rounded-full bg-[var(--case-accent)] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-[var(--case-deep)] uppercase">Fits: {plan}</p>
                    </div>
                  </div>
                  <dl className="grid gap-4 p-5 sm:p-6">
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

        {/* 04 Research & insights */}
        <section className={section} aria-labelledby="research-title" data-dock-label="Research & insights" data-dock-index="04">
          <div className={`${container} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
            <div>
              <SectionHeading
                index="04"
                eyebrow="Research & insights"
                id="research-title"
                ghost={false}
                title={<>What other apps <span className={accentText}>missed.</span></>}
                intro="I studied other digital gold and savings apps to see where people like Chabi’s users would get lost."
              />
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white bg-white py-2 pr-5 pl-2 shadow-[0_12px_30px_-18px_rgba(17,24,39,0.3)]" data-pop>
                <span className="grid size-9 place-items-center rounded-full bg-[var(--case-bg)] text-[var(--case-accent)]">
                  <Search size={17} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">Method: competitor analysis</span>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {insights.map(({ saw, so, Icon }) => (
                <li className={`${card} flex flex-col p-5 sm:p-6`} key={so} data-reveal>
                  <span className="grid size-10 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--case-primary)_10%,white)] text-[var(--case-primary)]">
                    <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <p className={`${label} mt-5 text-[var(--graphite)]`}>What I saw</p>
                  <p className="mt-1 text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{saw}</p>
                  <p className={`${label} mt-4 text-[var(--case-primary)]`}>So in Chabi</p>
                  <p className="mt-1 text-[17px] leading-snug font-semibold tracking-[-0.02em]">{so}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 05 User journey & flow */}
        <section className={`${section} pt-0`} aria-labelledby="flow-title" data-dock-label="User journey & flow" data-dock-index="05">
          <div className={container}>
            <SectionHeading
              index="05"
              eyebrow="User journey & flow"
              id="flow-title"
              title={<>From open to owned, <span className={accentText}>in five steps.</span></>}
              intro="Starting a daily gold savings plan, the app’s most important journey."
            />
            <ol className="relative mt-12 grid gap-4 sm:mt-14 lg:grid-cols-5 lg:gap-5">
              <span className="pointer-events-none absolute top-6 bottom-6 left-[27px] w-0.5 rounded-full bg-[color-mix(in_srgb,var(--case-primary)_16%,transparent)] lg:top-[27px] lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-0.5 lg:w-auto" aria-hidden="true" />
              <span
                className="pointer-events-none absolute top-6 bottom-6 left-[27px] w-0.5 origin-top rounded-full bg-[linear-gradient(180deg,var(--case-primary),var(--case-accent))] lg:top-[27px] lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-0.5 lg:w-auto lg:origin-left lg:bg-[linear-gradient(90deg,var(--case-primary),var(--case-accent))]"
                aria-hidden="true"
                data-progress
              />
              {flow.map(({ screen, action, note, Icon }, index) => (
                <li className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center" key={screen}>
                  <span
                    className="relative z-[1] grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--case-bg)] text-[var(--case-accent)] shadow-[0_0_0_6px_var(--surface-warm),0_14px_30px_-12px_rgba(0,31,69,0.6)]"
                    data-pop
                  >
                    <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className={`${card} flex-1 p-4 lg:mt-5 lg:w-full lg:p-5`} data-reveal>
                    <p className={`${label} text-[var(--case-primary)]`}>
                      0{index + 1} · {screen}
                    </p>
                    <p className="mt-1.5 text-[17px] leading-snug font-semibold tracking-[-0.02em]"><WithRupee text={action} /></p>
                    <p className="mt-1 text-sm font-medium text-[var(--graphite)]">{note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <CanvasFrame
              className="mt-12 sm:mt-16"
              src={appMap}
              alt="Map of the Chabi app: top bar with menu, live gold price, help desk and notifications; bottom tabs for Home, Portfolio and Learn, each with its page sections"
              label="App map"
              caption="The app map: three tabs (Home, Portfolio, Learn), with the live gold price, help desk and notifications always one tap away."
            />
          </div>
        </section>

        {/* 06 Wireframing */}
        <section className={`${section} pt-0`} aria-labelledby="wireframes-title" data-dock-label="Wireframing" data-dock-index="06">
          <div className={container}>
            <SectionHeading
              index="06"
              eyebrow="Wireframing"
              id="wireframes-title"
              title={<>Grey boxes first, <span className={accentText}>colour later.</span></>}
              intro="Layout and flow came before visuals. Every wireframe was annotated with its purpose, like the banner that shows what your savings will grow into."
            />
            <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3">
              <CanvasFrame src={buyGoldFlow} alt="Wireframes: a one-time gold purchase, with quick amounts, a price breakdown and slide to buy" label="Buy gold" caption="One-time buy, with a price breakdown before paying." />
              <CanvasFrame src={dailyFlow} alt="Wireframes: a daily savings plan, from choosing the amount to setting up UPI AutoPay or bank e-NACH" label="Daily savings" caption="Daily plan: amount, payment method, slide." />
              <CanvasFrame src={monthlyFlow} alt="Wireframes: a monthly savings plan, from choosing the amount to setting up the payment" label="Monthly savings" caption="The same pattern for monthly plans." />
            </div>
          </div>
        </section>

        {/* 07 Visual direction: a mood board built from the app's own pieces. */}
        <section className={`${section} pt-0`} aria-labelledby="visual-title" data-dock-label="Visual direction" data-dock-index="07">
          <div className={container}>
            <SectionHeading
              index="07"
              eyebrow="Visual direction"
              id="visual-title"
              title={<>Navy for trust. <span className="text-[#9a7400]">Gold for value.</span></>}
              intro="It had to feel as safe as a bank and as warm as a jeweller’s, without looking complicated."
            />
            <div className="mt-10 grid auto-rows-[minmax(180px,auto)] gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
              <div className="relative flex flex-col justify-end overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,var(--case-surface),var(--case-deep))] p-6 text-white sm:col-span-2 lg:row-span-2" data-reveal>
                <span className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-secondary)_30%,transparent),transparent_70%)]" aria-hidden="true" />
                <p className={`${label} relative text-[var(--case-accent)]`}>Mood</p>
                <p className="relative mt-3 text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[0.9] tracking-[-0.07em]">
                  Trustworthy.
                  <br />
                  Warm.
                  <br />
                  <span className="text-[var(--case-accent)]">Simple.</span>
                </p>
              </div>
              <Detail src={metalCards} alt="Close-up of Chabi’s gold and silver product cards with 3D metal illustrations" caption="3D gold and silver make the metal feel real." />
              <div className="flex flex-col justify-between rounded-[28px] bg-[linear-gradient(150deg,#ffdf6e,var(--case-accent))] p-6 text-[var(--case-deep)]" data-reveal>
                <p className={label}>Accent</p>
                <p className="text-xl leading-tight font-semibold tracking-[-0.04em]">Gold marks value and the next step, nothing else.</p>
              </div>
              <div className={`${card} flex flex-col justify-between p-6`} data-reveal>
                <p className={`${label} text-[var(--graphite)]`}>Numbers</p>
                <div>
                  <p className="text-[clamp(2.5rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.06em] text-[var(--case-bg)]"><WithRupee text="₹15,876" /></p>
                  <p className="mt-2 text-sm font-medium text-[var(--graphite)]">Big, bold amounts. Quiet labels.</p>
                </div>
              </div>
              <Detail src={sipControls} alt="Close-up of Chabi’s segmented control, amount field and rounded amount chips" caption="Rounded, thumb-sized controls." />
            </div>
          </div>
        </section>

        {/* 08 Design system */}
        <section className={`${section} pt-0`} aria-labelledby="system-title" data-dock-label="Design system" data-dock-index="08">
          <div className={container}>
            <SectionHeading
              index="08"
              eyebrow="Design system"
              id="system-title"
              title={<>Built once, <span className={accentText}>used everywhere.</span></>}
              intro="A small set of colours and components keeps every screen consistent. Try the SIP controls."
            />
            <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Colour palette">
                  {palette.map((swatch) => (
                    <li className={`${card} overflow-hidden`} key={swatch.hex} data-pop>
                      <span className="block h-20 sm:h-24" style={{ background: swatch.hex }} aria-hidden="true" />
                      <span className="block px-4 py-3">
                        <span className="block text-sm font-semibold">{swatch.name}</span>
                        <span className="block font-mono text-[11px] text-[var(--graphite)]">{swatch.hex}</span>
                        <span className="mt-1 block text-[12px] font-medium text-[var(--graphite)]">{swatch.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className={`${label} mt-8 text-[var(--graphite)]`}>Components</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {components.map((item) => (
                    <li className="rounded-full border border-[rgba(17,24,39,0.1)] bg-white px-3.5 py-2 text-sm font-semibold" key={item} data-pop>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[28px] bg-[linear-gradient(160deg,var(--case-surface),var(--case-deep))] p-5 text-white shadow-[0_30px_60px_-30px_rgba(0,31,69,0.6)] sm:p-7 lg:self-start" data-reveal>
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">Components · try them</p>
                <div className="mt-6">
                  <ChabiPlayground />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 09 Final UI design: a Chabi-coloured stage, echoing the cover. */}
        <section className="group/float px-[clamp(8px,1.6vw,24px)]" aria-labelledby="ui-title" data-float-scope data-dock-label="Final UI design" data-dock-index="09">
          <div className="relative overflow-hidden rounded-[clamp(28px,4vw,54px)] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,color-mix(in_srgb,var(--case-secondary)_18%,transparent),transparent_70%),linear-gradient(180deg,var(--case-bg),var(--case-deep))] py-[clamp(72px,10vw,136px)] text-white">
            <div className={container}>
              <SectionHeading
                index="09"
                eyebrow="Final UI design"
                id="ui-title"
                align="center"
                onDark
                ghost={false}
                title={<>From grey boxes <span className="text-[var(--case-accent)]">to gold.</span></>}
                intro="Every fix from the challenge, in the finished screens."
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
      <CaseDock />
    </main>
  );
}
