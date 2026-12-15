"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { days } from "@/lib/content";

/** Cards land one after another, like steps arriving. */
const group: Variants = { visible: { transition: { staggerChildren: 0.08 } } };
const card: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", y: -60, rotateX: 90 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    rotateX: 0,
    transition: { type: "spring", bounce: 0.3, duration: 1 },
  },
};

/** What the cursor says over each step: a countdown to the first sale. */
const countdown = [
  "4 steps to the first sale",
  "3 steps to the first sale",
  "2 steps to the first sale",
  "Next up: the first sale",
  "First sale!",
];

function Pointer() {
  return (
    <svg
      width="26"
      height="31"
      viewBox="0 0 26 31"
      fill="none"
      aria-hidden
      className="size-6"
    >
      <path
        d="M21.993 14.425 2.549 2.935l4.444 23.108 4.653-10.002z"
        fill="#2e8661"
        fillRule="evenodd"
        clipRule="evenodd"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="square"
      />
    </svg>
  );
}

export function DayPath() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [day, setDay] = useState<number | null>(null);
  const [fine, setFine] = useState(false);

  // Only replace the cursor for a real mouse; touch keeps normal behaviour.
  useEffect(
    () =>
      setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches),
    [],
  );

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    const li = (e.target as Element).closest<HTMLElement>("[data-day]");
    setDay(li ? Number(li.dataset.day) : null);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setDay(null)}
      className={`relative ${fine ? "cursor-none" : ""}`}
    >
      <motion.ol
        variants={group}
        initial={reduce ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="chalk grid [perspective:1400px] lg:grid-cols-5"
      >
        {days.items.map((d, i) => {
          const last = i === days.items.length - 1;
          return (
            <motion.li
              key={d.step}
              data-day={i}
              variants={card}
              className={`group relative ${i > 0 ? "border-t-[3px] border-ink lg:border-l-[3px] lg:border-t-0" : ""} ${last ? "bg-sun text-ink" : "bg-white"}`}
            >
              <div className="flex h-full flex-col p-6 lg:p-6 xl:p-7">
                <div className="flex items-center gap-4 lg:block">
                  <span className="font-display text-5xl font-bold leading-none lg:text-7xl">
                    {d.step}
                  </span>
                  <h3 className="text-2xl font-semibold lg:mt-6">{d.title}</h3>
                </div>
                <p
                  className={`mt-3 text-[0.98rem] leading-relaxed ${last ? "text-ink/80" : "text-ink/75"}`}
                >
                  {d.body}
                </p>
                {/* Skills this step builds: always shown on touch, revealed on hover with a mouse */}
                <p className="mt-6 border-t-2 border-ink/15 pt-3 text-sm font-semibold leading-snug transition-all duration-300 lg:mt-auto [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                  <span className={last ? "text-ink/60" : "text-ink/50"}>Builds </span>
                  {d.tags.join(" · ")}
                </p>
              </div>
            </motion.li>
          );
        })}
      </motion.ol>

      {/* Custom cursor: a green pointer with a countdown label */}
      <AnimatePresence>
        {fine && day !== null && (
          <motion.div
            aria-hidden
            style={{ x, y }}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={{ ease: "easeInOut", duration: 0.15 }}
            className="pointer-events-none absolute left-0 top-0 z-20 origin-top-left"
          >
            <Pointer />
            <div className="ml-4 mt-1 w-max rounded-[6px] bg-green px-2.5 py-1 text-sm font-bold text-white shadow-[0_4px_12px_rgb(13_38_44/0.2)]">
              {countdown[day]}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
