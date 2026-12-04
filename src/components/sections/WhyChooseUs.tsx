"use client";

import { Bell, BookOpen, Layers, Lock, MessageSquare, UserRound } from "lucide-react";
import { useRef } from "react";
import { advantages } from "@/data/advantages";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { Diamond } from "@/components/ui/Diamond";
import type { Advantage } from "@/types";

const icons = {
  book: BookOpen,
  lock: Lock,
  message: MessageSquare,
  layers: Layers,
  user: UserRound,
  bell: Bell,
} satisfies Record<Advantage["icon"], typeof BookOpen>;

export function WhyChooseUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
        defaults: { ease: "power3.out" },
      });

      timeline.from("[data-why='line']", { yPercent: 110, duration: 0.8 });
      timeline.from("[data-why='intro']", { y: 16, opacity: 0, duration: 0.55 }, 0.12);
      timeline.from("[data-why='card']", { y: 28, opacity: 0, stagger: 0.08, duration: 0.65 }, 0.2);
      timeline.from("[data-why='icon']", { y: 10, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.32);
    },
    { scope: root },
  );

  return (
    <section id="why" ref={root} className="bg-surface py-16 lg:py-28">
      <Container>
        <p className="flex items-center gap-3 text-sm text-accent-ink">
          <Diamond />
          لماذا نحن
        </p>
        <h2 className="font-display mt-4 max-w-4xl text-[clamp(2.15rem,1.2rem+1.7vw,3.15rem)] leading-[1.28] text-primary">
          <span className="line-mask">
            <span data-why="line" className="block">
              لماذا تختار مكتب اللواء أحمد رمزي؟
            </span>
          </span>
        </h2>
        <p data-why="intro" className="mt-4 max-w-2xl text-lg leading-9 text-text">
          شريك قانوني يعمل على حماية حقوقك ومصالحك
        </p>
        <ul className="mt-10 grid grid-cols-1 gap-px border border-primary/35 bg-primary/30 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {advantages.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.id} data-why="card" className="why-cell p-7 lg:p-8">
                <span data-why="icon" className="why-icon">
                  <Icon className="h-9 w-9 lg:h-11 lg:w-11" aria-hidden="true" />
                </span>
                <span className="why-line mt-6 block" />
                <h3 className="why-title font-display mt-5 text-[1.375rem] leading-snug">{item.title}</h3>
                <p className="why-copy mt-3 text-lg leading-8">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
