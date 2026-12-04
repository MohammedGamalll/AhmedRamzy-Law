"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { startSmoothScroll, stopSmoothScroll } from "@/lib/scroll";

type UiContextValue = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  dialogId: string | null;
  openDialog: (id: string, trigger: HTMLElement | null) => void;
  closeDialog: () => void;
  overlayOpen: boolean;
};

const UiContext = createContext<UiContextValue | null>(null);

export function UiProvider({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogId, setDialogId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openDialog = useCallback((id: string, trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setMenuOpen(false);
    setDialogId(id);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogId(null);
    const trigger = triggerRef.current;
    window.setTimeout(() => trigger?.focus(), 0);
  }, []);

  const overlayOpen = menuOpen || dialogId !== null;

  useEffect(() => {
    if (!overlayOpen) return;
    stopSmoothScroll();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      startSmoothScroll();
    };
  }, [overlayOpen]);

  const value = useMemo(
    () => ({ menuOpen, setMenuOpen, dialogId, openDialog, closeDialog, overlayOpen }),
    [menuOpen, dialogId, openDialog, closeDialog, overlayOpen],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi() {
  const value = useContext(UiContext);
  if (!value) {
    throw new Error("useUi must be used within UiProvider");
  }
  return value;
}
