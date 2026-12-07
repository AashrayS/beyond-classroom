"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import { path } from "@/lib/content";
import { Coin } from "./Doodles";

type Step = (typeof path)[number];

const fill: Record<Step["kind"], string> = {
  team: "bg-sage text-ink",
  money: "bg-sun text-ink",
  build: "bg-green text-cream",
  sell: "bg-cream-2 text-ink",
};

/** Grid placement: 1, 2, [3 over 4], 5, then the PROFIT half-circle. */
const place: Record<number, string> = {
  1: "col-start-1 row-span-2 self-center",
  2: "col-start-2 row-span-2 self-center",
  3: "col-start-3 row-start-1",
  4: "col-start-3 row-start-2",
  5: "col-start-4 row-span-2 self-center",
};

export function Hopscotch() {
  const reduce = useReducedMotion();
  const hop = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: -30, scale: 0.9 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { delay: 0.25 + i * 0.12, type: "spring" as const, stiffness: 260, damping: 18 },
        };

  return (
    <div
      className="hopscotch relative grid w-max origin-bottom-left [--b:4.4rem] sm:[--b:6rem] lg:-rotate-[9deg] lg:[--b:8rem] xl:[--b:8.6rem]"
      style={{
        gridTemplateColumns: "repeat(4, var(--b)) calc(var(--b) * 0.95)",
        gridTemplateRows: "repeat(2, var(--b))",
      } as CSSProperties}
      role="list"
      aria-label="The 5-day path to market day"
    >
      {path.map((s, i) => {
        const today = "today" in s && s.today;
        return (
          <motion.div
            key={s.day}
            role="listitem"
            {...hop(i)}
            className={`relative -m-[1.5px] flex h-[var(--b)] w-[var(--b)] flex-col justify-between border-[3px] border-ink p-[calc(var(--b)*0.09)] ${place[s.day]} ${
              s.done ? fill[s.kind] : "bg-white text-ink"
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-[calc(var(--b)*0.42)] font-bold leading-none">{s.day}</span>
              {s.done && !today && <Check aria-label="done" className="size-[calc(var(--b)*0.18)]" strokeWidth={3} />}
            </div>
            <div className="hidden sm:block">
              <p className="font-display text-[calc(var(--b)*0.13)] font-semibold leading-tight">{s.title}</p>
              <p className="text-[calc(var(--b)*0.095)] font-semibold opacity-75">{s.meta}</p>
            </div>

            {today && (
              <>
                <motion.span
                  className="absolute right-[12%] top-[38%]"
                  animate={reduce ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                >
                  <Coin className="size-[calc(var(--b)*0.3)] text-[calc(var(--b)*0.12)]" />
                </motion.span>
                <span className="absolute bottom-[calc(100%+12px)] left-1/2 hidden w-max -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-cream shadow-xl sm:block">
                  <span className="flex items-center gap-2 font-display text-sm font-semibold">
                    {s.title}
                    <span className="rounded-full bg-sun px-2 py-0.5 text-xs">Today</span>
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-cream/70">
                    <span className="size-2 rounded-full bg-green" /> Pick the winner, set the price
                  </span>
                  <span className="absolute left-1/2 top-full size-3 -translate-x-1/2 -translate-y-1.5 rotate-45 bg-ink" />
                </span>
              </>
            )}
          </motion.div>
        );
      })}

      <motion.div
        role="listitem"
        {...hop(5)}
        className="col-start-5 row-span-2 -ml-[3px] flex h-[calc(var(--b)*1.75)] flex-col justify-center self-center rounded-r-full border-[3px] border-ink pl-[calc(var(--b)*0.14)]"
      >
        <span className="font-display text-[calc(var(--b)*0.24)] font-bold leading-none">PROFIT</span>
        <span className="text-[calc(var(--b)*0.1)] font-semibold text-ink/75">yours to keep</span>
      </motion.div>
    </div>
  );
}
