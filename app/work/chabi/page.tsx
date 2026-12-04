import type { Metadata } from "next";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bike,
  Coins,
  HardHat,
  Hand,
  House,
  LifeBuoy,
  ListChecks,
  ReceiptText,
  ShieldCheck,
  Timer,
} from "lucide-react";
import { ProfileNotch } from "@/components/ProfileNotch";
import { CanvasFrame } from "@/components/case-study/CanvasFrame";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { PhoneFrame } from "@/components/case-study/PhoneFrame";
import { WithRupee } from "@/components/case-study/Rupee";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { caseThemeStyle, type CaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";
import goldSipScreen from "@/assets/case-studies/chabi/gold-sip.webp";
import homeScreen from "@/assets/case-studies/chabi/home.webp";
import portfolioScreen from "@/assets/case-studies/chabi/portfolio.webp";
import appMap from "@/assets/case-studies/chabi/wireframe-app-map.webp";
import buyGoldFlow from "@/assets/case-studies/chabi/wireframe-buy-gold.webp";
import dailyFlow from "@/assets/case-studies/chabi/wireframe-daily-sip.webp";
import monthlyFlow from "@/assets/case-studies/chabi/wireframe-monthly-sip.webp";
import { ChabiPlayground } from "./ChabiPlayground";

export const metadata: Metadata = {
  title: `Chabi · UI/UX case study | ${profile.name}`,
  description:
    "How Amit Verma designed Chabi, a digital gold and silver app for India's daily earners: research, app structure, wireframes, UI design and prototype.",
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

const palette = [
  { name: "Navy", hex: "#002B5B" },
  { name: "Deep navy", hex: "#001F45" },
  { name: "Royal blue", hex: "#276CBA" },
  { name: "Sky", hex: "#4FBFFB" },
  { name: "Gold", hex: "#FFC72C" },
  { name: "Silver", hex: "#C5CCD0" },
] as const;

const facts = [
  ["Role", "UI/UX Designer"],
  ["Platform", "Android + iOS"],
  ["Scope", "Research to prototype"],
  ["Tool", "Figma"],
] as const;

const audience: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "Daily wage workers", Icon: HardHat },
  { label: "Delivery partners", Icon: Bike },
  { label: "Lower-middle-class families", Icon: House },
];

const challenges: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "Start small", text: "Saving has to work from just ₹10.", Icon: Coins },
  { title: "Be quick", text: "Gold or silver in a few taps and a few seconds.", Icon: Timer },
  { title: "Feel safe", text: "Users must trust that their money is in safe hands.", Icon: ShieldCheck },
  { title: "Never stuck", text: "Help and how-to videos are always close by.", Icon: LifeBuoy },
];

const steps = [
  { title: "Research", text: "Who the users are and what they need to start saving." },
  { title: "App structure", text: "Every screen mapped, and how the screens connect." },
  { title: "Wireframes", text: "Low-fidelity flows for buying and saving." },
  { title: "UI design", text: "The full interface and its design system in Figma." },
  { title: "Prototype", text: "A clickable Figma prototype of the key flows." },
] as const;

const decisions: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "Slide to confirm", text: "Buying and setting up savings take a slide, not a tap, so money never moves by mistake.", Icon: Hand },
  { title: "Price breakdown first", text: "Gold value and 3% GST are shown before paying. No surprises.", Icon: ReceiptText },
  { title: "One-tap amounts", text: "Preset amounts, so nobody has to type a number.", Icon: ListChecks },
  { title: "Stop anytime", text: "Every plan says up front that savings can be withdrawn or stopped anytime.", Icon: ShieldCheck },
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

const container = "mx-auto w-[min(1200px,calc(100%-40px))]";
const section = "relative py-[clamp(72px,10vw,140px)]";
const card = "rounded-[28px] border border-white bg-white shadow-[0_22px_50px_-28px_rgba(17,24,39,0.22)]";
const accentText = "text-[var(--case-primary)]";
/** Float loops pause while their section is off screen (see CaseMotion's data-float-scope). */
const floatLoop = "motion-safe:animate-case-float group-data-[offscreen]/float:[animation-play-state:paused]";

export default function ChabiCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--surface-warm)] text-[var(--midnight-ink)] selection:bg-[var(--case-accent)] selection:text-[var(--case-deep)]"
      style={caseThemeStyle(chabiTheme)}
    >
      <ProfileNotch homeHref="/" />
      <CaseMotion>
        {/* Cover: a full-width card like the home hero, in Chabi's colours. */}
        <section
          className="group/float px-[var(--layout-hero-inset)] pt-[var(--layout-hero-inset)]"
          id="hero"
          aria-labelledby="case-title"
          data-hero-stage
          data-float-scope
        >
          <div
            className="relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] border border-white/75 bg-[radial-gradient(ellipse_55%_70%_at_78%_72%,color-mix(in_srgb,var(--case-accent)_30%,transparent),transparent_70%),radial-gradient(ellipse_50%_60%_at_6%_0%,color-mix(in_srgb,var(--case-secondary)_24%,transparent),transparent_70%),linear-gradient(160deg,var(--case-surface),var(--case-bg)_45%,var(--case-deep))] text-white lg:h-[clamp(600px,calc(88svh-var(--layout-hero-inset)),880px)]"
            data-hero-card
          >
            {/* Faint grid, fading out towards the edges. */}
            <span
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--case-line)_1px,transparent_1px),linear-gradient(90deg,var(--case-line)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_75%_70%_at_60%_50%,black,transparent)]"
              aria-hidden="true"
            />
            <div className="grid h-full gap-6 px-[clamp(22px,5vw,72px)] pt-[84px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-4 lg:pt-0">
              <div className="lg:pb-6">
                <Link
                  className="inline-flex min-h-9 animate-case-rise items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 text-[13px] font-semibold text-white backdrop-blur-sm transition-[background-color,translate] duration-200 hover:-translate-y-px hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--case-accent)] motion-reduce:animate-none motion-reduce:transition-none"
                  href="/"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Back to portfolio
                </Link>
                <p className="mt-8 animate-case-rise font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--case-accent)] uppercase [animation-delay:60ms] motion-reduce:animate-none sm:text-[11px]">
                  Case study · Fintech mobile app
                </p>
                <h1
                  className="mt-3 animate-case-rise text-[clamp(4.5rem,12vw,9.5rem)] font-semibold leading-[0.82] tracking-[-0.09em] [animation-delay:120ms] motion-reduce:animate-none"
                  id="case-title"
                >
                  Chabi<span className="text-[var(--case-accent)]">.</span>
                </h1>
                <p className="mt-5 max-w-[470px] animate-case-rise text-[clamp(1rem,1.5vw,1.25rem)] leading-snug font-medium text-white/75 [animation-delay:180ms] motion-reduce:animate-none">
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

        {/* 01 Overview */}
        <section className={section} aria-labelledby="overview-title">
          <div className={`${container} grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16`}>
            <SectionHeading
              index="01"
              eyebrow="Overview"
              ghost={false}
              id="overview-title"
              title={<>Saving in gold, <span className={accentText}>made for everyday people.</span></>}
              intro="Chabi is a fintech app for buying digital gold and silver in a few taps and a few seconds. It is built for people who save a little at a time."
            />
            <div className={`${card} p-6 sm:p-8`} data-reveal>
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--graphite)] uppercase">Who it’s for</p>
              <ul className="mt-5 grid gap-3">
                {audience.map(({ label, Icon }) => (
                  <li className="flex items-center gap-3 text-base font-semibold sm:text-lg" key={label} data-pop>
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[var(--case-bg)] text-[var(--case-accent)]">
                      <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 Challenge */}
        <section className={`${section} pt-0`} aria-labelledby="challenge-title">
          <div className={container}>
            <SectionHeading
              index="02"
              eyebrow="The challenge"
              id="challenge-title"
              title={<>Make investing feel <span className={accentText}>simple and safe.</span></>}
            />
            <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
              {challenges.map(({ title, text, Icon }) => (
                <li className={`${card} group relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none`} key={title} data-reveal>
                  <span
                    className="pointer-events-none absolute -top-14 -right-14 size-36 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--case-accent)_28%,transparent),transparent_70%)] transition-transform duration-500 group-hover:scale-125 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                  <span className="relative grid size-12 place-items-center rounded-2xl bg-[var(--case-accent)] text-[var(--case-deep)] shadow-[0_12px_26px_color-mix(in_srgb,var(--case-accent)_35%,transparent)]">
                    <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <p className="relative mt-6 text-xl font-semibold tracking-[-0.04em]">{title}</p>
                  <p className="relative mt-2 text-[15px] leading-relaxed font-medium text-[var(--graphite)]"><WithRupee text={text} /></p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 Process: a timeline that draws itself with the scroll. */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_100%_0%,color-mix(in_srgb,var(--case-secondary)_16%,transparent),transparent_70%),radial-gradient(ellipse_50%_60%_at_0%_100%,color-mix(in_srgb,var(--case-accent)_14%,transparent),transparent_70%),#eef3f9] py-[clamp(72px,10vw,140px)]" aria-labelledby="process-title">
          <div className={container}>
            <SectionHeading index="03" eyebrow="Process" id="process-title" title={<>How it <span className={accentText}>came together.</span></>} />
            <ol className="relative mt-12 grid gap-8 sm:mt-16 lg:grid-cols-5 lg:gap-6">
              <span className="pointer-events-none absolute top-5 bottom-5 left-[19px] w-0.5 rounded-full bg-[color-mix(in_srgb,var(--case-primary)_16%,transparent)] lg:top-[19px] lg:right-[17%] lg:bottom-auto lg:left-5 lg:h-0.5 lg:w-auto" aria-hidden="true" />
              <span
                className="pointer-events-none absolute top-5 bottom-5 left-[19px] w-0.5 origin-top rounded-full bg-[linear-gradient(180deg,var(--case-primary),var(--case-accent))] lg:top-[19px] lg:right-[17%] lg:bottom-auto lg:left-5 lg:h-0.5 lg:w-auto lg:origin-left lg:bg-[linear-gradient(90deg,var(--case-primary),var(--case-accent))]"
                aria-hidden="true"
                data-progress
              />
              {steps.map((step, index) => (
                <li className="relative flex gap-5 lg:block" key={step.title}>
                  <span
                    className="relative z-[1] grid size-10 shrink-0 place-items-center rounded-full border-2 border-[var(--case-primary)] bg-white font-mono text-[11px] font-bold text-[var(--case-bg)] shadow-[0_0_0_6px_#eef3f9]"
                    data-pop
                  >
                    0{index + 1}
                  </span>
                  <div className="lg:mt-6" data-reveal>
                    <p className="text-xl font-semibold tracking-[-0.04em]">{step.title}</p>
                    <p className="mt-1.5 max-w-[260px] text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 App structure */}
        <section className={section} aria-labelledby="structure-title">
          <div className={container}>
            <SectionHeading
              index="04"
              eyebrow="App structure"
              id="structure-title"
              title={<>Mapped first, <span className={accentText}>drawn second.</span></>}
              intro="Three tabs keep it simple: Home, Portfolio and Learn. The live gold price, help desk and notifications stay one tap away in the top bar."
            />
            <CanvasFrame
              className="mt-10 sm:mt-14"
              src={appMap}
              alt="Wireframe map of the Chabi app: top bar with menu, live gold price, help desk and notifications; bottom tabs for Home, Portfolio and Learn, each with its page sections"
              label="Information architecture"
            />
          </div>
        </section>

        {/* 05 Wireframes and the decisions they carry */}
        <section className={`${section} pt-0`} aria-labelledby="wireframes-title">
          <div className={container}>
            <SectionHeading
              index="05"
              eyebrow="Wireframes"
              id="wireframes-title"
              title={<>Every tap, <span className={accentText}>thought through.</span></>}
              intro="Low-fidelity flows for a one-time gold purchase and for daily and monthly savings plans."
            />
            <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3">
              <CanvasFrame
                src={buyGoldFlow}
                alt="Wireframes: a one-time gold purchase, with quick amounts, a price breakdown and slide to buy"
                label="Buy gold"
              />
              <CanvasFrame
                src={dailyFlow}
                alt="Wireframes: a daily savings plan, from choosing the amount to setting up UPI AutoPay or bank e-NACH"
                label="Daily savings"
              />
              <CanvasFrame
                src={monthlyFlow}
                alt="Wireframes: a monthly savings plan, from choosing the amount to setting up the payment"
                label="Monthly savings"
              />
            </div>
            <p className="mt-14 font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--graphite)] uppercase sm:mt-16" data-reveal>
              Key decisions
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {decisions.map(({ title, text, Icon }) => (
                <li className={`${card} p-5 sm:p-6`} key={title} data-reveal>
                  <span className="grid size-10 place-items-center rounded-xl bg-[var(--case-bg)] text-[var(--case-accent)]">
                    <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-lg font-semibold tracking-[-0.035em]">{title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 06 Final UI: a Chabi-coloured stage, echoing the cover. */}
        <section className="group/float px-[clamp(8px,1.6vw,24px)]" aria-labelledby="ui-title" data-float-scope>
          <div className="relative overflow-hidden rounded-[clamp(28px,4vw,54px)] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,color-mix(in_srgb,var(--case-secondary)_18%,transparent),transparent_70%),linear-gradient(180deg,var(--case-bg),var(--case-deep))] py-[clamp(72px,10vw,140px)] text-white">
            <div className={container}>
              <SectionHeading
                index="06"
                eyebrow="Final UI"
                id="ui-title"
                align="center"
                onDark
                ghost={false}
                title={<>From grey boxes <span className="text-[var(--case-accent)]">to gold.</span></>}
                intro="The wireframes became a calm navy interface, with gold saved for what matters: value and the next step."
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

        {/* 07 Design system */}
        <section className={section} aria-labelledby="system-title">
          <div className={container}>
            <SectionHeading
              index="07"
              eyebrow="Design system"
              id="system-title"
              title={<>Navy for trust. <span className="text-[#9a7400]">Gold for value.</span></>}
            />
            <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-[1.15fr_1fr]">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Colour palette">
                {palette.map((swatch) => (
                  <li className={`${card} overflow-hidden`} key={swatch.hex} data-pop>
                    <span className="block h-24 sm:h-28" style={{ background: swatch.hex }} aria-hidden="true" />
                    <span className="block px-4 py-3">
                      <span className="block text-sm font-semibold">{swatch.name}</span>
                      <span className="block font-mono text-[11px] text-[var(--graphite)]">{swatch.hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[28px] bg-[linear-gradient(160deg,var(--case-surface),var(--case-deep))] p-5 text-white shadow-[0_30px_60px_-30px_rgba(0,31,69,0.6)] sm:p-7" data-reveal>
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">Components · try them</p>
                <div className="mt-6">
                  <ChabiPlayground />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="pb-[clamp(56px,8vw,96px)]" aria-labelledby="close-title">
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
    </main>
  );
}
