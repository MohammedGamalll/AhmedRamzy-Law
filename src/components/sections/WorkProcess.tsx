"use client";

import { ClipboardCheck, Files, MessagesSquare, Route, Send } from "lucide-react";
import { useRef } from "react";
import { workProcess } from "@/data/workProcess";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { Diamond } from "@/components/ui/Diamond";
import type { ProcessStep } from "@/types";

const icons = {
  send: Send,
  files: Files,
  messages: MessagesSquare,
  route: Route,
  clipboard: ClipboardCheck,
} satisfies Record<ProcessStep["icon"], typeof Send>;

export function WorkProcess() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mobileList = () => root.current?.querySelector<HTMLElement>("[data-process='mobile']");

      const placeMobileLine = () => {
        const list = mobileList();
        const rail = list?.querySelector<HTMLElement>("[data-process-rail]");
        const markers = list ? gsap.utils.toArray<HTMLElement>("[data-process-marker]", list) : [];
        if (!list || !rail || markers.length < 2) return false;

        const bounds = list.getBoundingClientRect();
        if (bounds.height === 0) return false;

        const first = markers[0].getBoundingClientRect();
        const last = markers[markers.length - 1].getBoundingClientRect();
        const start = first.top + first.height / 2 - bounds.top;
        const end = last.top + last.height / 2 - bounds.top;
        const center = first.left + first.width / 2 - bounds.left;

        gsap.set(rail, {
          top: start,
          height: Math.max(0, end - start),
          left: center,
          xPercent: -50,
          width: 2,
        });
        return true;
      };

      if (prefersReducedMotion()) {
        const apply = () => {
          if (!placeMobileLine()) return;
          const line = mobileList()?.querySelector("[data-process-line='mobile']");
          if (line) gsap.set(line, { scaleY: 1 });
        };
        apply();
        window.addEventListener("resize", apply);
        return () => window.removeEventListener("resize", apply);
      }

      const media = gsap.matchMedia();

      media.add("(min-width: 1024px)", () => {
        const steps = gsap.utils.toArray<HTMLElement>("[data-process='desktop'] [data-process-step]");
        const line = root.current?.querySelector("[data-process-line='desktop']");
        const trigger = root.current?.querySelector("[data-process='desktop']");
        if (!line || !trigger || steps.length === 0) return;

        let current = -1;
        const mark = (progress: number) => {
          const index = progress <= 0.02 ? -1 : Math.min(steps.length - 1, Math.floor(progress * steps.length));
          if (index === current) return;
          current = index;
          steps.forEach((step, stepIndex) => step.classList.toggle("is-active", stepIndex === index));
        };

        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "right center",
            scrollTrigger: {
              trigger,
              start: "top 72%",
              end: "bottom 58%",
              scrub: 0.55,
              onUpdate: (self) => mark(self.progress),
            },
          },
        );

        gsap.from(steps, {
          y: 26,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger, start: "top 78%", once: true },
        });
      });

      media.add("(max-width: 1023px)", () => {
        const list = mobileList();
        const rail = list?.querySelector<HTMLElement>("[data-process-rail]");
        const line = list?.querySelector("[data-process-line='mobile']");
        const steps = list ? gsap.utils.toArray<HTMLElement>("[data-process-step]", list) : [];
        if (!list || !rail || !line || steps.length === 0) return;

        let alive = true;
        const onRefreshInit = () => placeMobileLine();
        ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
        placeMobileLine();

        let current = -1;
        const mark = (progress: number) => {
          const index = Math.min(steps.length - 1, Math.max(0, Math.floor(progress * (steps.length - 1) + 1e-4)));
          if (index === current) return;
          current = index;
          steps.forEach((step, stepIndex) => {
            const active = stepIndex === index;
            step.classList.toggle("is-active", active);
            const marker = step.querySelector("[data-process-marker]");
            if (!marker) return;
            gsap.to(marker, {
              backgroundColor: active ? "#C6A15B" : "#141414",
              color: active ? "#141414" : "#C6A15B",
              borderColor: "#C6A15B",
              duration: 0.4,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
        };

        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "center top",
            scrollTrigger: {
              trigger: rail,
              start: "top 68%",
              end: "bottom 46%",
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => mark(self.progress),
            },
          },
        );

        steps.forEach((step) => {
          const marker = step.querySelector("[data-process-marker]");
          const bits = step.querySelectorAll("[data-process-reveal]");
          if (marker) {
            gsap.from(marker, {
              autoAlpha: 0,
              duration: 0.5,
              ease: "power2.out",
              scrollTrigger: { trigger: step, start: "top 88%", once: true },
            });
          }
          if (bits.length) {
            gsap.from(bits, {
              x: 18,
              autoAlpha: 0,
              stagger: 0.1,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: { trigger: step, start: "top 86%", once: true },
            });
          }
        });

        document.fonts?.ready.then(() => {
          if (alive) ScrollTrigger.refresh();
        });

        return () => {
          alive = false;
          ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="relative overflow-hidden bg-primary pt-16 pb-24 text-ivory lg:py-28">
      <div data-section-rule className="gold-rule absolute inset-x-0 top-0" />
      <Container>
        <p className="flex items-center gap-3 text-sm text-accent">
          <Diamond />
          آلية العمل
        </p>
        <h2 className="font-display mt-4 max-w-4xl text-balance text-[clamp(2rem,1.2rem+1.6vw,3rem)] leading-[1.3]">
          خطوات واضحة لتقديم خدماتك القانونية
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-9 text-ivory/80">
          نعمل وفق آلية منظمة تبدأ باستقبال طلبك، مرورًا بدراسة تفاصيله، وصولًا إلى اتخاذ الإجراءات
          المناسبة ومتابعة المستجدات.
        </p>

        <div data-process="desktop" className="relative mt-20 hidden lg:block">
          <div className="absolute top-14 right-14 left-14 h-1 bg-accent/55">
            <div data-process-line="desktop" className="absolute inset-0 origin-right bg-accent" />
          </div>
          <ol className="grid grid-cols-5 gap-6">
            {workProcess.map((step) => (
              <Step key={step.id} step={step} />
            ))}
          </ol>
        </div>

        <ol data-process="mobile" className="relative mt-10 flex flex-col gap-9 pl-16 lg:hidden">
          <div data-process-rail className="pointer-events-none absolute z-0 w-0.5" aria-hidden="true">
            <div className="absolute inset-0 bg-accent/35" />
            <div data-process-line="mobile" className="absolute inset-0 origin-top bg-accent" />
          </div>
          {workProcess.map((step) => (
            <MobileStep key={step.id} step={step} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Step({ step }: { step: ProcessStep }) {
  const Icon = icons[step.icon];

  return (
    <li data-process-step className="process-step relative text-center">
      <div className="process-index relative z-10 mx-auto flex h-28 w-28 items-center justify-center border border-accent bg-primary font-display text-4xl text-accent">
        {step.number}
      </div>
      <Icon className="process-icon mx-auto mt-7 h-12 w-12 text-accent" aria-hidden="true" />
      <h3 className="process-title font-display mt-4 text-[1.45rem] leading-snug">{step.title}</h3>
      <p className="mt-3 px-1 text-base leading-8 text-ivory/78">{step.description}</p>
    </li>
  );
}

function MobileStep({ step }: { step: ProcessStep }) {
  const Icon = icons[step.icon];

  return (
    <li data-process-step className="process-step relative grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-4">
      <div className="flex justify-center">
        <div
          data-process-marker
          className="process-index relative z-10 flex h-12 w-12 items-center justify-center border border-accent bg-primary font-display text-[19px] leading-none text-accent"
        >
          {step.number}
        </div>
      </div>
      <div className="min-w-0 pt-2 text-start">
        <div className="flex items-center gap-2.5">
          <span data-process-reveal className="inline-flex shrink-0">
            <Icon className="process-icon h-6 w-6 text-accent" aria-hidden="true" />
          </span>
          <h3 data-process-reveal className="process-title font-display text-[19px] leading-snug">
            {step.title}
          </h3>
        </div>
        <p data-process-reveal className="mt-1.5 text-[15px] leading-[1.8] text-ivory/78">
          {step.description}
        </p>
      </div>
    </li>
  );
}
