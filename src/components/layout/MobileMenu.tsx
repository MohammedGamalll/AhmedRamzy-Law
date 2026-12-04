"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { site } from "@/config/site";
import { headerNavigation } from "@/data/navigation";
import { scrollToSection } from "@/lib/scroll";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { useUi } from "@/components/layout/UiProvider";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useUi();
  const reduce = useReducedMotion();
  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  return (
    <AnimatePresence>
      {menuOpen ? (
        <motion.div className="fixed inset-0 z-50 xl:hidden" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.button
            type="button"
            aria-label="إغلاق القائمة"
            className="absolute inset-0 bg-primary/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            onClick={() => setMenuOpen(false)}
          />
          <motion.nav
            id="mobile-navigation"
            aria-label="التنقل في الشاشات الصغيرة"
            className="absolute inset-y-0 right-0 flex w-[min(100%,22rem)] flex-col bg-background px-6 py-8 shadow-[-20px_0_50px_rgba(20,20,20,0.08)]"
            initial={{ x: reduce ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: reduce ? 0 : "100%" }}
            transition={transition}
          >
            <p className="font-display text-lg text-primary">{site.shortName}</p>
            <span className="gold-rule mt-4" />
            <ul className="mt-8 flex flex-col">
              {headerNavigation.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition, delay: reduce ? 0 : 0.08 * index }}
                >
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-12 items-center border-b border-border text-xl text-primary"
                    onClick={(event) => {
                      event.preventDefault();
                      setMenuOpen(false);
                      scrollToSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <Button
              href={createWhatsAppUrl(site.messages.request)}
              className="mt-8"
              onClick={() => setMenuOpen(false)}
            >
              تقديم طلب خدمة
            </Button>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
