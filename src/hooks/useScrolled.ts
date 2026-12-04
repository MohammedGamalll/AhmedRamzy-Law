"use client";

import { useEffect, useState } from "react";

export function useScrolled() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const target = hero ?? document.querySelector("[data-scroll-sentinel]");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (hero) {
          setScrolled(entry.intersectionRatio < 0.72);
          return;
        }
        setScrolled(!entry.isIntersecting);
      },
      hero ? { threshold: [0, 0.72, 1] } : undefined,
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return scrolled;
}
