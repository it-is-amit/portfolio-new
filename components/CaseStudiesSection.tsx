"use client";

import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Droplets } from "lucide-react";
import { useLenis } from "@/components/SmoothScrollProvider";
import { ArcCarousel, type ArcCarouselHandle } from "@/components/ui/cue-chained-spring-arc-carousel";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { caseStudies, type CaseStudyCard } from "@/data/profile";
import { gsap, registerGsapPlugins, revealSectionHeading, ScrollTrigger } from "@/lib/gsap-client";
import chabiGoldSip from "@/assets/case-studies/chabi/gold-sip.webp";
import chabiHome from "@/assets/case-studies/chabi/home.webp";
import websitesCom from "@/assets/case-studies/websites/kriscent-com-home.webp";
import websitesIn from "@/assets/case-studies/websites/kriscent-in-home.webp";

/*
 * Case studies: a fanned arc of cards (ArcCarousel) inside a tall runway whose stage is `position: sticky`
 * (native sticky, like the Services showcase, so it plays well with Lenis). Scroll progress through the
 * runway turns the arc continuously (with a short hold on each card, see `detent`) and the chained springs
 * smooth it; it goes straight to the carousel, never through React state. The buttons, arrow keys and a
 * click on a side card scroll to that card's step, so scroll position stays the single source of truth.
 * Reduced motion or short viewports get a normal-height section where the buttons switch cards directly.
 */
const SCROLL_QUERY = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";
/** Scroll distance per card step in the runway. */
const STEP = "46svh";

const subscribeToScrollQuery = (onChange: () => void) => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => undefined;
  const media = window.matchMedia(SCROLL_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getScrollSnapshot = () => typeof window !== "undefined" && window.matchMedia(SCROLL_QUERY).matches;
const getServerSnapshot = () => false;

/** Share of each step, at both ends, where the arc holds still on a card. */
const HOLD = 0.2;
/** Scroll position (in cards) → arc position: eases from card to card and holds on each, so the arc always rests centred. */
const detent = (value: number) => {
  const base = Math.floor(value);
  const t = Math.min(1, Math.max(0, (value - base - HOLD) / (1 - 2 * HOLD)));
  return base + t * t * (3 - 2 * t);
};

const pad = (value: number) => String(value).padStart(2, "0");
const total = caseStudies.length;

export function CaseStudiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const carouselRef = useRef<ArcCarouselHandle>(null);
  const reducedMotion = usePrefersReducedMotion();
  const scrollMode = useSyncExternalStore(subscribeToScrollQuery, getScrollSnapshot, getServerSnapshot);
  const lenis = useLenis();
  const [focused, setFocused] = useState(0);
  const study = caseStudies[focused];

  useLayoutEffect(() => {
    const heading = sectionRef.current?.querySelector<HTMLElement>("#work-title");
    if (!heading || reducedMotion) return;
    registerGsapPlugins();
    const context = gsap.context(() => {
      revealSectionHeading(heading);
    });
    return () => context.revert();
  }, [reducedMotion]);

  // Scroll position → arc position.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !scrollMode) return;
    registerGsapPlugins();
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => carouselRef.current?.setPosition(detent(self.progress * (total - 1))),
    });
    triggerRef.current = trigger;
    carouselRef.current?.setPosition(detent(trigger.progress * (total - 1)));
    // The runway just changed the page height: re-measure every trigger below it (e.g. Contact's reveal).
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(frame);
      trigger.kill();
      triggerRef.current = null;
    };
  }, [scrollMode]);

  const goTo = useCallback(
    (index: number) => {
      const next = Math.min(total - 1, Math.max(0, index));
      const trigger = triggerRef.current;
      if (!trigger) {
        carouselRef.current?.setPosition(next);
        return;
      }
      // The scroll position whose progress maps exactly to this card.
      const top = trigger.start + (next / (total - 1)) * (trigger.end - trigger.start);
      if (lenis) lenis.scrollTo(top, { duration: 0.9 });
      else window.scrollTo({ top, behavior: "smooth" });
    },
    [lenis],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") goTo(focused + 1);
    else if (event.key === "ArrowLeft") goTo(focused - 1);
    else return;
    event.preventDefault();
  };

  const control =
    "grid size-11 place-items-center rounded-full border border-white/16 bg-white/[0.06] text-white transition-[background-color,border-color,scale,opacity] duration-200 hover:border-[var(--lavender-mist)] hover:bg-white/12 active:scale-[0.93] disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lavender-mist)] motion-reduce:transition-none";

  return (
    <section
      className="section-work relative isolate bg-[radial-gradient(ellipse_70%_55%_at_88%_0%,rgba(134,47,231,0.24),transparent_66%),radial-gradient(ellipse_55%_45%_at_6%_34%,rgba(189,143,240,0.09),transparent_70%),linear-gradient(162deg,#171521_0%,#10151e_55%,#191523_100%)] text-[var(--pure-white)]"
      id="work"
      ref={sectionRef}
      aria-labelledby="work-title"
      style={scrollMode ? { height: `calc(100svh + ${total - 1} * ${STEP})` } : undefined}
    >
      <div className={scrollMode ? "sticky top-0 flex h-svh flex-col overflow-hidden" : "relative flex flex-col overflow-hidden pb-6"}>
        <header className="relative z-10 mx-auto grid w-full max-w-[1480px] gap-6 px-[clamp(20px,5vw,84px)] pt-[clamp(80px,12vh,124px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div>
            <p className="font-mono text-[9px] tracking-[0.11em] text-[var(--lavender-mist)] uppercase">04 / Case studies</p>
            <h2 className="mt-2 text-section-heading leading-[0.88] font-semibold tracking-[-0.09em]" id="work-title">
              Case studies<span className="text-[var(--lavender-mist)]">.</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-sm leading-relaxed text-[rgba(241,245,249,0.72)] sm:text-base">
              How I take a product from the first research to the final screens.
            </p>
          </div>

          {/* The focused card's details, with the controls. */}
          <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-end lg:gap-5 lg:text-right">
            <div className="min-w-0 animate-work-swap motion-reduce:animate-none" key={study.id} aria-live="polite">
              <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--orchid-wash)] uppercase">
                {pad(focused + 1)} / {pad(total)} · {study.category}
              </p>
              <h3 className="mt-2 text-[clamp(1.75rem,3.4vw,3rem)] leading-[0.95] font-semibold tracking-[-0.06em]">{study.title}</h3>
              {study.role ? (
                <p className="mt-2 text-sm text-white/65">
                  My role · <span className="font-semibold text-white">{study.role}</span>
                </p>
              ) : null}
              {study.href ? (
                <Link
                  className="group mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--pure-white)] px-4 text-sm font-semibold text-[var(--midnight-ink)] transition-[background-color,translate] duration-200 hover:-translate-y-px hover:bg-[var(--lavender-field)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lavender-mist)] motion-reduce:transition-none"
                  href={study.href}
                >
                  Read case study
                  <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" size={16} aria-hidden="true" />
                </Link>
              ) : (
                <p className="mt-3 inline-flex min-h-11 items-center rounded-full border border-white/14 px-4 text-sm font-medium text-white/60">Case study in progress</p>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              <button className={control} type="button" onClick={() => goTo(focused - 1)} disabled={focused === 0} aria-label="Previous case study">
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button className={control} type="button" onClick={() => goTo(focused + 1)} disabled={focused === total - 1} aria-label="Next case study">
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        <div className={scrollMode ? "relative min-h-0 flex-1" : "relative h-[clamp(400px,62svh,560px)]"} onKeyDown={onKeyDown}>
          <ArcCarousel
            items={caseStudies.map((item, index) => (
              <StudyCard
                study={item}
                index={index}
                focused={index === focused}
                onSelect={() => goTo(index)}
                key={item.id}
              />
            ))}
            handleRef={carouselRef}
            onFocusChange={setFocused}
            still={reducedMotion}
            label="Case studies"
            itemLabel={(index) => `${index + 1} of ${total}: ${caseStudies[index].title}`}
          />
        </div>
      </div>
    </section>
  );
}

type StudyCardProps = {
  study: CaseStudyCard;
  index: number;
  focused: boolean;
  onSelect: () => void;
};

/** One card on the arc. A side card first brings itself to the centre; a centred real card opens its case study. */
function StudyCard({ study, index, focused, onSelect }: StudyCardProps) {
  // Each real card's rim is in its own palette: Chabi gold, the websites in the site's violet.
  const rim = study.art === "chabi" ? "gold" : study.href ? "violet" : null;
  const surface = [
    "relative block h-full w-full cursor-pointer overflow-hidden rounded-[clamp(16px,1.6vw,24px)] border text-left text-[var(--pure-white)] transition-[translate,box-shadow,border-color] duration-[400ms] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lavender-mist)] motion-reduce:transition-none [@media(hover:hover)]:group-hover/arm:-translate-y-6",
    rim === "violet"
      ? "border-[rgba(173,109,244,0.5)] shadow-[0_30px_70px_-22px_rgba(0,0,0,0.75),0_0_60px_-18px_rgba(134,47,231,0.5)] [@media(hover:hover)]:group-hover/arm:border-[rgba(173,109,244,0.8)] [@media(hover:hover)]:group-hover/arm:shadow-[0_44px_90px_-24px_rgba(0,0,0,0.8),0_0_80px_-16px_rgba(134,47,231,0.6)]"
      : rim === "gold"
      ? "border-[rgba(255,199,44,0.42)] shadow-[0_30px_70px_-22px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,199,44,0.08),0_0_60px_-18px_rgba(255,199,44,0.35)] [@media(hover:hover)]:group-hover/arm:border-[rgba(255,199,44,0.7)] [@media(hover:hover)]:group-hover/arm:shadow-[0_44px_90px_-24px_rgba(0,0,0,0.8),0_0_80px_-16px_rgba(255,199,44,0.45)]"
      : "border-white/14 shadow-[0_26px_60px_-22px_rgba(0,0,0,0.7)] [@media(hover:hover)]:group-hover/arm:border-white/30 [@media(hover:hover)]:group-hover/arm:shadow-[0_40px_80px_-24px_rgba(0,0,0,0.8)]",
  ].join(" ");

  const content = study.art === "chabi" ? (
    <ChabiCardContent study={study} index={index} />
  ) : study.art === "websites" || study.art === "ocems" ? (
    <VioletCardContent study={study} index={index} art={study.art === "websites" ? <WebsitesCardArt /> : <OcemsCardArt />} />
  ) : (
    <>
      <CardArt art={study.art} />
      <span className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(transparent,rgba(9,10,20,0.88))]" aria-hidden="true" />
      <span className="absolute inset-x-0 top-0 flex items-center justify-between p-[clamp(12px,1.2vw,18px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-white/75">{pad(index + 1)}</span>
        <span className="rounded-full border border-white/20 bg-black/20 px-2 py-1 font-mono text-[9px] font-semibold tracking-[0.1em] text-white/75 uppercase">Soon</span>
      </span>
      <span className="absolute inset-x-0 bottom-0 p-[clamp(14px,1.4vw,20px)]">
        <span className="block font-mono text-[9px] font-semibold tracking-[0.12em] text-white/65 uppercase">{study.category}</span>
        <span className="mt-1 block text-[clamp(1.15rem,1.7vw,1.6rem)] leading-none font-semibold tracking-[-0.05em]">{study.title}</span>
      </span>
      <Sheen />
    </>
  );

  if (study.href) {
    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (focused) return;
      event.preventDefault();
      onSelect();
    };
    return (
      <Link className={surface} href={study.href} onClick={onClick} aria-label={`${study.title} case study, my role: ${study.role}`}>
        {content}
      </Link>
    );
  }
  return (
    <button className={surface} type="button" onClick={onSelect} aria-label={`Show ${study.title}`}>
      {content}
    </button>
  );
}

/** A soft light sweep across the card on hover (one transform, fine pointers only). */
function Sheen() {
  return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
      <span className="absolute inset-y-0 -left-full w-full -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)] transition-transform duration-[900ms] ease-[var(--ease-out)] motion-reduce:hidden [@media(hover:hover)]:group-hover/arm:translate-x-[220%]" />
    </span>
  );
}

/** The real case study: two of Chabi's screens, its name, and my role with what I did. */
function ChabiCardContent({ study, index }: { study: CaseStudyCard; index: number }) {
  return (
    <>
      <span
        className="absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_75%_40%,rgba(255,199,44,0.3),transparent_70%),radial-gradient(ellipse_70%_40%_at_10%_0%,rgba(79,191,251,0.22),transparent_70%),linear-gradient(165deg,#0b3a70,#002b5b_45%,#001634)]"
        aria-hidden="true"
      />
      <span
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_35%,black,transparent)]"
        aria-hidden="true"
      />
      {/* Two screens, overlapping. */}
      <span className="absolute top-[19%] left-[50%] w-[42%] translate-x-[-8%] rotate-[9deg] overflow-hidden rounded-[clamp(9px,1vw,14px)] border-2 border-[#0d1726] opacity-90 shadow-[0_16px_30px_rgba(0,0,0,0.45)]" aria-hidden="true">
        <Image className="block h-auto w-full" src={chabiGoldSip} alt="" sizes="(min-width: 1024px) 112px, 72px" />
      </span>
      <span className="absolute top-[16%] left-[50%] w-[46%] translate-x-[-88%] -rotate-[7deg] overflow-hidden rounded-[clamp(9px,1vw,14px)] border-2 border-[#0d1726] shadow-[0_20px_40px_rgba(0,0,0,0.5)]" aria-hidden="true">
        <Image className="block h-auto w-full" src={chabiHome} alt="" sizes="(min-width: 1024px) 122px, 78px" />
      </span>
      <span className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(transparent,rgba(0,22,52,0.82)_38%,#001634)]" aria-hidden="true" />

      <span className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-[clamp(12px,1.2vw,18px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-white/80">{pad(index + 1)}</span>
        <span className="flex items-center gap-1.5">
          <span className="rounded-full bg-[#ffc72c] px-2 py-1 font-mono text-[8px] font-bold tracking-[0.1em] text-[#001f45] uppercase max-[1023px]:hidden">Case study</span>
          <span className="grid size-8 place-items-center rounded-full bg-white text-[var(--midnight-ink)]" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        </span>
      </span>

      <span className="absolute inset-x-0 bottom-0 p-[clamp(13px,1.4vw,20px)]">
        <span className="block font-mono text-[9px] font-semibold tracking-[0.12em] text-[#4fbffb] uppercase">{study.category}</span>
        <span className="mt-1 block text-[clamp(1.45rem,2.2vw,2.1rem)] leading-[0.9] font-semibold tracking-[-0.06em]">
          {study.title}
          <span className="text-[#ffc72c]">.</span>
        </span>
        {/* My role, then what I did. */}
        <span className="mt-2.5 flex items-center gap-1.5 border-t border-white/12 pt-2.5">
          <span className="font-mono text-[8px] font-semibold tracking-[0.12em] text-white/55 uppercase">Role</span>
          <span className="rounded-full border border-[rgba(255,199,44,0.5)] bg-[rgba(255,199,44,0.12)] px-2 py-0.5 text-[clamp(10px,0.85vw,12px)] font-semibold text-[#ffd75e]">
            {study.role}
          </span>
        </span>
        <span className="mt-2 flex flex-wrap gap-1 max-[1023px]:hidden">
          {study.work.map((item) => (
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/80" key={item}>
              {item}
            </span>
          ))}
        </span>
      </span>
      <Sheen />
    </>
  );
}

/** The websites case study: the two revamped homepages in browser windows. */
function WebsitesCardArt() {
  const windows = [
    { src: websitesCom, place: "top-[11%] left-[30%] w-[86%] rotate-[6deg] opacity-90" },
    { src: websitesIn, place: "top-[19%] left-[-10%] w-[86%] -rotate-[4deg]" },
  ];
  return (
    <>
      <span
        className="absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_70%_30%,rgba(134,47,231,0.45),transparent_70%),linear-gradient(165deg,#231d33,#171521_45%,#10151e)]"
        aria-hidden="true"
      />
      {windows.map(({ src, place }) => (
        <span className={`absolute ${place} overflow-hidden rounded-[clamp(6px,0.6vw,9px)] border border-white/15 bg-[#1b1726] shadow-[0_16px_30px_rgba(0,0,0,0.5)]`} key={src.src} aria-hidden="true">
          <span className="flex gap-[3px] border-b border-white/10 bg-[#221d30] px-1.5 py-1">
            <i className="size-1 rounded-full bg-white/30" />
            <i className="size-1 rounded-full bg-white/30" />
            <i className="size-1 rounded-full bg-white/30" />
          </span>
          <Image className="block h-auto w-full" src={src} alt="" sizes="(min-width: 1024px) 230px, 150px" />
        </span>
      ))}
      <span className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(transparent,rgba(16,21,30,0.85)_38%,#10151e)]" aria-hidden="true" />

    </>
  );
}

/** OCEMS is confidential, so its card is abstract: ripples spreading from a water drop. Static (no loop on the carousel). */
function OcemsCardArt() {
  return (
    <span className="absolute inset-0" aria-hidden="true">
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_32%,rgba(134,47,231,0.5),transparent_70%),linear-gradient(165deg,#231d33,#171521_45%,#10151e)]" />
      <span className="absolute top-[34%] left-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2">
        {["scale-[0.3]", "scale-[0.48]", "scale-[0.68]", "scale-[0.9]"].map((ring, index) => (
          <span className={`absolute inset-0 rounded-full border border-[rgba(173,109,244,0.5)] ${ring}`} style={{ opacity: 1 - index * 0.2 }} key={ring} />
        ))}
      </span>
      <span className="absolute top-[34%] left-1/2 grid aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.25),rgba(134,47,231,0.45)_55%,rgba(23,21,33,0.9))] shadow-[0_18px_40px_-12px_rgba(134,47,231,0.8)]">
        <Droplets className="size-[46%] text-white" strokeWidth={1.6} />
      </span>
      <span className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(transparent,rgba(16,21,30,0.85)_38%,#10151e)]" />
    </span>
  );
}

/** A real case study card in the site's palette: art on top, then the title, my role and what I did. */
function VioletCardContent({ study, index, art }: { study: CaseStudyCard; index: number; art: ReactNode }) {
  return (
    <>
      {art}
      <span className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-[clamp(12px,1.2vw,18px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-white/80">{pad(index + 1)}</span>
        <span className="flex items-center gap-1.5">
          <span className="rounded-full bg-[var(--lavender-mist)] px-2 py-1 font-mono text-[8px] font-bold tracking-[0.1em] text-[#171521] uppercase max-[1023px]:hidden">Case study</span>
          <span className="grid size-8 place-items-center rounded-full bg-white text-[var(--midnight-ink)]" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        </span>
      </span>

      <span className="absolute inset-x-0 bottom-0 p-[clamp(13px,1.4vw,20px)]">
        <span className="block font-mono text-[9px] font-semibold tracking-[0.12em] text-[var(--lavender-mist)] uppercase">{study.category}</span>
        <span className="mt-1 block text-[clamp(1.3rem,2vw,1.9rem)] leading-[0.92] font-semibold tracking-[-0.06em]">
          {study.title}
          <span className="text-[var(--lavender-mist)]">.</span>
        </span>
        <span className="mt-2.5 flex items-center gap-1.5 border-t border-white/12 pt-2.5">
          <span className="font-mono text-[8px] font-semibold tracking-[0.12em] text-white/55 uppercase">Role</span>
          <span className="rounded-full border border-[rgba(173,109,244,0.55)] bg-[rgba(134,47,231,0.18)] px-2 py-0.5 text-[clamp(10px,0.85vw,12px)] font-semibold text-[var(--orchid-wash)]">
            {study.role}
          </span>
        </span>
        <span className="mt-2 flex flex-wrap gap-1 max-[1023px]:hidden">
          {study.work.map((item) => (
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/80" key={item}>
              {item}
            </span>
          ))}
        </span>
      </span>
      <Sheen />
    </>
  );
}

/** Placeholder illustrations, drawn in CSS (no image requests). */
function CardArt({ art }: { art: Exclude<CaseStudyCard["art"], "chabi" | "websites" | "ocems"> }) {
  switch (art) {
    case "dashboard":
      return (
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_10%,rgba(235,218,253,0.35),transparent_70%),linear-gradient(155deg,#862fe7,#5f259e_60%,#2b1350)]" aria-hidden="true">
          <span className="absolute top-[18%] left-[10%] flex h-[46%] w-[80%] gap-[6%] rounded-xl border border-white/20 bg-white/10 p-[6%]">
            <span className="flex w-[22%] flex-col gap-[14%]">
              {[0, 1, 2, 3].map((row) => (
                <i className="h-[8%] rounded-full bg-white/35" key={row} />
              ))}
            </span>
            <span className="flex flex-1 items-end gap-[8%]">
              {[44, 70, 52, 88, 64].map((height, bar) => (
                <i className="flex-1 rounded-t-[4px] bg-[linear-gradient(var(--lavender-field),rgba(235,218,253,0.35))]" style={{ height: `${height}%` }} key={bar} />
              ))}
            </span>
          </span>
        </span>
      );
    case "system":
      return (
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_20%_15%,rgba(255,236,170,0.5),transparent_70%),linear-gradient(160deg,#c4973f,#8a6420_60%,#3d2a0c)]" aria-hidden="true">
          <span className="absolute top-[16%] left-[12%] grid w-[76%] grid-cols-3 gap-[8%]">
            {["#fff7df", "#f5d27a", "#c4973f", "#862fe7", "#ad6df4", "#111827"].map((swatch) => (
              <i className="aspect-square rounded-full border border-white/30" style={{ background: swatch }} key={swatch} />
            ))}
          </span>
          <span className="absolute top-[47%] left-[12%] text-[clamp(2rem,3.4vw,3.25rem)] leading-none font-semibold tracking-[-0.06em] text-white/90">Aa</span>
        </span>
      );
  }
}
