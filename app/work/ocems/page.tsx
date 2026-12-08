import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Code2,
  Droplets,
  Factory,
  FileChartColumn,
  FlaskConical,
  Gauge,
  LockKeyhole,
  MessagesSquare,
  Monitor,
  Palette,
  PlugZap,
  RadioTower,
  ReceiptText,
  Search,
  Server,
  ShieldCheck,
  Wallet,
  Waves,
} from "lucide-react";
import { CaseDock } from "@/components/case-study/CaseDock";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { Mark } from "@/components/case-study/Mark";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { caseThemeStyle, siteCaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `OCEMS · Case study | ${profile.name}`,
  description:
    "How Amit Verma built the whole frontend of OCEMS, an online continuous effluent monitoring system used by about 1,000 industries: React, Redux, Material UI and WebSocket, with role-based login, live data and billing.",
  alternates: { canonical: "/work/ocems" },
};

/**
 * OCEMS is confidential: no screens, no designs, no product data. The page is in the site's own theme and
 * every visual is an abstract illustration drawn in CSS. Numbered sections, for the dock's counter.
 */
const SECTION_COUNT = 5;

const facts = [
  ["Role", "Frontend developer"],
  ["Stack", "React · Redux · MUI"],
  ["Team", "8–10 people"],
  ["Time", "4–5 months"],
] as const;

const flow: Array<{ step: string; detail: string; Icon: LucideIcon }> = [
  { step: "Industries", detail: "Send their effluent to the plant", Icon: Factory },
  { step: "Tracked", detail: "How much comes in and goes out", Icon: Activity },
  { step: "Treated", detail: "Water quality read live by sensors", Icon: FlaskConical },
  { step: "Clean water", detail: "Sold back to the industries", Icon: Droplets },
  { step: "Billed", detail: "A bill for each industry", Icon: ReceiptText },
];

const modules: Array<{ name: string; Icon: LucideIcon }> = [
  { name: "Effluent tracking", Icon: Activity },
  { name: "Live sensor readings", Icon: RadioTower },
  { name: "Bill generation", Icon: ReceiptText },
  { name: "Inventory", Icon: Boxes },
  { name: "Reports", Icon: FileChartColumn },
  { name: "Plant finance", Icon: Wallet },
  { name: "Consumables", Icon: FlaskConical },
  { name: "Roles and logins", Icon: ShieldCheck },
];

const team: Array<{ name: string; Icon: LucideIcon }> = [
  { name: "Designers", Icon: Palette },
  { name: "Researchers", Icon: Search },
  { name: "Backend developers", Icon: Server },
  { name: "Client communication", Icon: MessagesSquare },
];

const duties: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "Designs to UI", text: "Turned the designs into React screens with Material UI.", Icon: Code2 },
  { title: "API integration", text: "Connected every module to the backend APIs.", Icon: PlugZap },
  { title: "Secure, role-based login", text: "Two logins, and screens that follow each role’s permissions.", Icon: LockKeyhole },
  { title: "Performance", text: "Lazy loading, code splitting, memoization and pagination.", Icon: Gauge },
];

const roles = ["Plant admin", "Operator", "Inventory"];

/** The home page's dark section background (as on the Case studies and Tools sections). */
const siteDark =
  "bg-[radial-gradient(ellipse_70%_55%_at_88%_0%,rgba(134,47,231,0.24),transparent_66%),radial-gradient(ellipse_55%_45%_at_6%_34%,rgba(189,143,240,0.09),transparent_70%),linear-gradient(162deg,#171521_0%,#10151e_55%,#191523_100%)]";
const container = "px-[var(--layout-hero-inset)]";
const section = "relative py-[clamp(72px,10vw,136px)]";
const accentText = "text-[var(--voltage-violet)]";
const label = "font-mono text-[10px] font-semibold tracking-[0.16em] uppercase";
/** Looping CSS animations pause while their section is off screen (CaseMotion sets data-offscreen). */
const paused = "group-data-[offscreen]/float:[animation-play-state:paused]";
const floatLoop = `motion-safe:animate-case-float ${paused}`;
const gridLines =
  "pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:56px_56px]";
const darkCard =
  "relative isolate overflow-hidden rounded-[clamp(24px,3vw,36px)] border border-white/12 bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,rgba(134,47,231,0.2),transparent_70%),linear-gradient(155deg,#231d33,#1a1726_55%,#141320)]";
const stage = "relative grid h-[200px] place-items-center overflow-hidden rounded-[22px] border border-white/10 bg-[rgba(16,21,30,0.6)] px-5";

function Mist({ className }: { className: string }) {
  return <span className={`pointer-events-none absolute inset-0 -z-10 ${className}`} aria-hidden="true" />;
}

/** Floating glass chip on the cover. */
function FloatChip({ text, className, delay }: { text: string; className: string; delay: string }) {
  return (
    <span className={`absolute z-10 ${className}`}>
      <span className="block animate-case-rise motion-reduce:animate-none" style={{ animationDelay: delay }}>
        <span
          className={`flex items-center gap-2 rounded-full border border-white/15 bg-[rgba(23,21,33,0.78)] px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap text-white shadow-[0_16px_34px_-14px_rgba(0,0,0,0.6)] backdrop-blur-md sm:text-[13px] ${floatLoop}`}
          style={{ animationDelay: `-${delay}` }}
        >
          <span className="size-2 rounded-full bg-[var(--lavender-mist)]" aria-hidden="true" />
          {text}
        </span>
      </span>
    </span>
  );
}

/** A reading travelling along a connector, left to right, on a loop. */
function Connector({ delay = "0s" }: { delay?: string }) {
  return (
    <span className="relative h-px min-w-6 flex-1 overflow-hidden bg-white/15" aria-hidden="true">
      <span className={`absolute inset-y-0 left-0 w-full motion-safe:animate-case-travel motion-reduce:hidden ${paused}`} style={{ animationDelay: delay }}>
        <span className="absolute top-1/2 left-0 h-[3px] w-5 -translate-x-full -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,transparent,var(--lavender-mist))]" />
      </span>
    </span>
  );
}

function Node({ Icon, name }: { Icon: LucideIcon; name: string }) {
  return (
    <span className="flex shrink-0 flex-col items-center gap-2 text-center">
      <span className="grid size-12 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-[var(--lavender-mist)]">
        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="text-[11px] font-semibold text-white/80">{name}</span>
    </span>
  );
}

/** Challenge 01: one login screen splits into plant and industry sides; plant roles are made by the admin. */
function RolesArt() {
  return (
    <div className={stage} aria-hidden="true">
      <div className="flex w-full max-w-[300px] flex-col items-center">
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white">Login</span>
        <span className="h-4 w-px bg-white/25" />
        <span className="h-px w-[56%] bg-white/25" />
        <div className="grid w-full grid-cols-2">
          {["Plant side", "Industry side"].map((side) => (
            <span className="flex flex-col items-center" key={side}>
              <span className="h-3 w-px bg-white/25" />
              <span className="rounded-full bg-[var(--voltage-violet)] px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(134,47,231,0.8)]">{side}</span>
            </span>
          ))}
        </div>
        <div className="mt-4 flex w-full flex-wrap justify-center gap-1.5">
          {roles.map((role) => (
            <span className="rounded-md border border-white/12 bg-white/[0.06] px-2 py-1 text-[10px] font-medium text-white/75" key={role} data-pop>
              {role}
            </span>
          ))}
          <span className="rounded-md border border-dashed border-[var(--lavender-mist)] px-2 py-1 text-[10px] font-semibold text-[var(--lavender-mist)]" data-pop>
            + New role
          </span>
        </div>
      </div>
    </div>
  );
}

/** Challenge 02: sensor readings over WebSocket to a screen that updates live. */
function LiveArt() {
  return (
    <div className={stage} aria-hidden="true">
      <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-white/80 uppercase">
        <span className="size-1.5 rounded-full bg-[var(--lavender-mist)] motion-safe:animate-pulse" />
        Live
      </span>
      <div className="flex w-full max-w-[320px] items-center gap-2">
        <Node Icon={RadioTower} name="Sensors" />
        <Connector />
        <Node Icon={Waves} name="WebSocket" />
        <Connector delay="-1.2s" />
        <Node Icon={Monitor} name="Screen" />
      </div>
    </div>
  );
}

/** Challenge 03: two bills, each with different contents. Skeleton lines only, no figures. */
function BillArt() {
  const bills = [
    { name: "Industry A", lines: ["w-[70%]", "w-[52%]", "w-[62%]"], place: "-rotate-[5deg] -translate-x-[30%]" },
    { name: "Industry B", lines: ["w-[58%]", "w-[74%]", "w-[44%]", "w-[66%]", "w-[50%]"], place: "rotate-[4deg] translate-x-[30%] translate-y-2" },
  ];
  return (
    <div className={stage} aria-hidden="true">
      {bills.map(({ name, lines, place }) => (
        <span className={`absolute w-[min(44%,150px)] rounded-xl border border-white/15 bg-[#221d30] p-3 shadow-[0_18px_34px_-14px_rgba(0,0,0,0.7)] ${place}`} key={name}>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-white/85">
            <ReceiptText size={12} className="text-[var(--lavender-mist)]" />
            {name}
          </span>
          <span className="mt-3 grid gap-1.5">
            {lines.map((width, index) => (
              <i className={`block h-1.5 rounded-full bg-white/20 ${width}`} key={index} />
            ))}
          </span>
          <i className="mt-3 block h-2 w-[40%] rounded-full bg-[var(--lavender-mist)]/70" />
        </span>
      ))}
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[var(--orchid-wash)]">
      <code>{code}</code>
    </pre>
  );
}

/** Code splitting: one bundle becomes smaller chunks, loaded as needed. */
function ChunksArt() {
  return (
    <div className="grid gap-2 p-4 font-mono text-[11px] text-white/80" aria-hidden="true">
      <span className="flex h-7 items-center rounded-lg bg-white/10 px-3 text-white/50 line-through decoration-white/30">app.js</span>
      <span className="grid grid-cols-[1.2fr_1fr_1fr] gap-1.5">
        {["main", "billing", "reports"].map((chunk) => (
          <span className="flex h-7 items-center justify-center rounded-lg bg-[linear-gradient(135deg,var(--voltage-violet),var(--ultra-violet))] text-white" key={chunk} data-pop>
            {chunk}
          </span>
        ))}
      </span>
    </div>
  );
}

/** Pagination: a page at a time. */
function PagesArt() {
  return (
    <div className="flex items-center justify-center gap-1.5 p-4 font-mono text-[12px] font-semibold text-white/70" aria-hidden="true">
      <span className="grid size-8 place-items-center rounded-lg bg-white/8">
        <ChevronLeft size={14} />
      </span>
      {["1", "2", "3", "…"].map((page) => (
        <span className={`grid size-8 place-items-center rounded-lg ${page === "2" ? "bg-[var(--voltage-violet)] text-white" : "bg-white/8"}`} key={page}>
          {page}
        </span>
      ))}
      <span className="grid size-8 place-items-center rounded-lg bg-white/8">
        <ChevronRight size={14} />
      </span>
    </div>
  );
}

const speed: Array<{ title: string; text: string; art: ReactNode }> = [
  {
    title: "Lazy loading",
    text: "Heavy screens like reports load only when someone opens them.",
    art: <CodeBlock code={`const Reports = lazy(() =>\n  import("./Reports")\n);`} />,
  },
  { title: "Code splitting", text: "The app ships in smaller pieces, so the first load stays light.", art: <ChunksArt /> },
  {
    title: "Memoization",
    text: "Costly work isn’t redone on every live update.",
    art: <CodeBlock code={`const rows = useMemo(\n  () => toRows(readings),\n  [readings]\n);`} />,
  },
  { title: "Pagination", text: "Long lists load one page at a time.", art: <PagesArt /> },
];

export default function OcemsCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--surface-warm)] pb-24 text-[var(--midnight-ink)] selection:bg-[var(--lavender-field)] selection:text-[var(--midnight-ink)]"
      style={caseThemeStyle(siteCaseTheme)}
    >
      <CaseMotion>
        {/* Cover: a dark violet card; ripples spreading from a water drop stand in for the product. */}
        <section
          className="group/float px-[var(--layout-hero-inset)] pt-[var(--layout-hero-inset)]"
          aria-labelledby="case-title"
          data-float-scope
          data-dock-label="Case study"
        >
          <div
            className={`relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] border border-white/10 ${siteDark} text-white lg:h-[clamp(600px,calc(88svh-var(--layout-hero-inset)),880px)]`}
          >
            <span className={`${gridLines} opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_70%_50%,black,transparent)]`} aria-hidden="true" />
            <div className="grid h-full gap-4 px-[clamp(22px,5vw,72px)] pt-[clamp(44px,8vw,64px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:pt-0">
              <div className="relative z-10 lg:pb-6">
                <p className="animate-case-rise font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--lavender-mist)] uppercase motion-reduce:animate-none sm:text-[11px]">
                  Case study · Web app
                </p>
                <h1
                  className="mt-3 w-fit animate-case-rise pr-[0.06em] text-[clamp(4.5rem,13vw,11rem)] leading-[0.8] font-semibold tracking-[-0.09em] [animation-delay:80ms] motion-reduce:animate-none"
                  id="case-title"
                >
                  OCEMS<span className="text-[var(--lavender-mist)]">.</span>
                </h1>
                <p className="mt-4 animate-case-rise font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase [animation-delay:120ms] motion-reduce:animate-none sm:text-[11px]">
                  Online Continuous Effluent Monitoring System
                </p>
                <p className="mt-5 max-w-[500px] animate-case-rise text-[clamp(1rem,1.5vw,1.25rem)] leading-snug font-medium text-white/75 [animation-delay:160ms] motion-reduce:animate-none">
                  Software that runs effluent treatment plants: live water readings, billing, inventory and reports. I built the whole frontend, end to end.
                </p>
                <dl className="mt-8 grid max-w-[500px] animate-case-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 [animation-delay:240ms] motion-reduce:animate-none">
                  {facts.map(([term, detail]) => (
                    <div className="bg-[rgba(23,21,33,0.86)] px-4 py-3" key={term}>
                      <dt className="font-mono text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">{term}</dt>
                      <dd className="mt-1 text-sm leading-tight font-semibold">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="relative h-[clamp(380px,112vw,520px)] lg:h-full" aria-hidden="true">
                <div className="absolute top-1/2 left-1/2 aspect-square w-[min(88%,520px)] -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(134,47,231,0.38),transparent_64%)]" />
                  {["0s", "-1.5s", "-3s"].map((delay, index) => (
                    <span
                      className={`absolute inset-0 rounded-full border border-[rgba(173,109,244,0.45)] motion-safe:animate-case-ripple ${paused} ${index === 0 ? "motion-reduce:scale-[0.5]" : index === 1 ? "motion-reduce:scale-[0.75]" : ""}`}
                      style={{ animationDelay: delay }}
                      key={delay}
                    />
                  ))}
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="block animate-case-rise [animation-delay:300ms] motion-reduce:animate-none">
                      <span className="grid size-[clamp(96px,11vw,148px)] place-items-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.22),rgba(134,47,231,0.35)_55%,rgba(23,21,33,0.9))] shadow-[0_30px_70px_-20px_rgba(134,47,231,0.7)] backdrop-blur-md">
                        <Droplets className="size-[42%] text-white" strokeWidth={1.5} />
                      </span>
                    </span>
                  </span>
                </div>
                <FloatChip text="Plant side" className="top-[12%] left-[4%] lg:top-[20%] lg:left-[6%]" delay="0.5s" />
                <FloatChip text="Industry side" className="top-[22%] right-[2%] lg:top-[30%] lg:right-[4%]" delay="0.65s" />
                <FloatChip text="Live over WebSocket" className="right-[2%] bottom-[22%] lg:right-[10%] lg:bottom-[28%]" delay="0.8s" />
                {/* Real number, from Amit: about 1,000 industries use it. */}
                <div className="absolute bottom-[4%] left-0 z-20 lg:bottom-[12%] lg:left-[2%]">
                  <div className="animate-case-rise [animation-delay:700ms] motion-reduce:animate-none">
                    <div className={`rounded-2xl border border-white/15 bg-[rgba(23,21,33,0.82)] px-4 py-3 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md ${floatLoop} [animation-delay:-2s]`}>
                      <span className="block text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none font-semibold tracking-[-0.06em]">~1,000</span>
                      <span className="mt-1 block text-[12px] font-medium text-white/65">industries use it today</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 Overview: what the plant does, as a flow that draws itself, then the modules. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="overview-title" data-dock-label="Overview" data-dock-index="01">
          <Mist className="bg-[radial-gradient(ellipse_42%_48%_at_96%_8%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_36%_40%_at_0%_96%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="01"
              eyebrow="Overview"
              id="overview-title"
              layout="split"
              title={<>Effluent in, <span className={accentText}>clean water out.</span></>}
              intro="Industries send their effluent to a treatment plant. The plant cleans it and sells the clean water back to them. OCEMS is the software that runs it all."
            />

            <div className="relative mt-12 rounded-[clamp(24px,3vw,36px)] border border-white bg-white p-[clamp(22px,3.4vw,44px)] shadow-[0_30px_60px_-34px_rgba(17,24,39,0.28)] sm:mt-16" data-reveal>
              <p className={`${label} text-[var(--voltage-violet)]`}>How the plant works</p>
              <ol className="relative mt-8 grid gap-6 lg:grid-cols-5 lg:gap-4">
                <span className="absolute bg-[rgba(17,24,39,0.1)] max-lg:top-2 max-lg:bottom-2 max-lg:left-[21px] max-lg:w-px lg:inset-x-[10%] lg:top-[21px] lg:h-px" aria-hidden="true" />
                <span
                  className="absolute origin-top bg-[linear-gradient(var(--voltage-violet),var(--lavender-mist))] max-lg:top-2 max-lg:bottom-2 max-lg:left-[21px] max-lg:w-px lg:inset-x-[10%] lg:top-[21px] lg:h-px lg:origin-left lg:bg-[linear-gradient(90deg,var(--voltage-violet),var(--lavender-mist))]"
                  data-progress
                  aria-hidden="true"
                />
                {flow.map(({ step, detail, Icon }) => (
                  <li className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center" key={step}>
                    <span
                      className="grid size-[43px] shrink-0 place-items-center rounded-full bg-[var(--voltage-violet)] text-white shadow-[0_10px_24px_-8px_rgba(134,47,231,0.7)]"
                      data-pop
                    >
                      <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-lg leading-tight font-semibold tracking-[-0.03em]">{step}</span>
                      <span className="mt-1 block text-sm leading-snug font-medium text-[var(--graphite)]">{detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p className={`${label} mt-[clamp(48px,7vw,88px)] text-[var(--graphite)]`} data-reveal>
              Inside the software
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
              {modules.map(({ name, Icon }) => (
                <li
                  className="flex items-center gap-3 rounded-[20px] border border-white bg-white p-4 shadow-[0_20px_40px_-30px_rgba(17,24,39,0.3)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgba(95,37,158,0.35)] motion-reduce:transition-none sm:p-5"
                  key={name}
                  data-reveal
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--lavender-field)] text-[var(--ultra-violet)]">
                    <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="text-[14px] leading-tight font-semibold tracking-[-0.02em] sm:text-[15px]">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 My role: the team around one highlighted tile, then what I owned. */}
        <section className={`${section} isolate overflow-clip pt-0`} aria-labelledby="role-title" data-dock-label="My role" data-dock-index="02">
          <div className={container}>
            <SectionHeading
              index="02"
              eyebrow="My role"
              id="role-title"
              layout="split"
              title={<>A big team. <span className={accentText}>One frontend.</span></>}
              intro="OCEMS was built by a team of 8–10: designers, researchers, frontend and backend developers, and people who worked with the client."
            />
            <p className="mt-12 max-w-[1100px] text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.1] font-semibold tracking-[-0.055em] text-balance sm:mt-16" data-heading>
              I built <Mark tone="violet">the whole frontend, end to end</Mark>: from the designs to a working app, with <Mark tone="violet">secure, role-based login</Mark>.
            </p>

            <div className="mt-[clamp(40px,6vw,72px)] grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_1fr_1fr] lg:items-stretch lg:gap-4">
              {team.slice(0, 2).map(({ name, Icon }) => (
                <div className="flex items-center gap-3 rounded-[22px] border border-[rgba(17,24,39,0.08)] bg-white/70 p-5 lg:flex-col lg:justify-center lg:text-center" key={name} data-reveal>
                  <Icon size={20} strokeWidth={1.8} className="shrink-0 text-[var(--graphite)]" aria-hidden="true" />
                  <span className="text-[15px] font-semibold text-[var(--graphite)]">{name}</span>
                </div>
              ))}
              <div
                className="relative isolate overflow-hidden rounded-[26px] bg-[linear-gradient(150deg,var(--voltage-violet),var(--ultra-violet))] p-6 text-white shadow-[0_30px_60px_-24px_rgba(95,37,158,0.6)] max-lg:order-first sm:col-span-2 lg:col-span-1"
                data-reveal
              >
                <span className="pointer-events-none absolute -top-1/2 -right-1/3 -z-10 aspect-square w-[90%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28),transparent_65%)]" aria-hidden="true" />
                <span className={`${label} text-white/75`}>Frontend · Me</span>
                <span className="mt-3 block text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.07em]">100%</span>
                <span className="mt-2 block text-[15px] font-medium text-white/85">of the frontend, built by me</span>
              </div>
              {team.slice(2).map(({ name, Icon }) => (
                <div className="flex items-center gap-3 rounded-[22px] border border-[rgba(17,24,39,0.08)] bg-white/70 p-5 lg:flex-col lg:justify-center lg:text-center" key={name} data-reveal>
                  <Icon size={20} strokeWidth={1.8} className="shrink-0 text-[var(--graphite)]" aria-hidden="true" />
                  <span className="text-[15px] font-semibold text-[var(--graphite)]">{name}</span>
                </div>
              ))}
            </div>

            <ul className="mt-[clamp(40px,6vw,72px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {duties.map(({ title, text, Icon }, index) => (
                <li className="rounded-[26px] border border-white bg-white p-6 shadow-[0_24px_50px_-32px_rgba(17,24,39,0.28)]" key={title} data-reveal>
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-[var(--voltage-violet)] text-white shadow-[0_12px_26px_-10px_rgba(134,47,231,0.7)]">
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

        {/* 03 The hard parts: full-bleed dark band, three cards, each with an abstract illustration. */}
        <section
          className={`group/float relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="hard-title"
          data-float-scope
          data-dock-label="The hard parts"
          data-dock-index="03"
        >
          <span className={`${gridLines} opacity-50 [mask-image:radial-gradient(ellipse_80%_45%_at_50%_10%,black,transparent)]`} aria-hidden="true" />
          <div className={container}>
            <p className={`${label} text-[var(--lavender-mist)] sm:text-[11px]`} data-reveal>
              03 / Challenges
            </p>
            <h2 className="mt-4 text-[clamp(3.5rem,12vw,12rem)] leading-[0.82] font-semibold tracking-[-0.09em]" id="hard-title" data-split>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block" data-word>
                  The hard
                </span>
              </span>{" "}
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block text-[var(--lavender-mist)]" data-word>
                  parts.
                </span>
              </span>
            </h2>
            <p className="mt-8 max-w-[820px] text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.25] font-medium tracking-[-0.03em] text-white/85 lg:mt-12" data-heading>
              Three things took the most care: <Mark tone="violetSolid" className="text-white">roles that change</Mark>,{" "}
              <Mark tone="violetSolid" className="text-white">data that never stops</Mark> and bills that differ for every industry.
            </p>

            <div className="mt-[clamp(48px,7vw,96px)] grid gap-5 lg:grid-cols-3 lg:gap-6">
              <article className={`${darkCard} p-[clamp(18px,2.4vw,28px)]`} data-reveal>
                <RolesArt />
                <p className={`${label} mt-6 text-white/50`}>Challenge 01</p>
                <h3 className="mt-2 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-semibold tracking-[-0.05em]">Two logins, roles that change</h3>
                <p className="mt-3 text-[15px] leading-relaxed font-medium text-white/70">
                  Plant side and industry side log in separately. Inside the plant, roles aren’t fixed: an admin can create any role and choose its permissions, and each person sees only their screens.
                </p>
              </article>
              <article className={`${darkCard} p-[clamp(18px,2.4vw,28px)]`} data-reveal>
                <LiveArt />
                <p className={`${label} mt-6 text-white/50`}>Challenge 02</p>
                <h3 className="mt-2 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-semibold tracking-[-0.05em]">Real-time data</h3>
                <p className="mt-3 text-[15px] leading-relaxed font-medium text-white/70">
                  Water quality readings from the plant’s sensors arrive over WebSocket, and the screens update live, without a reload.
                </p>
              </article>
              <article className={`${darkCard} p-[clamp(18px,2.4vw,28px)]`} data-reveal>
                <BillArt />
                <p className={`${label} mt-6 text-white/50`}>Challenge 03</p>
                <h3 className="mt-2 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-semibold tracking-[-0.05em]">Dynamic bill generation</h3>
                <p className="mt-3 text-[15px] leading-relaxed font-medium text-white/70">
                  Bills are made for each industry, and what goes on a bill changes from one industry to the next. I built the module to handle that.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 04 Performance: four techniques, each with a small illustrative snippet or drawing. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="speed-title" data-dock-label="Performance" data-dock-index="04">
          <span
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(17,24,39,0.14)_1px,transparent_1.4px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_55%,black,transparent)]"
            aria-hidden="true"
          />
          <div className={container}>
            <SectionHeading
              index="04"
              eyebrow="Performance"
              id="speed-title"
              layout="center"
              title={<>Built to <span className={accentText}>stay fast.</span></>}
              intro={
                <>
                  A data-heavy app, kept quick with <Mark tone="violet">four techniques</Mark>.
                </>
              }
            />
            <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {speed.map(({ title, text, art }, index) => (
                <li className="flex flex-col rounded-[26px] border border-white bg-white p-5 shadow-[0_24px_50px_-32px_rgba(17,24,39,0.28)]" key={title} data-reveal>
                  <div className="flex min-h-[124px] flex-col justify-center overflow-hidden rounded-2xl bg-[#171521]">{art}</div>
                  <div className="mt-5 flex items-center justify-between px-1">
                    <h3 className="text-xl leading-tight font-semibold tracking-[-0.04em]">{title}</h3>
                    <span className="font-mono text-[11px] font-semibold text-[var(--graphite)]">0{index + 1}</span>
                  </div>
                  <p className="mt-2 px-1 text-[15px] leading-relaxed font-medium text-[var(--graphite)]">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--graphite)] uppercase" data-reveal>
              Code shown is illustrative, not from the product
            </p>
          </div>
        </section>

        {/* 05 Impact: the one real number, big. */}
        <section
          className={`group/float relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="impact-title"
          data-float-scope
          data-dock-label="Impact"
          data-dock-index="05"
        >
          <span className={`${gridLines} opacity-40 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,black,transparent)]`} aria-hidden="true" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[min(110vw,1100px)] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            {["0s", "-2.25s"].map((delay) => (
              <span className={`absolute inset-0 rounded-full border border-[rgba(173,109,244,0.22)] motion-safe:animate-case-ripple motion-reduce:hidden ${paused}`} style={{ animationDelay: delay }} key={delay} />
            ))}
          </div>
          <div className={`${container} text-center`}>
            <p className={`${label} text-[var(--lavender-mist)] sm:text-[11px]`} data-reveal>
              05 / Impact
            </p>
            <h2 className="mt-5 text-[clamp(5rem,20vw,19rem)] leading-[0.8] font-semibold tracking-[-0.09em]" id="impact-title" data-split>
              <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                <span className="inline-block w-fit bg-[linear-gradient(170deg,#fff_30%,var(--lavender-mist))] bg-clip-text px-[0.12em] text-transparent" data-word>
                  ~1,000
                </span>
              </span>
              <span className="sr-only"> industries use OCEMS today</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[640px] text-[clamp(1.25rem,2.4vw,2.1rem)] leading-[1.2] font-semibold tracking-[-0.04em]" data-heading aria-hidden="true">
              industries use <span className="text-[var(--lavender-mist)]">OCEMS</span> today.
            </p>
            <dl className="mx-auto mt-[clamp(40px,6vw,72px)] grid max-w-[880px] gap-px overflow-hidden rounded-[24px] border border-white/12 bg-white/12 sm:grid-cols-3" data-reveal>
              {[
                ["My part", "The whole frontend"],
                ["Team", "8–10 people"],
                ["Time on it", "4–5 months"],
              ].map(([term, detail]) => (
                <div className="bg-[rgba(23,21,33,0.9)] px-5 py-5" key={term}>
                  <dt className="font-mono text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">{term}</dt>
                  <dd className="mt-1.5 text-lg font-semibold tracking-[-0.03em]">{detail}</dd>
                </div>
              ))}
            </dl>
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--midnight-ink)] px-6 text-sm font-semibold text-white transition-[translate,box-shadow,background-color] duration-200 hover:-translate-y-px hover:bg-[var(--ultra-violet)] hover:shadow-[0_14px_30px_rgba(95,37,158,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(17,24,39,0.14)] bg-white px-6 text-sm font-semibold transition-[translate,border-color] duration-200 hover:-translate-y-px hover:border-[var(--ultra-violet)] hover:text-[var(--ultra-violet)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none"
                href="/"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to portfolio
              </Link>
            </div>
            <p className="mt-12 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--graphite)] uppercase">
              {profile.copyright} · Illustrations only, no product data shown
            </p>
          </div>
        </section>
      </CaseMotion>
      <CaseDock total={SECTION_COUNT} name="OCEMS" />
    </main>
  );
}
