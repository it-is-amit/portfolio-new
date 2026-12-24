"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight, Download, Star } from "lucide-react";
import { AwardBadge } from "@/components/ui/award-badge";
import { GlassButton } from "@/components/ui/glass-button";
import { Magnetic } from "@/components/ui/magnetic";
import { heroGlassBackdrop, heroGlassBackdropDark } from "@/lib/glass-backdrop";
import { useTheme } from "@/lib/theme";
import { copy, profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/components/ui/shader-canvas-utils/motion";
import { gsap, registerGsapPlugins } from "@/lib/gsap-client";

type HeroSectionProps = {
  introReady: boolean;
};

export function HeroSection({ introReady }: HeroSectionProps) {
  const glassBackdrop = useTheme() === "dark" ? heroGlassBackdropDark : heroGlassBackdrop;
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!introReady || !section || !title || reducedMotion) return;
    const heroStage = section.closest<HTMLElement>("[data-hero-stage]") ?? section;

    registerGsapPlugins();
    let shaderCanvas: HTMLCanvasElement | null = null;
    const context = gsap.context(() => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const enterElements = section.querySelectorAll<HTMLElement>("[data-hero-enter]");
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro.fromTo(
        title,
        { y: mobile ? 18 : 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: mobile ? 0.68 : 0.82,
          clearProps: "transform,opacity,visibility",
        },
      );
      intro.fromTo(
        enterElements,
        { y: 12, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: mobile ? 0.48 : 0.56,
          stagger: mobile ? 0.055 : 0.07,
          clearProps: "transform,opacity,visibility",
        },
        "-=0.4",
      );

      // Exit: while the stage is sticky, the card shrinks, drifts up slightly, blurs and fades,
      // scrubbed by scroll (with light smoothing) so it finishes as the next section reaches the
      // top (no blur on phones). The fade completes a little before the end, so the incoming section's soft edge only
      // ever overlaps a faint, softened card. The WebGL background is frozen while the card is
      // blurred: a live shader under a CSS blur is the most expensive thing on the page.
      const heroCard = heroStage.querySelector<HTMLElement>("[data-hero-card]");
      const runway = heroStage.closest<HTMLElement>("[data-hero-runway]") ?? heroStage;
      if (heroCard) {
        const shader = heroCard.querySelector<HTMLCanvasElement>("canvas");
        gsap.set(heroCard, { transformOrigin: "50% 50%", willChange: mobile ? "transform, opacity" : "transform, filter, opacity" });
        const exit = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: () => `+=${heroStage.offsetHeight}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!shader) return;
              const paused = self.progress > 0.04;
              if ((shader.dataset.paused === "true") !== paused) shader.dataset.paused = String(paused);
            },
          },
        })
          .fromTo(heroCard, { scale: 1, yPercent: 0 }, { scale: mobile ? 0.86 : 0.8, yPercent: mobile ? -4 : -7, duration: 1, ease: "power1.out" }, 0)
          .fromTo(heroCard, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.62, ease: "power1.in" }, 0.08);
        // A blur over a full-screen layer is the costliest effect to scrub: a light one on larger
        // screens only; phones get the shrink and fade alone.
        if (!mobile) exit.fromTo(heroCard, { filter: "blur(0px)" }, { filter: "blur(6px)", duration: 0.8, ease: "power1.in" }, 0);
        shaderCanvas = shader;
      }

    }, section);

    return () => {
      context.revert();
      if (shaderCanvas) delete shaderCanvas.dataset.paused;
    };
  }, [introReady, reducedMotion]);

  return (
    <section
      className="relative z-10 h-full min-h-0 px-5 sm:px-8 lg:px-12"
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-title"
    >
      <div className="grid h-full min-h-0 place-items-center pt-[76px] pb-[76px] sm:pt-[88px] sm:pb-[88px]">
        <div className="w-full max-w-[1020px] text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 max-sm:gap-1.5" data-hero-enter>
            {/* Same metallic plate as the Journey award cards (gold tone), with tilt scaled for a chip. */}
            <AwardBadge
              as="div"
              tone="gold"
              tilt={0.55}
              className="hero-experience-chip inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold tracking-[0.02em] text-[var(--midnight-ink)] max-sm:min-h-7 max-sm:py-1 max-sm:tracking-normal min-[380px]:max-sm:gap-1.5 min-[380px]:max-sm:px-2.5 min-[380px]:max-sm:text-[10.5px] max-[380px]:gap-1 max-[380px]:px-2 max-[380px]:text-[10px]"
            >
              <Star className="size-3.5 max-sm:size-3 shrink-0 text-[#74490d]" fill="currentColor" strokeWidth={1.8} aria-hidden="true" />
              <span>{profile.experienceYears} years of experience</span>
            </AwardBadge>
            {/* Availability, as stated in the Contact section; jumps there. */}
            <a
              className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-white/80 bg-white/55 px-4 py-2 text-[12px] font-semibold tracking-[0.02em] max-sm:min-h-7 max-sm:py-1 max-sm:tracking-normal min-[380px]:max-sm:gap-1.5 min-[380px]:max-sm:px-2.5 min-[380px]:max-sm:text-[10.5px] max-[380px]:gap-1 max-[380px]:px-2 max-[380px]:text-[10px] text-[var(--midnight-ink)] shadow-[0_8px_22px_rgba(95,37,158,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[background-color,border-color,transform] duration-200 hover:-translate-y-px hover:border-white hover:bg-white/80 dark:border-white/15 dark:bg-white/[0.07] dark:text-[#f4f2fa] dark:shadow-[0_8px_22px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-white/30 dark:hover:bg-white/[0.12] dark:focus-visible:outline-[var(--lavender-mist)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--voltage-violet)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              href="#contact"
            >
              <span className="relative flex size-2 max-sm:size-1.5 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-[#10b981] opacity-60 motion-safe:animate-ping" />
                <span className="relative size-2 max-sm:size-1.5 rounded-full bg-[#10b981]" />
              </span>
              {profile.hero.availability}
            </a>
          </div>
          <h1
            className="mx-auto mt-4 max-w-[1100px] text-center text-[clamp(2.5rem,6vw,6.25rem)] md:max-lg:text-[clamp(3.5rem,9.5vw,5.75rem)] font-semibold leading-[0.9] tracking-[-0.085em] text-[var(--midnight-ink)] dark:text-[#f4f2fa] normal-case sm:mt-6"
            id="hero-title"
            ref={titleRef}
            aria-label={profile.hero.headline.join(" ")}
          >
            {/* nowrap: never split "Design-minded" at its hyphen; from sm up the role stays on one line too,
                so the heading reads "Design-minded / Frontend Developer". */}
            <span className="whitespace-nowrap">{profile.hero.headline[0]}</span>{" "}
            <span className="text-[var(--ultra-violet)] dark:text-[var(--lavender-mist)] sm:whitespace-nowrap">{profile.hero.headline[1]}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[720px] max-lg:text-balance text-sm font-medium leading-relaxed text-[var(--graphite)] dark:text-[#c9c3da] sm:mt-5 sm:text-lg" data-hero-enter>
            {profile.hero.tagline}
          </p>
          <div className="mx-auto mt-4 flex w-full max-w-[360px] flex-col justify-center gap-2 sm:mt-6 sm:w-auto sm:max-w-none sm:flex-row" data-hero-enter>
            <Magnetic className="w-full sm:w-auto">
              <GlassButton
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.downloadResume} (PDF, opens in a new tab)`}
                variant="primary"
                className="w-full min-h-10 sm:min-h-11 sm:w-auto"
                liveFps={10}
                backdrop={glassBackdrop}
              >
                {copy.downloadResume}<Download size={15} aria-hidden="true" />
              </GlassButton>
            </Magnetic>
            <GlassButton
              href="#journey"
              variant="secondary"
              className="w-full min-h-10 sm:min-h-11 sm:w-auto"
              liveFps={10}
                backdrop={glassBackdrop}
            >
              View journey<ArrowDownRight size={16} aria-hidden="true" />
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  );
}
