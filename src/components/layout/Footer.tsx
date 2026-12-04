"use client";

import { MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { mapHref, phoneHref, site } from "@/config/site";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollToSection } from "@/lib/scroll";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { useUi } from "@/components/layout/UiProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Footer({ year }: { year: number }) {
  const root = useRef<HTMLElement>(null);
  const { openDialog } = useUi();
  const whatsappHref = createWhatsAppUrl(site.messages.general);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
        defaults: { ease: "power3.out" },
      });

      timeline.from("[data-footer='rule']", {
        scaleX: 0,
        transformOrigin: "right center",
        duration: 0.75,
      });
      timeline.from(
        "[data-footer='logo']",
        { clipPath: "inset(12%)", duration: 0.8, ease: "power2.inOut" },
        0.05,
      );
      timeline.from(
        "[data-footer='col']",
        { y: 18, opacity: 0, stagger: 0.08, duration: 0.55 },
        0.08,
      );
      timeline.from(
        "[data-footer='link']",
        { x: 14, opacity: 0, stagger: 0.025, duration: 0.4 },
        0.18,
      );
      timeline.from(
        "[data-footer='icon']",
        { scale: 0.72, opacity: 0, stagger: 0.08, duration: 0.4 },
        0.28,
      );
      timeline.from(
        "[data-footer='cta']",
        { y: 12, opacity: 0, duration: 0.45 },
        0.36,
      );
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative bg-primary text-ivory">
      <div data-footer="rule" className="gold-rule" />
      <Container className="grid grid-cols-1 gap-8 py-9 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
        <div data-footer="col">
          <div data-footer="logo" className="w-28">
            <img
              src={site.logoOnDark}
              alt=""
              width={896}
              height={782}
              className="h-auto w-full object-contain"
            />
          </div>
          <p className="font-display mt-4 text-lg leading-7">
            {site.shortName}
          </p>
          <p className="mt-1 text-sm leading-6 text-accent">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-[15px] leading-6 text-ivory/85">
            {site.footerDescription}
          </p>
        </div>

        <div data-footer="col">
          <h2 className="text-[17px] text-accent">روابط سريعة</h2>
          <div className="gold-rule mt-2.5 max-w-16" />
          <ul className="mt-3 flex flex-col gap-1.5">
            {navigation.map((item) => (
              <li key={item.id} className="flex">
                <a
                  data-footer="link"
                  href={`#${item.id}`}
                  className="footer-link flex min-h-11 items-center text-[15px] leading-5 sm:min-h-0"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {item.footerLabel ?? item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-footer="col">
          <h2 className="text-[17px] text-accent">الخدمات القانونية</h2>
          <div className="gold-rule mt-2.5 max-w-16" />
          <ul className="mt-3 flex flex-col gap-1.5">
            {services.map((service) => (
              <li key={service.id} className="flex">
                <button
                  type="button"
                  data-footer="link"
                  className="footer-link flex min-h-11 items-center text-start text-[15px] leading-5 sm:min-h-0"
                  onClick={(event) => {
                    scrollToSection("services");
                    openDialog(service.id, event.currentTarget);
                  }}
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div data-footer="col">
          <h2 className="text-[17px] text-accent">التواصل</h2>
          <div className="gold-rule mt-2.5 max-w-16" />
          <ul className="mt-3 space-y-3">
            <li>
              <a
                href={phoneHref()}
                className="group flex items-center gap-3 text-[15px] leading-6"
              >
                <Phone
                  data-footer="icon"
                  className="h-5 w-5 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span
                  dir="ltr"
                  className="text-ivory/90 transition-colors duration-300 group-hover:text-accent"
                >
                  {site.contact.phoneDisplay}
                </span>
              </a>
            </li>
            <li>
              <a
                href={mapHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-[15px] leading-6"
              >
                <MapPin
                  data-footer="icon"
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-ivory/90 transition-colors duration-300 group-hover:text-accent">
                  {site.contact.address}
                </span>
              </a>
            </li>
          </ul>
          <div data-footer="cta" className="footer-cta mt-4">
            <Button href={whatsappHref} showArrow={false}>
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
      </Container>

      <div className="border-t border-accent/25">
        <Container className="flex flex-col gap-1 py-3.5 text-[13px] leading-5 text-ivory/70">
          <p>
            © {year} {site.name}. جميع الحقوق محفوظة.
          </p>
          <p>محتوى الموقع للتعريف بالخدمات ولا يُعد استشارة قانونية شخصية.</p>
        </Container>
      </div>
    </footer>
  );
}
