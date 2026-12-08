"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import { hero } from "@/lib/content";

type Step = (typeof hero.steps)[number];

const fill: Record<Step["tone"], string> = {
  team: "bg-sage text-ink",
  money: "bg-sun text-ink",
  build: "bg-green text-white",
  next: "bg-white text-ink",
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
      className="relative grid w-max origin-bottom-left [--b:4.1rem] sm:[--b:5.6rem] md:-rotate-[9deg] md:[--b:min(7rem,12.5vh)] xl:[--b:min(8rem,13vh)]"
      style={{
        gridTemplateColumns: "repeat(4, var(--b)) calc(var(--b) * 0.95)",
        gridTemplateRows: "repeat(2, var(--b))",
      } as CSSProperties}
      role="list"
      aria-label="The path to market"
    >
      {hero.steps.map((s, i) => {
        const now = "now" in s && s.now;
        return (
          <motion.div
            key={s.n}
            role="listitem"
            {...hop(i)}
            className={`relative -m-[1.5px] flex h-[var(--b)] w-[var(--b)] flex-col justify-between border-[3px] border-ink p-[calc(var(--b)*0.09)] ${place[s.n]} ${s.done ? fill[s.tone] : fill.next}`}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-[calc(var(--b)*0.42)] font-bold leading-none">{s.n}</span>
              {s.done && !now && <Check aria-label="done" className="size-[calc(var(--b)*0.18)]" strokeWidth={3} />}
            </div>
            <div className="hidden sm:block">
              <p className="font-display text-[calc(var(--b)*0.13)] font-semibold leading-tight">{s.title}</p>
              <p className="text-[calc(var(--b)*0.095)] font-semibold opacity-75">{s.meta}</p>
            </div>

            {now && (
              <span className="absolute bottom-[calc(100%+12px)] left-1/2 hidden w-max -translate-x-1/2 rounded-xl border-2 border-ink bg-white px-3 py-2 text-ink [@media(min-width:640px)_and_(min-height:820px)]:block">
                <span className="flex items-center gap-2 font-display text-sm font-semibold">
                  {s.title}
                  <span className="rounded-full bg-sun px-2 py-0.5 text-xs">Now</span>
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-ink/65">
                  <span className="size-2 rounded-full bg-green" /> Pick the winner, set the price
                </span>
                <span className="absolute left-1/2 top-full size-3 -translate-x-1/2 -translate-y-[5px] rotate-45 border-b-2 border-r-2 border-ink bg-white" />
              </span>
            )}
          </motion.div>
        );
      })}

      <motion.div
        role="listitem"
        {...hop(5)}
        className="col-start-5 row-span-2 -ml-[3px] flex h-[calc(var(--b)*1.75)] flex-col justify-center self-center rounded-r-full border-[3px] border-ink bg-white pl-[calc(var(--b)*0.14)]"
      >
        <span className="font-display text-[calc(var(--b)*0.24)] font-bold leading-none">PROFIT</span>
        <span className="text-[calc(var(--b)*0.1)] font-semibold text-ink/70">yours to keep</span>
      </motion.div>
    </div>
  );
}
