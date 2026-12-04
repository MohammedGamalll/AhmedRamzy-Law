"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { serviceRequestMessage } from "@/config/site";
import { services } from "@/data/services";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { useUi } from "@/components/layout/UiProvider";

const listLabels = {
  scope: "نطاق الخدمة",
  matters: "مسائل يتناولها العمل",
  assistance: "كيف يمكن للمكتب المساعدة",
} as const;

export function ServiceDetailsModal() {
  const { dialogId, closeDialog } = useUi();
  const service = services.find((item) => item.id === dialogId) ?? null;
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const ease = [0.22, 1, 0.36, 1] as const;

  useEffect(() => {
    if (!service) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
        return;
      }

      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const nodes = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => !node.hasAttribute("disabled"));

      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const frame = window.requestAnimationFrame(() => panelRef.current?.focus());

    return () => {
      document.removeEventListener("keydown", onKey);
      window.cancelAnimationFrame(frame);
    };
  }, [service, closeDialog]);

  return (
    <AnimatePresence>
      {service ? (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="إغلاق النافذة"
            className="absolute inset-0 bg-primary/72 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
            onClick={closeDialog}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            data-lenis-prevent
            className="relative z-10 flex max-h-[min(92dvh,920px)] w-full max-w-4xl flex-col overflow-hidden bg-surface outline-none"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: reduce ? 0 : 0.5, ease }}
          >
            <button
              type="button"
              data-dialog-close
              onClick={closeDialog}
              className="absolute top-3 left-3 z-20 flex h-11 w-11 items-center justify-center bg-primary/80 text-ivory"
              aria-label="إغلاق"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-y-auto" data-lenis-prevent>
              <motion.div
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: reduce ? 0 : 0.12 } },
                }}
              >
                <motion.div variants={itemVariants(reduce)} className="relative aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <div className="mx-auto max-w-3xl px-5 py-7 sm:px-8 sm:py-9">
                  <motion.p variants={itemVariants(reduce)} className="text-sm text-accent-ink">
                    الخدمات القانونية
                  </motion.p>
                  <motion.h2
                    variants={itemVariants(reduce)}
                    id={titleId}
                    className="font-display mt-2 text-3xl leading-snug text-primary sm:text-4xl"
                  >
                    {service.title}
                  </motion.h2>
                  <motion.p variants={itemVariants(reduce)} className="mt-4 text-lg leading-9 text-text">
                    {service.details.overview}
                  </motion.p>
                  <DetailList title={listLabels.scope} items={service.details.scope} reduce={reduce} />
                  <DetailList title={listLabels.matters} items={service.details.matters} reduce={reduce} />
                  <DetailList
                    title={listLabels.assistance}
                    items={service.details.assistance}
                    reduce={reduce}
                  />
                </div>
              </motion.div>
            </div>
            <div className="sticky bottom-0 flex flex-col gap-3 border-t border-border bg-surface px-5 py-4 sm:flex-row sm:px-8">
              <Button href={createWhatsAppUrl(serviceRequestMessage(service.title))} magnetic>
                تقديم طلب الخدمة
              </Button>
              <Button variant="secondary" onClick={closeDialog} showArrow={false}>
                إغلاق
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function itemVariants(reduce: boolean | null) {
  return {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };
}

function DetailList({
  title,
  items,
  reduce,
}: {
  title: string;
  items: string[];
  reduce: boolean | null;
}) {
  return (
    <motion.div variants={itemVariants(reduce)} className="mt-7">
      <h3 className="font-display text-xl text-primary">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-8 text-text">
            <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
