"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerSmoothScroll } from "@/lib/scroll";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const lenis = new Lenis({
      lerp: 0.42,
      wheelMultiplier: 1.25,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      anchors: false,
      prevent: (node) => Boolean(node.closest("[data-lenis-prevent], [role='dialog']")),
    });

    registerSmoothScroll(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      registerSmoothScroll(null);
    };
  }, []);

  return children;
}
