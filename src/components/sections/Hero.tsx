"use client";

import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { site } from "@/config/site";
import { scrollToSection } from "@/lib/scroll";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { Diamond } from "@/components/ui/Diamond";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro.fromTo(
        "[data-hero='media']",
        { clipPath: "inset(8% 5% 10% 5%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: "power2.inOut" },
        0,
      );
      intro.fromTo("[data-hero='bg']", { scale: 1.16 }, { scale: 1.06, duration: 1.8, ease: "power2.out" }, 0);
      intro.fromTo("[data-hero='veil']", { opacity: 0.35 }, { opacity: 1, duration: 1.15 }, 0.05);
      intro.from("[data-hero='line']", { yPercent: 112, stagger: 0.14, duration: 0.9 }, 0.28);
      intro.from("[data-hero='gold']", { scaleX: 0, transformOrigin: "right center", duration: 0.75 }, 0.62);
      intro.from("[data-hero='copy']", { y: 22, opacity: 0, duration: 0.65 }, 0.74);
      intro.from("[data-hero='cta']", { y: 18, opacity: 0, stagger: 0.1, duration: 0.5 }, 0.9);
      intro.from("[data-hero='scroll']", { y: -10, opacity: 0, duration: 0.55 }, 1.08);

      gsap.to("[data-hero='cue']", {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 0.95,
        ease: "power1.inOut",
      });

      const media = gsap.matchMedia();
      media.add("(min-width: 1024px)", () => {
        gsap.to("[data-hero='bg']", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
        gsap.to("[data-hero='content']", {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });

      media.add("(max-width: 1023px)", () => {
        gsap.to("[data-hero='bg']", {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="hero" ref={root} className="relative min-h-[100svh] overflow-hidden bg-primary text-ivory lg:min-h-[80svh]">
      <div data-hero="media" className="absolute inset-0 overflow-hidden">
        <div data-hero="bg" className="absolute inset-0 origin-center">
          <img
            src="/images/hero/cinematic.webp"
            alt="ميزان عدالة نحاسي ومجلدات قانونية على مكتب من خشب الجوز"
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[28%_22%] lg:object-[left_center]"
          />
        </div>
      </div>
      <div data-hero="veil" className="hero-veil absolute inset-0" />

      <Container className="relative z-10 flex min-h-[100svh] items-end pb-28 pt-40 lg:min-h-[80svh] lg:items-center lg:pb-16 lg:pt-[calc(var(--header)+1.25rem)]">
        <div data-hero="content" className="hero-copy w-full max-w-xl lg:me-auto lg:max-w-[48rem]">
          <p className="mb-6 flex items-center gap-3 text-sm text-ivory sm:text-base">
            <Diamond className="h-2.5 w-2.5 shrink-0 text-accent" />
            <span>{site.name}</span>
          </p>
          <h1 className="font-display text-[clamp(1.7rem,0.15rem+3.15vw,3.7rem)] leading-[1.22]">
            <span className="line-mask">
              <span data-hero="line" className="block text-ivory">
                خبرة قانونية تحمي حقوقك
              </span>
            </span>
            <span className="line-mask">
              <span data-hero="line" className="block text-accent">
                وتصون مصالحك
              </span>
            </span>
          </h1>
          <div data-hero="gold" className="mt-7 h-0.5 w-36 origin-right bg-accent" />
          <p data-hero="copy" className="mt-7 max-w-xl text-2xl leading-10 text-ivory">
            حلول قانونية متكاملة للأفراد والشركات، برؤية واضحة ونهج مهني يضع مصالحك في المقام الأول.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div data-hero="cta" className="hero-cta w-full sm:w-auto">
              <Button href={createWhatsAppUrl(site.messages.request)} magnetic className="w-full sm:w-auto">
                تقديم طلب خدمة
              </Button>
            </div>
            <div data-hero="cta" className="hero-cta w-full sm:w-auto">
              <Button
                variant="light"
                className="w-full sm:w-auto"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("services");
                }}
              >
                استعراض الخدمات القانونية
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <button
        type="button"
        data-hero="scroll"
        className="absolute bottom-6 left-1/2 z-10 flex min-h-11 min-w-11 -translate-x-1/2 flex-col items-center justify-center gap-1 px-3 text-xs text-ivory/75"
        onClick={() => scrollToSection("about")}
      >
        <span>تمرير</span>
        <ChevronDown data-hero="cue" className="h-5 w-5 text-accent" aria-hidden="true" />
      </button>
    </section>
  );
}
