import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, ArrowUpRight, Check, Gauge, Monitor, RadioTower, ReceiptText, ShieldCheck, Waves } from "lucide-react";
import { CaseDock } from "@/components/case-study/CaseDock";
import { CaseMotion } from "@/components/case-study/CaseMotion";
import { Mark } from "@/components/case-study/Mark";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { caseThemeStyle, siteCaseTheme } from "@/components/case-study/theme";
import { profile } from "@/data/profile";
import plantCover from "@/assets/case-studies/ocems/plant-cover.webp";

export const metadata: Metadata = {
  title: `OCEMS · Case study | ${profile.name}`,
  description:
    "Amit Verma's frontend work on OCEMS, an online continuous effluent monitoring system used by about 1,000 industries: the challenges and how he solved them with React, Redux, Material UI and WebSocket.",
  alternates: { canonical: "/work/ocems" },
};

/**
 * OCEMS is confidential: no screens, designs or product data. The page is about my work on it, in the site's
 * own theme; the cover photo is a generated stand-in and the drawings are abstract. Numbered sections, for the dock.
 */
const SECTION_COUNT = 4;

const facts = [
  ["Role", "Frontend developer"],
  ["Stack", "React · Redux · MUI"],
  ["Team", "8–10 people"],
  ["Time", "4–5 months"],
] as const;

const stack = ["React.js", "Redux", "Material UI", "WebSocket"];
const modules = ["Effluent tracking", "Live sensor readings", "Bill generation", "Inventory", "Reports", "Plant finance", "Consumables", "Roles and logins"];

const challenges: Array<{ title: string; text: string; Icon: LucideIcon }> = [
  { title: "Bills that change", text: "Every industry’s bill had different contents, so a fixed template couldn’t work.", Icon: ReceiptText },
  { title: "Two logins, changing roles", text: "Plant and industry users log in separately, and plant roles aren’t fixed: admins create them and set their permissions.", Icon: ShieldCheck },
  { title: "Data that never stops", text: "Sensor readings had to show up live, without anyone reloading the page.", Icon: RadioTower },
  { title: "A heavy app", text: "Many modules and long lists of data, and it still had to feel fast.", Icon: Gauge },
];

const roles = ["Plant admin", "Operator", "Inventory"];

/** The home page's dark section background (as on the Case studies and Tools sections). */
const siteDark =
  "bg-[radial-gradient(ellipse_70%_55%_at_88%_0%,rgba(134,47,231,0.24),transparent_66%),radial-gradient(ellipse_55%_45%_at_6%_34%,rgba(189,143,240,0.09),transparent_70%),linear-gradient(162deg,#171521_0%,#10151e_55%,#191523_100%)]";
const container = "px-[var(--layout-hero-inset)]";
const section = "relative py-[clamp(72px,10vw,136px)]";
const accentText = "text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]";
const label = "font-mono text-[10px] font-semibold tracking-[0.16em] uppercase";
/** Looping CSS animations pause while their section is off screen (CaseMotion sets data-offscreen). */
const paused = "group-data-[offscreen]/float:[animation-play-state:paused]";
const gridLines =
  "pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:56px_56px]";
const stage =
  "relative grid h-[220px] place-items-center overflow-hidden rounded-[24px] border border-white/10 bg-[radial-gradient(ellipse_70%_60%_at_80%_0%,rgba(134,47,231,0.3),transparent_70%),linear-gradient(160deg,#231d33,#171521_55%,#10151e)] px-5 text-white sm:h-[260px]";

function Mist({ className }: { className: string }) {
  return <span className={`pointer-events-none absolute inset-0 -z-10 ${className}`} aria-hidden="true" />;
}

function Chip({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return (
    <span
      className={
        onDark
          ? "inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.07] px-3.5 text-[13px] font-semibold text-white/85"
          : "inline-flex min-h-9 items-center rounded-full border border-[rgba(17,24,39,0.1)] bg-[var(--surface-warm)] px-3.5 text-[13px] font-semibold text-[var(--midnight-ink)] dark:border-white/12 dark:bg-white/[0.06] dark:text-[#e4dff0]"
      }
    >
      {children}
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

/** Solution 01: two bills built from flexible line items. Skeleton lines only, no figures. */
function BillArt() {
  const bills = [
    { name: "Industry A", lines: ["w-[70%]", "w-[52%]", "w-[62%]"], place: "-rotate-[5deg] -translate-x-[32%]" },
    { name: "Industry B", lines: ["w-[58%]", "w-[74%]", "w-[44%]", "w-[66%]", "w-[50%]"], place: "rotate-[4deg] translate-x-[32%] translate-y-2" },
  ];
  return (
    <div className={stage} aria-hidden="true">
      {bills.map(({ name, lines, place }) => (
        <span className={`absolute w-[min(42%,170px)] rounded-xl border border-white/15 bg-[#221d30] p-3.5 shadow-[0_18px_34px_-14px_rgba(0,0,0,0.7)] ${place}`} key={name}>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white/85">
            <ReceiptText size={13} className="text-[var(--lavender-mist)]" />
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

/** Solution 02: one login splits into plant and industry sides; plant roles are made by the admin. */
function RolesArt() {
  return (
    <div className={stage} aria-hidden="true">
      <div className="flex w-full max-w-[300px] flex-col items-center">
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold">Login</span>
        <span className="h-4 w-px bg-white/25" />
        <span className="h-px w-[56%] bg-white/25" />
        <div className="grid w-full grid-cols-2">
          {["Plant side", "Industry side"].map((side) => (
            <span className="flex flex-col items-center" key={side}>
              <span className="h-3 w-px bg-white/25" />
              <span className="rounded-full bg-[var(--voltage-violet)] px-3 py-1.5 text-[11px] font-semibold shadow-[0_8px_20px_-8px_rgba(134,47,231,0.8)]">{side}</span>
            </span>
          ))}
        </div>
        <div className="mt-4 flex w-full flex-wrap justify-center gap-1.5">
          {roles.map((role) => (
            <span className="rounded-md border border-white/12 bg-white/[0.06] px-2 py-1 text-[10px] font-medium text-white/75" key={role}>
              {role}
            </span>
          ))}
          <span className="rounded-md border border-dashed border-[var(--lavender-mist)] px-2 py-1 text-[10px] font-semibold text-[var(--lavender-mist)]">+ New role</span>
        </div>
      </div>
    </div>
  );
}

/** Solution 03: sensor readings over WebSocket to a screen that updates live. */
function LiveArt() {
  return (
    <div className={stage} aria-hidden="true">
      <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-white/80 uppercase">
        <span className="size-1.5 rounded-full bg-[var(--lavender-mist)] motion-safe:animate-pulse" />
        Live
      </span>
      <div className="flex w-full max-w-[340px] items-center gap-2">
        <Node Icon={RadioTower} name="Sensors" />
        <Connector />
        <Node Icon={Waves} name="WebSocket" />
        <Connector delay="-1.2s" />
        <Node Icon={Monitor} name="Screen" />
      </div>
    </div>
  );
}

/** Solution 04: a speed gauge reading high. */
function SpeedArt() {
  return (
    <div className={stage} aria-hidden="true">
      <svg className="w-[min(70%,240px)]" viewBox="0 0 200 116" fill="none">
        <path d="M16 106a84 84 0 0 1 168 0" stroke="rgba(255,255,255,0.12)" strokeWidth="14" strokeLinecap="round" />
        <path d="M16 106a84 84 0 0 1 152-49" stroke="url(#speed)" strokeWidth="14" strokeLinecap="round" />
        <line x1="100" y1="106" x2="150" y2="54" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="106" r="9" fill="#fff" />
        <defs>
          <linearGradient id="speed" x1="16" y1="0" x2="184" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5f259e" />
            <stop offset="1" stopColor="#ad6df4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

const solutions: Array<{ challenge: string; title: string; text: ReactNode; used: string[]; art: ReactNode }> = [
  {
    challenge: "Bills that change",
    title: "A bill builder, not a fixed template",
    text: "I built the bill generation module with flexible line items, so each industry’s bill shows only what applies to it.",
    used: ["React", "Redux", "Material UI"],
    art: <BillArt />,
  },
  {
    challenge: "Two logins, changing roles",
    title: "Screens that follow permissions",
    text: "Separate, secure logins for plant and industry. Inside the plant, screens and actions follow each role’s permissions, so people see only what their role allows, including new roles an admin creates.",
    used: ["Role-based auth", "Secure login", "Redux"],
    art: <RolesArt />,
  },
  {
    challenge: "Data that never stops",
    title: "Live updates over WebSocket",
    text: "Sensor readings stream in over WebSocket, and the screens update as new data arrives, with no reload.",
    used: ["WebSocket", "Redux"],
    art: <LiveArt />,
  },
  {
    challenge: "A heavy app",
    title: "Fast, even with lots of data",
    text: (
      <>
        <Mark tone="violet">Lazy loading</Mark> and <Mark tone="violet">code splitting</Mark> so screens load only when opened, <Mark tone="violet">memoization</Mark> so work isn’t repeated, and{" "}
        <Mark tone="violet">pagination</Mark> for long lists.
      </>
    ),
    used: ["Lazy loading", "Code splitting", "Memoization", "Pagination"],
    art: <SpeedArt />,
  },
];

const shipped = ["Plant and industry logins", "Roles and permissions", "Live sensor readings", "Bill generation", "Inventory and consumables", "Reports and plant finance"];

export default function OcemsCaseStudy() {
  return (
    <main
      className="relative isolate min-h-svh overflow-x-clip bg-[var(--surface-warm)] pb-24 text-[var(--midnight-ink)] case-shell dark:text-[#f4f2fa] dark:selection:bg-[var(--ultra-violet)] dark:selection:text-white selection:bg-[var(--lavender-field)] selection:text-[var(--midnight-ink)]"
      style={caseThemeStyle(siteCaseTheme)}
    >
      <CaseMotion>
        {/* Cover: a treatment plant photo under a dark violet overlay; the story on the left. */}
        <section className="px-[var(--layout-hero-inset)] pt-[var(--layout-hero-inset)]" aria-labelledby="case-title" data-dock-label="Case study">
          <div
            className={`relative isolate overflow-hidden rounded-[clamp(28px,4vw,54px)] border border-white/10 bg-[#10151e] text-white lg:h-[clamp(600px,calc(88svh-var(--layout-hero-inset)),880px)]`}
          >
            <Image
              className="absolute inset-0 -z-20 size-full object-cover"
              src={plantCover}
              alt=""
              sizes="100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
            />
            {/* Overlay: dark on the text side, opening up to the photo on the right (below lg: dark at the top). */}
            <span
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,21,30,0.95)_0%,rgba(23,21,33,0.88)_55%,rgba(23,21,33,0.45)_100%)] lg:bg-[linear-gradient(90deg,rgba(16,21,30,0.96)_0%,rgba(23,21,33,0.88)_40%,rgba(23,21,33,0.4)_75%,rgba(23,21,33,0.25)_100%)]"
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_0%_100%,rgba(134,47,231,0.35),transparent_70%)]" aria-hidden="true" />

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
                <p className="mt-4 animate-case-rise font-mono text-[10px] font-semibold tracking-[0.14em] text-white/65 uppercase [animation-delay:120ms] motion-reduce:animate-none sm:text-[11px]">
                  Online Continuous Effluent Monitoring System
                </p>
                <p className="mt-5 max-w-[500px] animate-case-rise text-[clamp(1rem,1.5vw,1.25rem)] leading-snug font-medium text-white/80 [animation-delay:160ms] motion-reduce:animate-none">
                  A web app for effluent treatment plants and the industries they serve. I worked on its frontend: secure logins, live data and billing.
                </p>
                <dl className="mt-8 grid max-w-[500px] animate-case-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 [animation-delay:240ms] motion-reduce:animate-none">
                  {facts.map(([term, detail]) => (
                    <div className="bg-[rgba(23,21,33,0.88)] px-4 py-3" key={term}>
                      <dt className="font-mono text-[9px] font-semibold tracking-[0.14em] text-white/60 uppercase">{term}</dt>
                      <dd className="mt-1 text-sm leading-tight font-semibold">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* The photo shows through on this side; one real number sits on it. */}
              <div className="relative h-[clamp(200px,52vw,360px)] lg:h-full">
                <div className="absolute right-0 bottom-[clamp(20px,4vw,64px)] lg:right-[2%]">
                  <div className="animate-case-rise [animation-delay:500ms] motion-reduce:animate-none">
                    <p className="rounded-2xl border border-white/15 bg-[rgba(23,21,33,0.72)] px-5 py-4 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md">
                      <span className="block text-[clamp(1.8rem,2.8vw,2.5rem)] leading-none font-semibold tracking-[-0.06em]">~1,000</span>
                      <span className="mt-1 block text-[13px] font-medium text-white/70">industries use it today</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 About the project: two lines, then what it was built with, what it has and what I did. */}
        <section className={`${section} isolate overflow-clip`} aria-labelledby="about-title" data-dock-label="About the project" data-dock-index="01">
          <Mist className="bg-[radial-gradient(ellipse_42%_48%_at_96%_8%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_36%_40%_at_0%_96%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="01"
              eyebrow="About the project"
              id="about-title"
              layout="split"
              title={<>About the <span className={accentText}>project.</span></>}
              intro="OCEMS is a monitoring and management web app for effluent treatment plants. Plant staff and the industries they serve each log in to their own side of it."
            />
            <dl className="mt-12 grid overflow-hidden rounded-[clamp(24px,3vw,36px)] border border-white bg-white shadow-[0_30px_60px_-34px_rgba(17,24,39,0.28)] dark:border-white/10 dark:bg-[#1c1728] dark:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.8)] sm:mt-16" data-reveal>
              {[
                {
                  term: "My role",
                  detail: (
                    <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-snug font-semibold tracking-[-0.02em]">
                      Frontend developer in a team of <span className="whitespace-nowrap">8–10</span>. I turned the designs into React screens, integrated the APIs, and built secure, role-based login.
                    </p>
                  ),
                },
                { term: "Built with", detail: <div className="flex flex-wrap gap-2">{stack.map((item) => <Chip key={item}>{item}</Chip>)}</div> },
                { term: "Modules", detail: <div className="flex flex-wrap gap-2">{modules.map((item) => <Chip key={item}>{item}</Chip>)}</div> },
              ].map(({ term, detail }, index) => (
                <div className={`grid gap-3 p-[clamp(20px,3vw,36px)] md:grid-cols-[180px_minmax(0,1fr)] md:items-center md:gap-8 ${index > 0 ? "border-t border-[rgba(17,24,39,0.08)] dark:border-white/8" : ""}`} key={term}>
                  <dt className={`${label} text-[var(--voltage-violet)] dark:text-[var(--orchid-wash)]`}>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 02 The challenges: full-bleed dark band with a big heading, then the four problems. */}
        <section
          className={`relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="challenges-title"
          data-dock-label="The challenges"
          data-dock-index="02"
        >
          <span className={`${gridLines} opacity-50 [mask-image:radial-gradient(ellipse_80%_45%_at_50%_10%,black,transparent)]`} aria-hidden="true" />
          <div className={container}>
            <p className={`${label} text-[var(--lavender-mist)] sm:text-[11px]`} data-reveal>
              02 / The challenges
            </p>
            <h2 className="mt-4 text-[clamp(3.5rem,12vw,12rem)] leading-[0.82] font-semibold tracking-[-0.09em]" id="challenges-title" data-split>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block" data-word>
                  The
                </span>
              </span>{" "}
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="inline-block text-[var(--lavender-mist)]" data-word>
                  challenges.
                </span>
              </span>
            </h2>
            <p className="mt-8 max-w-[820px] text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.25] font-medium tracking-[-0.03em] text-white/85 lg:mt-12" data-heading>
              A big, <Mark tone="violetSolid" className="text-white">data-heavy app</Mark> with <Mark tone="violetSolid" className="text-white">two kinds of users</Mark>. Four things made it hard.
            </p>
            <ol className="mt-[clamp(48px,7vw,96px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {challenges.map(({ title, text, Icon }, index) => (
                <li
                  className="relative isolate overflow-hidden rounded-[clamp(22px,2.6vw,32px)] border border-white/12 bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,rgba(134,47,231,0.2),transparent_70%),linear-gradient(155deg,#231d33,#1a1726_55%,#141320)] p-[clamp(20px,2.4vw,30px)]"
                  key={title}
                  data-reveal
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-[var(--voltage-violet)] shadow-[0_12px_30px_rgba(134,47,231,0.4)]">
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="w-fit bg-[linear-gradient(165deg,var(--lavender-mist),rgba(134,47,231,0.15))] bg-clip-text pr-[0.1em] text-[clamp(3rem,4.4vw,4.25rem)] leading-[0.8] font-semibold tracking-[-0.09em] text-transparent" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-[clamp(1.4rem,1.9vw,1.75rem)] leading-tight font-semibold tracking-[-0.05em]">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed font-medium text-white/70">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 How I solved them: a deck that stacks as you read (from md up), one solution per challenge. */}
        <section className={`${section} group/float isolate`} aria-labelledby="solved-title" data-float-scope data-dock-label="How I solved them" data-dock-index="03">
          <Mist className="bg-[radial-gradient(ellipse_40%_42%_at_0%_10%,color-mix(in_srgb,var(--lavender-mist)_20%,transparent),transparent_70%),radial-gradient(ellipse_36%_40%_at_100%_90%,color-mix(in_srgb,var(--voltage-violet)_8%,transparent),transparent_70%)]" />
          <div className={container}>
            <SectionHeading
              index="03"
              eyebrow="How I solved them"
              id="solved-title"
              layout="split"
              title={<>How I <span className={accentText}>solved them.</span></>}
              intro="One answer for each challenge, built on the frontend."
            />
            <ol className="mt-12 grid gap-5 sm:mt-16 md:gap-8">
              {solutions.map(({ challenge, title, text, used, art }, index) => (
                <li className="md:sticky" key={title} style={{ top: `calc(clamp(72px, 10vh, 108px) + ${index * 22}px)` }}>
                  <article
                    className="grid gap-6 rounded-[clamp(24px,3vw,40px)] border border-white bg-white p-[clamp(18px,3vw,40px)] dark:border-white/10 dark:bg-[#1c1728] dark:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.8)] shadow-[0_-20px_50px_-30px_rgba(17,24,39,0.35),0_30px_60px_-34px_rgba(17,24,39,0.28)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12"
                    data-reveal
                  >
                    <div className="lg:py-2">
                      <p className={`${label} flex flex-wrap items-center gap-2 text-[var(--graphite)]`}>
                        <span className="rounded-full bg-[var(--voltage-violet)] px-2 py-0.5 text-white">0{index + 1}</span>
                        Challenge: {challenge}
                      </p>
                      <h3 className="mt-5 text-[clamp(1.7rem,3vw,2.75rem)] leading-[0.98] font-semibold tracking-[-0.06em]">{title}</h3>
                      <p className="mt-4 max-w-[560px] text-base leading-relaxed font-medium text-[var(--graphite)] sm:text-[17px]">{text}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {used.map((item) => (
                          <Chip key={item}>{item}</Chip>
                        ))}
                      </div>
                    </div>
                    {art}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 The final product: what is live, and the one real number. Screens stay private. */}
        <section
          className={`relative isolate overflow-clip ${siteDark} py-[clamp(88px,12vw,168px)] text-white`}
          aria-labelledby="final-title"
          data-dock-label="The final product"
          data-dock-index="04"
        >
          <span className={`${gridLines} opacity-40 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,black,transparent)]`} aria-hidden="true" />
          <div className={container}>
            <SectionHeading
              index="04"
              eyebrow="The final product"
              id="final-title"
              layout="split"
              onDark
              ghost={false}
              title={<>The final <span className="text-[var(--lavender-mist)]">product.</span></>}
              intro="A secure web app for plants and industries, still in use. The screens are confidential, so they aren’t shown here."
            />
            <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-8">
              <div
                className="relative isolate flex flex-col justify-end overflow-hidden rounded-[clamp(24px,3vw,36px)] bg-[linear-gradient(150deg,var(--voltage-violet),var(--ultra-violet))] p-[clamp(24px,3.4vw,44px)] shadow-[0_30px_60px_-24px_rgba(95,37,158,0.6)] lg:min-h-[340px]"
                data-reveal
              >
                <span className="pointer-events-none absolute -top-1/3 -right-1/4 -z-10 aspect-square w-[80%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.25),transparent_65%)]" aria-hidden="true" />
                <span className="block text-[clamp(4rem,9vw,8rem)] leading-[0.8] font-semibold tracking-[-0.09em]">~1,000</span>
                <span className="mt-3 block text-[clamp(1.1rem,1.6vw,1.4rem)] font-semibold text-white/90">industries use OCEMS today</span>
              </div>
              <div className="rounded-[clamp(24px,3vw,36px)] border border-white/12 bg-white/[0.04] p-[clamp(22px,3vw,40px)]" data-reveal>
                <p className={`${label} text-white/55`}>Live in the product</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {shipped.map((item) => (
                    <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[15px] font-semibold" key={item} data-pop>
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--voltage-violet)]">
                        <Check size={14} strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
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
            <p className="mt-12 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--graphite)] uppercase">
              {profile.copyright} · Product screens are confidential and not shown
            </p>
          </div>
        </section>
      </CaseMotion>
      <CaseDock total={SECTION_COUNT} name="OCEMS" />
    </main>
  );
}
