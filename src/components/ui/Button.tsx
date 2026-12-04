"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string | null;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "dark";
  magnetic?: boolean;
  className?: string;
  animateInner?: string;
  showArrow?: boolean;
};

export function Button({
  href,
  onClick,
  children,
  variant = "primary",
  magnetic = false,
  className,
  animateInner,
  showArrow = true,
}: ButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const unavailable = href === null;

  useEffect(() => {
    const element = ref.current;
    if (!element || !magnetic || unavailable) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const xTo = gsap.quickTo(element, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: 0.4, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      xTo(gsap.utils.clamp(-8, 8, dx * 0.18));
      yTo(gsap.utils.clamp(-8, 8, dy * 0.28));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", onMove);
    element.addEventListener("mouseleave", onLeave);

    return () => {
      element.removeEventListener("mousemove", onMove);
      element.removeEventListener("mouseleave", onLeave);
      gsap.set(element, { x: 0, y: 0 });
    };
  }, [magnetic, unavailable]);

  const classes = cn(
    "btn",
    variant === "primary" && "btn-primary",
    variant === "secondary" && "btn-secondary",
    variant === "light" && "btn-light",
    variant === "dark" && "btn-dark",
    className,
  );

  const content = (
    <span data-animate={animateInner} className="inline-flex items-center gap-2">
      {children}
      {showArrow ? <ArrowLeft className="arrow h-4 w-4" aria-hidden="true" /> : null}
    </span>
  );

  if (href && !unavailable) {
    const external = href.startsWith("http");
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type="button"
      className={classes}
      onClick={unavailable ? undefined : onClick}
      aria-disabled={unavailable || undefined}
    >
      {content}
      {unavailable ? (
        <span className="sr-only">سيُفعّل التواصل بعد إضافة رقم الواتساب في إعدادات الموقع.</span>
      ) : null}
    </button>
  );
}
