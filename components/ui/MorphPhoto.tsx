"use client";

import Image from "next/image";
import { Plus, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Transition, type Variants } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

const spring: Transition = { type: "spring", bounce: 0.05, duration: 0.25 };
const reveal: Variants = {
  initial: { opacity: 0, scale: 0.8, y: 100 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.8, y: 100 },
};

type Props = {
  src: string;
  alt: string;
  title: string;
  tag: string;
  text: string;
  w: number;
  h: number;
  aspect?: string;
  objectPosition?: string;
  sizes?: string;
  tilt?: number;
};

/**
 * A framed photo that morphs into a larger view with its story when tapped,
 * then shrinks back into place. Built on a native <dialog> for Esc, focus and an inert page.
 */
export function MorphPhoto({ src, alt, title, tag, text, w, h, aspect = "aspect-[4/3]", objectPosition = "center", sizes, tilt = 0 }: Props) {
  const uid = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false); // dialog element is shown
  const [expanded, setExpanded] = useState(false); // morphed content is mounted
  const reduce = useReducedMotion();
  const t = reduce ? { duration: 0 } : spring;
  const portrait = h > w;

  // Show the dialog first, then mount the content so the morph measures a visible box.
  useEffect(() => {
    if (!open) return;
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    setExpanded(true);
  }, [open]);

  const close = () => setExpanded(false);
  const done = () => {
    ref.current?.close();
    document.documentElement.style.overflow = "";
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`Open photo: ${title}`}
        className="group block w-full text-left"
      >
        <motion.div
          layoutId={`${uid}-frame`}
          transition={t}
          style={{ borderRadius: 16, rotate: tilt }}
          className="relative overflow-hidden border-[3px] border-ink bg-white"
        >
          <motion.div layoutId={`${uid}-img`} transition={t} className={`relative ${aspect}`}>
            <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={{ objectPosition }} />
          </motion.div>
          <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full border-2 border-ink bg-white text-ink transition-transform duration-300 group-hover:rotate-90">
            <Plus aria-hidden className="size-4" strokeWidth={2.5} />
          </span>
        </motion.div>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={`${uid}-title`}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-transparent"
      >
        <AnimatePresence onExitComplete={done}>
          {expanded && (
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.2 }}
              onMouseDown={(e) => e.target === e.currentTarget && close()}
              className="fixed inset-0 grid place-items-center overflow-y-auto bg-ink/60 p-4 sm:p-8"
            >
              <motion.div
                layoutId={`${uid}-frame`}
                transition={t}
                style={{ borderRadius: 24, rotate: 0 }}
                className={`relative w-full overflow-hidden border-[3px] border-ink bg-white ${portrait ? "max-w-sm" : "max-w-2xl"}`}
              >
                <motion.div layoutId={`${uid}-img`} transition={t} className="relative" style={{ aspectRatio: `${w} / ${h}` }}>
                  <Image src={src} alt={alt} fill sizes={portrait ? "24rem" : "(min-width: 768px) 42rem, 92vw"} className="object-cover" />
                </motion.div>
                <motion.div variants={reveal} initial="initial" animate="animate" exit="exit" transition={t} className="border-t-[3px] border-ink p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-green">{tag}</p>
                  <h3 id={`${uid}-title`} className="mt-1 text-2xl font-bold">
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{text}</p>
                </motion.div>
                <button
                  type="button"
                  autoFocus
                  onClick={close}
                  aria-label="Close photo"
                  className="absolute right-3 top-3 grid size-10 place-items-center rounded-full border-2 border-ink bg-white text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <X className="size-5" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
