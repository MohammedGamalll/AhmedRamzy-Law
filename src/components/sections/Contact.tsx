"use client";

import { MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { mapHref, phoneHref, site } from "@/config/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Diamond } from "@/components/ui/Diamond";

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const portrait = site.chairman.image;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const intro = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        defaults: { ease: "power3.out" },
      });

      intro.from("[data-contact='copy']", { x: 64, duration: 0.9 }, 0);
      intro.from("[data-contact='profile']", { x: -64, duration: 0.9 }, 0.08);
      intro.from(
        "[data-contact='line']",
        { yPercent: 115, stagger: 0.12, duration: 0.85 },
        0.16,
      );
      intro.from(
        "[data-contact='rule']",
        { scaleX: 0, transformOrigin: "right center", duration: 0.75 },
        0.38,
      );
      intro.from(
        "[data-contact='body']",
        { y: 20, opacity: 0, duration: 0.55 },
        0.46,
      );
      intro.from(
        "[data-contact='action']",
        { y: 18, opacity: 0, duration: 0.5 },
        0.58,
      );
      intro.from(
        "[data-contact='portrait']",
        {
          clipPath: "circle(0% at 50% 40%)",
          duration: 1.2,
          ease: "power2.inOut",
        },
        0.12,
      );
      intro.from(
        "[data-contact='ring']",
        { scale: 0.7, opacity: 0, duration: 0.9, ease: "power2.out" },
        0.22,
      );
      intro.from(
        "[data-contact='halo']",
        { scale: 0.82, opacity: 0, duration: 1, ease: "power2.out" },
        0.3,
      );
      intro.from(
        "[data-contact='name']",
        { yPercent: 110, duration: 0.7 },
        0.48,
      );
      intro.from(
        "[data-contact='role']",
        { y: 14, opacity: 0, duration: 0.45 },
        0.6,
      );
      intro.from(
        "[data-contact='icon']",
        {
          scale: 0.35,
          opacity: 0,
          stagger: 0.1,
          duration: 0.45,
          ease: "back.out(1.7)",
        },
        0.66,
      );
      intro.from(
        "[data-contact='divider']",
        {
          scaleX: 0,
          transformOrigin: "right center",
          stagger: 0.12,
          duration: 0.6,
        },
        0.7,
      );
      intro.from(
        "[data-contact='detail']",
        { y: 16, opacity: 0, stagger: 0.12, duration: 0.5 },
        0.78,
      );

      gsap.fromTo(
        "[data-contact='parallax']",
        { yPercent: 4 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      id="contact"
      ref={root}
      className="overflow-hidden bg-background py-14 text-text lg:py-20"
    >
      <Container className="grid items-center justify-items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-contact="copy">
          <p className="flex items-center gap-3 text-sm text-accent-ink">
            <Diamond className="h-2.5 w-2.5" />
            تواصل معنا
          </p>
          <h2 className="font-display mt-4 max-w-xl text-[clamp(2.2rem,1.15rem+2.1vw,3.6rem)] leading-[1.28] text-primary">
            <span className="line-mask">
              <span data-contact="line" className="block">
                خطوتك الأولى
              </span>
            </span>
            <span className="line-mask">
              <span data-contact="line" className="block">
                نحو الحل القانوني
              </span>
            </span>
          </h2>
          <div data-contact="rule" className="gold-rule mt-6 w-28" />
          <p data-contact="body" className="mt-6 max-w-xl text-lg leading-9">
            تواصل معنا لمناقشة احتياجاتك القانونية والتعرف على الإجراءات
            المناسبة لحماية حقوقك ومصالحك.
          </p>
          <div
            data-contact="action"
            className="contact-cta mt-8 text-center md:text-right"
          >
            <Button
              href={createWhatsAppUrl(site.messages.general)}
              magnetic
              showArrow={false}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              راسلنا عبر واتساب
            </Button>
          </div>
        </div>

        <div
          data-contact="profile"
          className="flex w-full max-w-md flex-col items-center justify-center lg:ms-auto"
        >
          {portrait ? (
            <div
              data-contact="parallax"
              className="relative mb-8 h-[200px] w-[200px] lg:h-[220px] lg:w-[220px]"
            >
              <span
                data-contact="halo"
                className="contact-halo pointer-events-none absolute -inset-4 rounded-full border border-dashed border-accent/80"
              />
              <span
                data-contact="ring"
                className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-accent"
              />
              <div className="h-full w-full overflow-hidden rounded-full bg-secondary">
                <img
                  data-contact="portrait"
                  src={portrait}
                  alt=""
                  width={640}
                  height={640}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          ) : null}

          <h3 className="font-display text-center text-[clamp(1.8rem,1.15rem+1vw,2.45rem)] leading-snug text-primary">
            <span className="line-mask">
              <span data-contact="name" className="block">
                {site.chairman.name}
              </span>
            </span>
          </h3>
          <p
            data-contact="role"
            className="mt-2 text-center text-lg text-accent-ink"
          >
            {site.chairman.title}
          </p>

          <div className="mt-8 w-full">
            <div
              data-contact="divider"
              className="h-px origin-right bg-accent/40"
            />
            <a
              data-contact="detail"
              href={phoneHref()}
              className="group flex items-center gap-4 py-4"
            >
              <span
                data-contact="icon"
                className="flex h-22 w-22  shrink-0 items-center justify-center rounded-full border border-accent/80 text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <Phone
                  className="h-14 w-14"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <span>
                <span className="block text-sm text-muted">الهاتف</span>
                <span
                  dir="ltr"
                  className="mt-1 inline-block text-xl tracking-wide text-primary group-hover:text-accent-ink"
                >
                  {site.contact.phoneDisplay}
                </span>
              </span>
            </a>
            <div
              data-contact="divider"
              className="h-px origin-right bg-accent/40"
            />
            <a
              data-contact="detail"
              href={mapHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 py-4"
            >
              <span
                data-contact="icon"
                className="mt-0.5 flex h-22 w-22 shrink-0 items-center justify-center rounded-full border border-accent/80 text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <MapPin
                  className="h-14 w-14"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <span>
                <span className="block text-sm text-muted">العنوان</span>
                <span className="mt-1 block text-lg leading-8 text-primary group-hover:text-accent-ink">
                  {site.contact.address}
                </span>
              </span>
            </a>
            <div
              data-contact="divider"
              className="h-px origin-right bg-accent/40"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
