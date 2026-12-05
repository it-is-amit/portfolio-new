"use client";

import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLenis } from "@/components/SmoothScrollProvider";
import { ArcCarousel } from "@/components/ui/cue-chained-spring-arc-carousel";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { caseStudies, type CaseStudyCard } from "@/data/profile";
import { gsap, registerGsapPlugins, revealSectionHeading, ScrollTrigger } from "@/lib/gsap-client";
import chabiHome from "@/assets/case-studies/chabi/home.webp";

/*
 * Case studies: a fanned arc of cards (ArcCarousel) inside a tall runway whose stage is `position: sticky`
 * (native sticky, like the Services showcase, so it plays well with Lenis). Scrolling through the runway
 * moves the active card one step at a time and the arc ripples to it; the buttons, arrow keys and a click
 * on a side card scroll to that card's step, so scroll position stays the single source of truth.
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

const pad = (value: number) => String(value).padStart(2, "0");
const total = caseStudies.length;

export function CaseStudiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const scrollMode = useSyncExternalStore(subscribeToScrollQuery, getScrollSnapshot, getServerSnapshot);
  const lenis = useLenis();
  const [active, setActive] = useState(0);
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

  // Scroll position → active card.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !scrollMode) return;
    registerGsapPlugins();
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const next = Math.round(self.progress * (total - 1));
        setActive((current) => (current === next ? current : next));
      },
    });
    triggerRef.current = trigger;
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
        setActive(next);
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
            activeIndex={active}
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

/** One card on the arc. A side card first brings itself to the centre; the centred Chabi card opens its case study. */
function StudyCard({ study, index, focused, onSelect }: StudyCardProps) {
  const surface =
    "relative block h-full w-full cursor-pointer overflow-hidden rounded-[clamp(16px,1.6vw,24px)] border border-white/14 text-left text-[var(--pure-white)] shadow-[0_26px_60px_-22px_rgba(0,0,0,0.7)] transition-[translate,box-shadow,border-color] duration-[400ms] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lavender-mist)] motion-reduce:transition-none [@media(hover:hover)]:group-hover/arm:-translate-y-6 [@media(hover:hover)]:group-hover/arm:border-white/30 [@media(hover:hover)]:group-hover/arm:shadow-[0_40px_80px_-24px_rgba(0,0,0,0.8)]";
  const content = (
    <>
      <CardArt art={study.art} />
      <span className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(transparent,rgba(9,10,20,0.88))]" aria-hidden="true" />
      <span className="absolute inset-x-0 top-0 flex items-center justify-between p-[clamp(12px,1.2vw,18px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-white/75">{pad(index + 1)}</span>
        {study.href ? (
          <span className="grid size-8 place-items-center rounded-full bg-white text-[var(--midnight-ink)]" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        ) : (
          <span className="rounded-full border border-white/20 bg-black/20 px-2 py-1 font-mono text-[9px] font-semibold tracking-[0.1em] text-white/75 uppercase">Soon</span>
        )}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-[clamp(14px,1.4vw,20px)]">
        <span className="block font-mono text-[9px] font-semibold tracking-[0.12em] text-white/65 uppercase">{study.category}</span>
        <span className="mt-1 block text-[clamp(1.15rem,1.7vw,1.6rem)] leading-none font-semibold tracking-[-0.05em]">{study.title}</span>
      </span>
    </>
  );

  if (study.href) {
    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (focused) return;
      event.preventDefault();
      onSelect();
    };
    return (
      <Link className={surface} href={study.href} onClick={onClick} aria-label={`${study.title} case study`}>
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

/** Card illustrations. Chabi shows its real home screen; the placeholders are drawn in CSS (no image requests). */
function CardArt({ art }: { art: CaseStudyCard["art"] }) {
  switch (art) {
    case "chabi":
      return (
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_70%_85%,rgba(255,199,44,0.35),transparent_70%),linear-gradient(160deg,#0b3a70,#002b5b_50%,#001f45)]" aria-hidden="true">
          <span className="absolute top-[16%] left-1/2 w-[62%] -translate-x-1/2 -rotate-[6deg] overflow-hidden rounded-[clamp(10px,1.2vw,16px)] border-[3px] border-[#0d1726] shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
            <Image className="block h-auto w-full" src={chabiHome} alt="" sizes="(min-width: 1024px) 170px, 110px" />
          </span>
        </span>
      );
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
    case "website":
      return (
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_20%,rgba(173,109,244,0.4),transparent_70%),linear-gradient(160deg,#1f2433,#111827)]" aria-hidden="true">
          <span className="absolute top-[16%] left-[10%] h-[50%] w-[80%] overflow-hidden rounded-xl border border-white/16 bg-white/[0.07]">
            <span className="flex gap-1 border-b border-white/10 p-2">
              <i className="size-1.5 rounded-full bg-white/40" />
              <i className="size-1.5 rounded-full bg-white/40" />
              <i className="size-1.5 rounded-full bg-white/40" />
            </span>
            <span className="block p-[8%]">
              <i className="block h-2.5 w-[70%] rounded-full bg-white/70" />
              <i className="mt-2 block h-2 w-[45%] rounded-full bg-white/30" />
              <span className="mt-[10%] grid grid-cols-3 gap-[6%]">
                {[0, 1, 2].map((block) => (
                  <i className="aspect-[4/5] rounded-md bg-[linear-gradient(160deg,rgba(173,109,244,0.6),rgba(173,109,244,0.15))]" key={block} />
                ))}
              </span>
            </span>
          </span>
        </span>
      );
    case "mobile":
      return (
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(173,109,244,0.45),transparent_70%),linear-gradient(160deg,#ebdafd,#bd8ff0)]" aria-hidden="true">
          <span className="absolute top-[13%] left-1/2 h-[56%] w-[44%] -translate-x-1/2 rounded-[18px] border-[3px] border-[#2b1350] bg-[#f8f4ff] p-[7%] shadow-[0_18px_36px_rgba(43,19,80,0.35)]">
            <i className="mx-auto block h-1 w-[36%] rounded-full bg-[#2b1350]/30" />
            <i className="mt-[16%] block aspect-[2/1] rounded-lg bg-[linear-gradient(135deg,#862fe7,#ad6df4)]" />
            <i className="mt-[12%] block h-1.5 w-[80%] rounded-full bg-[#2b1350]/25" />
            <i className="mt-[8%] block h-1.5 w-[55%] rounded-full bg-[#2b1350]/15" />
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
