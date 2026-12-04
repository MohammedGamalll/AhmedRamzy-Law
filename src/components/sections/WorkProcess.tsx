"use client";

import { ClipboardCheck, Files, MessagesSquare, Route, Send } from "lucide-react";
import { useRef } from "react";
import { workProcess } from "@/data/workProcess";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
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
      if (prefersReducedMotion()) return;

      const media = gsap.matchMedia();

      const build = (selector: string, vertical: boolean) => {
        const steps = gsap.utils.toArray<HTMLElement>(selector);
        const line = vertical
          ? root.current?.querySelector("[data-process-line='mobile']")
          : root.current?.querySelector("[data-process-line='desktop']");
        const trigger = vertical
          ? root.current?.querySelector("[data-process='mobile']")
          : root.current?.querySelector("[data-process='desktop']");
        if (!line || !trigger || steps.length === 0) return;

        let current = -1;
        const mark = (progress: number) => {
          const index = progress <= 0.02 ? -1 : Math.min(steps.length - 1, Math.floor(progress * steps.length));
          if (index === current) return;
          current = index;
          steps.forEach((step, stepIndex) => {
            step.classList.toggle("is-active", stepIndex === index);
          });
        };

        gsap.fromTo(
          line,
          vertical ? { scaleY: 0 } : { scaleX: 0 },
          {
            ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
            ease: "none",
            transformOrigin: vertical ? "center top" : "right center",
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
          y: vertical ? 18 : 26,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger, start: "top 78%", once: true },
        });
      };

      media.add("(min-width: 1024px)", () => build("[data-process='desktop'] [data-process-step]", false));
      media.add("(max-width: 1023px)", () => build("[data-process='mobile'] [data-process-step]", true));
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="relative overflow-hidden bg-primary py-16 text-ivory lg:py-28">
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

        <ol data-process="mobile" className="relative mt-12 space-y-8 lg:hidden">
          <div className="absolute top-0 bottom-0 w-1 bg-accent/55" style={{ insetInlineStart: "3.35rem" }}>
            <div data-process-line="mobile" className="absolute inset-0 origin-top bg-accent" />
          </div>
          {workProcess.map((step) => (
            <li key={step.id} data-process-step className="process-step relative ps-40">
              <StepBody step={step} compact />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Step({ step }: { step: ProcessStep }) {
  return (
    <li data-process-step className="process-step relative text-center">
      <StepBody step={step} />
    </li>
  );
}

function StepBody({ step, compact = false }: { step: ProcessStep; compact?: boolean }) {
  const Icon = icons[step.icon];

  return (
    <>
      <div
        className={`process-index relative z-10 flex h-28 w-28 items-center justify-center border border-accent bg-primary font-display text-4xl text-accent ${
          compact ? "absolute top-0" : "mx-auto"
        }`}
        style={compact ? { insetInlineStart: 0 } : undefined}
      >
        {step.number}
      </div>
      <Icon className={`process-icon h-12 w-12 text-accent ${compact ? "mt-1" : "mx-auto mt-7"}`} aria-hidden="true" />
      <h3 className={`process-title font-display text-[1.45rem] leading-snug ${compact ? "mt-3" : "mt-4"}`}>{step.title}</h3>
      <p className={`mt-3 text-base leading-8 text-ivory/78 ${compact ? "" : "px-1"}`}>{step.description}</p>
    </>
  );
}
