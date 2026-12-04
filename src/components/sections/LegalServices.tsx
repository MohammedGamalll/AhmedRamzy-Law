"use client";

import { ArrowLeft } from "lucide-react";
import { useRef } from "react";
import { services } from "@/data/services";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { Diamond } from "@/components/ui/Diamond";
import { useUi } from "@/components/layout/UiProvider";

export function LegalServices() {
  const root = useRef<HTMLElement>(null);
  const { openDialog } = useUi();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mobile = window.matchMedia("(max-width: 1023px)").matches;

      gsap.from("[data-services-heading]", {
        yPercent: 110,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });

      gsap.utils.toArray<HTMLElement>("[data-service]").forEach((article, index) => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: article, start: "top 86%", once: true },
        });

        timeline.from(article.querySelector("[data-service-media]"), {
          clipPath: index % 2 === 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
          duration: 1,
          ease: "power2.inOut",
        });
        timeline.from(
          article.querySelector("[data-service-copy]"),
          { y: mobile ? 16 : 28, duration: 0.7, ease: "power3.out" },
          0.18,
        );

        const parallax = article.querySelector("[data-service-parallax]");
        if (parallax && !mobile) {
          gsap.fromTo(
            parallax,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: article,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <section id="services" ref={root} className="bg-background py-16 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-3 text-sm text-accent-ink">
              <Diamond />
              الخدمات القانونية
            </p>
            <h2 className="font-display mt-4 max-w-3xl text-[clamp(2.15rem,1.2rem+1.7vw,3.15rem)] leading-[1.28] text-primary">
              <span className="line-mask">
                <span data-services-heading className="block">
                  خدمات قانونية تراعي طبيعة كل طلب
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-8 text-muted">تُحدَّث قائمة الخدمات وفق ما يعتمده المكتب.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              data-service
              className="service-card relative min-h-[26rem] overflow-hidden bg-primary text-ivory sm:min-h-[28rem]"
            >
              <div data-service-media className="absolute inset-0">
                <div data-service-parallax className="absolute -inset-y-[8%] inset-x-0">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="service-zoom h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="service-shade absolute inset-0" />
              <button
                type="button"
                className="service-hit absolute inset-0 z-20 cursor-pointer"
                aria-label={`تفاصيل خدمة ${service.title}`}
                onClick={(event) => openDialog(service.id, event.currentTarget)}
              />
              <div data-service-copy className="pointer-events-none relative z-10 flex h-full min-h-[26rem] flex-col justify-end p-6 sm:min-h-[28rem] sm:p-8">
                <p className="font-display text-sm text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="service-title font-display mt-3 max-w-lg text-[clamp(1.7rem,1.25rem+0.7vw,2.15rem)] leading-snug">
                  {service.title}
                </h3>
                <p className="service-summary mt-3 max-w-lg text-lg leading-8 text-ivory">{service.summary}</p>
                <span className="service-line mt-5" />
                <span className="service-more mt-5 inline-flex items-center gap-3 text-lg font-medium text-accent">
                  تفاصيل الخدمة
                  <span className="service-orb">
                    <ArrowLeft className="arrow h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
