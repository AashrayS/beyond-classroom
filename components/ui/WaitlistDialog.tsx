"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Transition, type Variants } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { camp, waitlist } from "@/lib/content";
import { AGE_EVENT, OPEN_WAITLIST } from "./AgePicker";
import { WaitlistForm } from "./WaitlistForm";

const panel: Variants = {
  initial: { opacity: 0, scale: 0.95, y: 40 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95, y: 40 },
};
const spring: Transition = { type: "spring", bounce: 0, duration: 0.25 };

/**
 * Every "Join the waitlist" link opens the form in a dialog, so parents sign up
 * without losing their place. Links keep href="#waitlist" as a no-JS fallback,
 * and the full form section at the bottom of the page stays.
 */
export function WaitlistDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const show = useCallback((age?: string) => {
    setOpen(true);
    // The form mounts with the dialog; pass the age once it is listening.
    if (age) requestAnimationFrame(() => window.dispatchEvent(new CustomEvent(AGE_EVENT, { detail: age })));
  }, []);

  // Open on any click of a link to #waitlist, except links already inside the form section.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href="#waitlist"]');
      if (!a || a.closest("#waitlist") || a.closest("dialog")) return;
      e.preventDefault();
      show();
    };
    const onOpen = (e: Event) => show((e as CustomEvent<string | undefined>).detail);
    document.addEventListener("click", onClick);
    window.addEventListener(OPEN_WAITLIST, onOpen);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(OPEN_WAITLIST, onOpen);
    };
  }, [show]);

  // Native modal: focus trap, Esc, inert page. Lock page scroll while open.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="wl-dialog-title"
      aria-describedby="wl-dialog-desc"
      onCancel={(e) => {
        e.preventDefault();
        setOpen(false);
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-transparent"
    >
      <AnimatePresence onExitComplete={() => ref.current?.close()}>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 grid place-items-center overflow-y-auto bg-ink/60 p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.2 }}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <motion.div
              variants={panel}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={reduce ? { duration: 0 } : spring}
              className="relative w-full max-w-xl overflow-x-hidden rounded-[1.75rem] border-[3px] border-ink bg-white px-5 pb-7 pt-8 sm:px-9 sm:pb-9 sm:pt-10"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border-2 border-ink/25 transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <X className="size-5" />
              </button>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-green">{camp.datesNote}</p>
              <h2 id="wl-dialog-title" className="mt-1 pr-10 text-[clamp(2rem,6vw,2.6rem)] font-bold">
                {waitlist.title} <span className="text-green">{waitlist.titleAccent}</span>
              </h2>
              <p id="wl-dialog-desc" className="mt-3 text-ink/70">
                {waitlist.sub}
              </p>
              <div className="mt-7">
                <WaitlistForm idPrefix="dlg-" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
