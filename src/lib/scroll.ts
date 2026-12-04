type SmoothScroll = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { offset?: number; immediate?: boolean; duration?: number },
  ) => void;
  stop: () => void;
  start: () => void;
  destroy: () => void;
  on: (event: "scroll", callback: () => void) => void;
  raf: (time: number) => void;
};

let current: SmoothScroll | null = null;

export function registerSmoothScroll(instance: SmoothScroll | null) {
  current = instance;
}

export function stopSmoothScroll() {
  current?.stop();
}

export function startSmoothScroll() {
  current?.start();
}

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;

  if (current) {
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 104;
    current.scrollTo(element, { offset: -(header + 8), duration: 0.65 });
    return;
  }

  element.scrollIntoView({ behavior: "smooth", block: "start" });
}
