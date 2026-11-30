"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceStory } from "@/components/ExperienceStory";
import { JourneySection } from "@/components/JourneySection";
// Selected Work is switched off for now (the code stays in components/ui/3d-parallax-unfurling-gallery.tsx).
// To bring it back: restore this import, the <UnfurlingGallery /> line below and the "gallery" entry in
// `navigation` (data/profile.ts) plus its icon in SectionDock, and renumber Contact to 05.
// import UnfurlingGallery from "@/components/ui/3d-parallax-unfurling-gallery";
import { Preloader } from "@/components/Preloader";
import { ProfileNotch } from "@/components/ProfileNotch";
import { SectionDock } from "@/components/SectionDock";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StackSection } from "@/components/StackSection";
import { copy } from "@/data/profile";

export function HomeExperience() {
  const [introReady, setIntroReady] = useState(false);
  const handleIntroReveal = useCallback(() => setIntroReady(true), []);

  return (
    <SmoothScrollProvider>
      <MotionConfig reducedMotion="user">
        <div className="portfolio-shell">
          <a className="skip-link" href="#main-content">{copy.skipToContent}</a>
          <ProfileNotch />
          <Preloader onReveal={handleIntroReveal} />
          <main id="main-content" className="portfolio-main">
            <ExperienceStory introReady={introReady} />
            <ServicesSection />
            <StackSection />
            <JourneySection />
            {/* <UnfurlingGallery /> */}
            <ContactSection />
            <SiteFooter />
          </main>
          <SectionDock />
        </div>
      </MotionConfig>
    </SmoothScrollProvider>
  );
}
