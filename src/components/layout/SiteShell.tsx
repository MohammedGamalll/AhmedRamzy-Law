"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { UiProvider } from "@/components/layout/UiProvider";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ServiceDetailsModal } from "@/components/legal/ServiceDetailsModal";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ExecutiveTeam } from "@/components/sections/ExecutiveTeam";
import { LegalServices } from "@/components/sections/LegalServices";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { Contact } from "@/components/sections/Contact";

export function SiteShell({ year }: { year: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const timeout = window.setTimeout(refresh, 400);

      if (!prefersReducedMotion()) {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

        timeline.from(
          "[data-animate='emblem']",
          { clipPath: "inset(18% 18% 18% 18%)", duration: 0.9, ease: "power2.inOut" },
          0,
        );
        timeline.from("[data-animate='nav-link']", { y: -14, opacity: 0, stagger: 0.05, duration: 0.55 }, 0.18);
        timeline.from("[data-animate='header-cta-inner']", { y: 12, opacity: 0, duration: 0.5 }, 0.32);
      }

      return () => {
        window.removeEventListener("load", refresh);
        window.clearTimeout(timeout);
      };
    },
    { scope: root },
  );

  return (
    <SmoothScroll>
      <UiProvider>
        <div ref={root} className="relative">
          <a href="#content" className="skip-link">
            تخطي إلى المحتوى
          </a>
          <div data-scroll-sentinel className="pointer-events-none absolute top-0 h-px w-px" aria-hidden="true" />
          <Header />
          <main id="content">
            <Hero />
            <About />
            <ExecutiveTeam />
            <LegalServices />
            <WhyChooseUs />
            <WorkProcess />
            <Contact />
          </main>
          <Footer year={year} />
          <FloatingWhatsApp />
          <MobileMenu />
          <ServiceDetailsModal />
        </div>
      </UiProvider>
    </SmoothScroll>
  );
}
