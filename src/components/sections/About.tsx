"use client";

import { Eye, Lock, Scale, Shield } from "lucide-react";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";

const values = [
  { title: "المهنية والالتزام", icon: Scale },
  { title: "السرية والخصوصية", icon: Lock },
  { title: "الثقة والشفافية", icon: Eye },
  { title: "حماية مصالح العميل", icon: Shield },
];

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 74%", once: true },
        defaults: { ease: "power3.out" },
      });

      timeline.from("[data-about='image']", {
        clipPath: "inset(0 0 0 100%)",
        duration: 1.15,
        ease: "power2.inOut",
      });
      timeline.from("[data-about='frame']", { clipPath: "inset(8% 8% 8% 8%)", duration: 0.9, ease: "power2.inOut" }, 0.35);
      timeline.from("[data-about='index']", { y: 16, opacity: 0, duration: 0.5 }, 0.2);
      timeline.from("[data-about='line']", { yPercent: 110, stagger: 0.12, duration: 0.75 }, 0.28);
      timeline.from("[data-about='paragraph']", { y: 18, opacity: 0, duration: 0.6 }, 0.5);
      timeline.from("[data-about='point']", { y: 16, opacity: 0, stagger: 0.08, duration: 0.45 }, 0.62);
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="bg-background py-16 lg:py-28">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <p data-about="index" className="font-display text-sm text-accent-ink">
            01 — عن المكتب
          </p>
          <h2 className="font-display mt-4 text-[clamp(2.15rem,1.2rem+1.8vw,3.25rem)] leading-[1.28] text-primary">
            <span className="line-mask">
              <span data-about="line" className="block">
                المهنية والثقة
              </span>
            </span>
            <span className="line-mask">
              <span data-about="line" className="block">
                أساس عملنا
              </span>
            </span>
          </h2>
          <div className="gold-rule mt-6 w-24" />
          <p data-about="paragraph" className="mt-6 max-w-xl text-lg leading-9 text-text">
            يقدم مكتب اللواء أحمد رمزي للمحاماة والاستشارات القانونية حلولًا قانونية متكاملة للأفراد والشركات،
            ترتكز على المهنية والسرية والالتزام بحماية حقوق العملاء ومصالحهم.
          </p>
          <ul className="mt-8 grid border border-primary/15 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <li
                  key={value.title}
                  data-about="point"
                  className="flex items-center gap-4 border-b border-primary/15 p-5 last:border-b-0 sm:border-b-0 sm:odd:border-e sm:[&:nth-child(-n+2)]:border-b"
                >
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-accent text-accent">
                    <Icon className="h-11 w-11" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl text-primary">{value.title}</h3>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative">
          <span data-about="frame" className="pointer-events-none absolute -top-4 -bottom-4 -left-4 right-8 border border-accent" />
          <div data-about="image" className="relative overflow-hidden bg-secondary">
            <img
              src="/images/about/consultation.webp"
              alt="مراجعة أوراق قانونية على مكتب خشبي"
              width={1152}
              height={864}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover lg:aspect-[5/4]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
