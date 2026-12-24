"use client";

import { useLayoutEffect, useRef } from "react";
import { Award, GraduationCap, Star } from "lucide-react";
import { awards, copy, education, journey } from "@/data/profile";
import { AwardBadge } from "@/components/ui/award-badge";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { gsap, registerGsapPlugins, revealSectionHeading } from "@/lib/gsap-client";

const CARD_STACK_STEP = 16;

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLOListElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stack = stackRef.current;
    if (!section || !stack) return;

    registerGsapPlugins();
    const context = gsap.context(() => {
      const heading = section.querySelector<HTMLElement>("[data-journey-heading]");
      if (heading && !reducedMotion) revealSectionHeading(heading);

      const media = gsap.matchMedia();
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = Array.from(stack.querySelectorAll<HTMLElement>("[data-journey-card]"));
        if (cards.length < 2) return;

        const stickyTop = (index: number) =>
          Math.round(Math.min(108, Math.max(78, window.innerHeight * 0.1)) + index * CARD_STACK_STEP);

        cards.forEach((card, index) => {
          const deckTransition = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: () => `top ${stickyTop(index)}px`,
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          deckTransition.fromTo(
            card,
            { y: 24, scale: 0.985, immediateRender: false, transformOrigin: "center top", force3D: true },
            { y: 0, scale: 1, duration: 1, ease: "none" },
            0,
          );

          for (let previous = 0; previous < index; previous += 1) {
            const distanceBefore = index - 1 - previous;
            const distanceAfter = index - previous;
            deckTransition.fromTo(
              cards[previous],
              {
                y: -distanceBefore * 4,
                scale: 1 - distanceBefore * 0.012,
                immediateRender: false,
                transformOrigin: "center top",
                force3D: true,
              },
              {
                y: -distanceAfter * 4,
                scale: 1 - distanceAfter * 0.012,
                duration: 1,
                ease: "none",
              },
              0,
            );
          }
        });
      });

      // Spotlight position for the hovered card, written at most once per frame.
      let spotFrame = 0;
      let spotEvent: PointerEvent | null = null;
      const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion;
      const onPointerMove = (event: PointerEvent) => {
        spotEvent = event;
        if (spotFrame) return;
        spotFrame = window.requestAnimationFrame(() => {
          spotFrame = 0;
          const card = (spotEvent?.target as Element | null)?.closest<HTMLElement>("[data-journey-card]");
          if (!card || !spotEvent) return;
          const box = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${Math.round(spotEvent.clientX - box.left)}px`);
          card.style.setProperty("--spot-y", `${Math.round(spotEvent.clientY - box.top)}px`);
        });
      };
      if (fineHover) stack.addEventListener("pointermove", onPointerMove, { passive: true });

      return () => {
        media.revert();
        if (fineHover) stack.removeEventListener("pointermove", onPointerMove);
        window.cancelAnimationFrame(spotFrame);
      };
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section className="journey-section" id="journey" ref={sectionRef} aria-labelledby="journey-title">
      <div className="journey-section__layout max-lg:grid-cols-1 md:max-lg:gap-10">
        <aside className="journey-side">
          <div className="section-marker" aria-hidden="true">
            <span className="section-marker__number">03</span>
            <span>{copy.journey}</span>
          </div>
          <div className="journey-side__sticky max-lg:static">
            <div className="journey-side__heading">
              <p className="eyebrow">{copy.journeyCaption}</p>
              <h2
                className="mt-2.5 mb-4 text-section-heading font-semibold leading-[0.88] tracking-[-0.09em] text-[var(--midnight-ink)] dark:text-[#f4f2fa]"
                id="journey-title"
                data-journey-heading
              >
                {copy.journeyTitle}<span className="text-[var(--voltage-violet)]">.</span>
              </h2>
              <p>{copy.journeyIntro}</p>
            </div>
            {/* Section numeral in the brand gradient: fills the tall sticky column on desktop. */}
            <span
              className="pointer-events-none hidden select-none bg-[linear-gradient(160deg,rgba(134,47,231,0.3),rgba(189,143,240,0.08)_78%)] bg-clip-text text-[clamp(9rem,15vw,15rem)] font-semibold leading-[0.8] tracking-[-0.1em] text-transparent lg:block"
              aria-hidden="true"
            >
              03
            </span>
          </div>
        </aside>

        <div className="journey-main flex min-w-0 flex-col gap-7">
          <ol
            className="journey-card-stack"
            data-journey-card-stack
            ref={stackRef}
            aria-label={copy.journey}
          >
            {journey.map((item, index) => (
              <li
                className="journey-card group/card max-md:h-auto max-md:min-h-0 md:max-lg:h-[220px] md:max-lg:min-h-[220px]"
                data-journey-card
                data-stack-index={index}
                key={item.id}
                aria-labelledby={`journey-${item.id}`}
              >
                <span className="journey-card__connector" aria-hidden="true" />
                {/* Cursor spotlight: a soft violet glow that follows the pointer (fine pointers only). */}
                <span
                  className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [background:radial-gradient(380px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),rgba(173,109,244,0.14),transparent_62%)] group-hover/card:opacity-100 motion-reduce:hidden"
                  aria-hidden="true"
                />
                <div className="journey-card__topline relative z-[1]">
                  <span className="journey-card__index">0{index + 1}</span>
                  <span className="journey-card__period">{item.period}</span>
                </div>
                <div className="journey-card__details relative z-[1]">
                  <h3 id={`journey-${item.id}`}>{item.role}</h3>
                  <p className="journey-card__company">{item.company}</p>
                  <p className="journey-card__description">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="journey-credentials" aria-label="Education and recognition">
            {/* Same metallic plate as the award cards (tilt, glare, prismatic foil), in the card's own violet. */}
            <AwardBadge
              as="section"
              tone="violet"
              tilt={0.6}
              className="journey-education-card [--award-glow:var(--lavender-mist)] [--award-pointer-x:50%] [--award-pointer-y:50%] [--award-tilt-x:0deg] [--award-tilt-y:0deg] [--award-glare-opacity:0.42] [--award-lift:0px] [transform:perspective(1100px)_rotateX(var(--award-tilt-x))_rotateY(var(--award-tilt-y))_translateY(var(--award-lift))] [transform-style:preserve-3d] transition-[transform,box-shadow,border-color] duration-[240ms] ease-[var(--ease-out)] motion-safe:hover:[--award-lift:-3px] motion-safe:hover:border-[color-mix(in_srgb,var(--lavender-mist)_70%,white)] motion-safe:hover:will-change-transform"
              aria-labelledby="education-title"
            >
              {/* Polished-metal sheen, as on the award cards. */}
              <span
                className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] bg-[radial-gradient(ellipse_at_95%_0%,rgba(255,255,255,0.3),transparent_56%),linear-gradient(120deg,rgba(255,255,255,0.22),transparent_42%)] opacity-90 mix-blend-soft-light [@media(prefers-reduced-transparency:reduce)]:hidden"
                aria-hidden="true"
              />
              <div className="journey-education-card__topline">
                <span>{copy.journeyEducation}</span>
                <span className="journey-education-card__icon">
                  <GraduationCap size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </div>
              {/* The institute is the headline; the degree reads as its subtitle. */}
              <h3
                className="relative z-[1] mt-[clamp(14px,1.6vw,22px)] max-w-[17ch] text-[clamp(27px,2.75vw,42px)] leading-[0.96] font-bold tracking-[-0.06em] text-balance text-[var(--pure-white)]"
                id="education-title"
              >
                {education.institutionName}
                <span className="text-[var(--lavender-field)]">, {education.campus}</span>
              </h3>
              <p className="relative z-[1] mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[clamp(14px,1.2vw,16px)] leading-tight font-semibold tracking-[-0.03em] text-[color-mix(in_srgb,var(--pure-white)_88%,transparent)]">
                <span className="rounded-lg bg-[var(--lavender-field)] px-2 py-1 text-[0.95em] leading-none font-bold tracking-[-0.02em] text-[var(--accent-deep)]">B.Tech</span>
                {education.qualification.replace(/^B\.Tech in /, "")}
              </p>
              <div className="relative z-[1] mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="journey-education-card__institution">{education.institution}</p>
                <span className="journey-education-card__dates">{education.dates}</span>
              </div>
            </AwardBadge>

            <ul className="journey-awards-grid" aria-label={copy.recognition}>
              {awards.map((award, index) => {
                const AwardIcon = index === 0 ? Award : Star;
                return (
                  <AwardBadge
                    as="li"
                    className="journey-award-card"
                    tone={index === 0 ? "gold" : "violet"}
                    key={award.title}
                    aria-labelledby={`journey-award-${index}`}
                  >
                    <span className="journey-award-card__icon">
                      <AwardIcon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div className="journey-award-card__copy">
                      <p className="journey-award-card__eyebrow">{copy.recognition}</p>
                      <h3 id={`journey-award-${index}`}>{award.title}</h3>
                      <p className="journey-award-card__organization">{award.organization}</p>
                    </div>
                    <span className="journey-award-card__index" aria-hidden="true">0{index + 1}</span>
                  </AwardBadge>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
