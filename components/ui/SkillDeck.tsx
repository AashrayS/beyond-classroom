"use client";

import { ArrowLeft, ArrowRight, Hammer, Lightbulb, Megaphone, PiggyBank } from "lucide-react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useState, type KeyboardEvent } from "react";
import { outcomes } from "@/lib/content";
import { Coin, Rings, Sparkle } from "@/components/ui/Doodles";

const look = {
  sage: { card: "bg-sage text-ink", soft: "bg-white/55", Icon: Lightbulb },
  teal: { card: "bg-teal text-white", soft: "bg-white/12", Icon: Hammer },
  sun: { card: "bg-sun text-ink", soft: "bg-white/60", Icon: Megaphone },
  orange: { card: "bg-orange text-ink", soft: "bg-white/55", Icon: PiggyBank },
} as const;

const items = outcomes.items;
const n = items.length;

/** Signed distance of card i from the active card, wrapped so the deck loops. */
function offsetOf(i: number, active: number) {
  let d = (i - active + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

/** Fanned deck of outcome cards: swipe, arrow keys, arrow buttons or tabs to move. */
export function SkillDeck() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const go = useCallback((step: number) => setActive((a) => (a + step + n) % n), []);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") (e.preventDefault(), go(1));
    if (e.key === "ArrowLeft") (e.preventDefault(), go(-1));
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 50 || info.velocity.x > 400) go(-1);
  };

  const arrow =
    "grid size-12 shrink-0 place-items-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-ink hover:text-white sm:size-14";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="What your child gains"
      tabIndex={0}
      onKeyDown={onKey}
      className="relative rounded-3xl focus-visible:outline-offset-8"
    >
      <Rings className="pointer-events-none absolute left-1/2 top-[45%] w-[58rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-ink/15" />
      <Coin className="pointer-events-none absolute right-[8%] top-0 hidden size-14 animate-[bob_4s_ease-in-out_infinite] text-2xl sm:grid" />
      <Sparkle className="pointer-events-none absolute left-[12%] top-[12%] hidden size-9 text-sun-deep sm:block" />

      {/* Deck */}
      <motion.div
        drag="x"
        dragSnapToOrigin
        dragElastic={0.18}
        onDragEnd={onDragEnd}
        style={{ touchAction: "pan-y" }}
        className="relative mx-auto h-[33rem] cursor-grab active:cursor-grabbing sm:h-[31rem]"
      >
        {items.map((o, i) => {
          const d = offsetOf(i, active);
          const l = look[o.tone as keyof typeof look];
          const front = d === 0;
          const hidden = Math.abs(d) > 1;
          return (
            <motion.article
              key={o.word}
              aria-hidden={!front}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${o.word}`}
              initial={false}
              animate={{
                x: `${d * 74}%`,
                y: front ? 0 : 30,
                rotate: d * 8,
                scale: front ? 1 : 0.9,
                opacity: hidden ? 0 : 1,
              }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }}
              style={{ zIndex: front ? 30 : hidden ? 5 : 20 }}
              className={`absolute inset-x-0 top-10 mx-auto h-[calc(100%-2.5rem)] w-[min(80vw,23rem)] rounded-[2rem] border-[3px] border-ink ${l.card}`}
            >
              {/* Icon bubble peeking over the top edge */}
              <span className="absolute -top-10 left-1/2 grid size-20 -translate-x-1/2 place-items-center rounded-full border-[3px] border-ink bg-white text-ink">
                <l.Icon aria-hidden strokeWidth={1.8} className="size-9" />
              </span>

              {/* Front face */}
              <div className={`flex h-full flex-col px-7 pb-7 pt-14 transition-opacity duration-300 ${front ? "opacity-100" : "opacity-0"}`}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">
                  Shift {i + 1} of {n}
                </p>
                <h3 className="mt-1 text-[clamp(2.6rem,9vw,3.4rem)] font-extrabold leading-none tracking-[-0.04em]">{o.word}</h3>
                <p className="mt-3 text-[1.05rem] font-semibold leading-snug">{o.line}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {o.skills.map((s) => (
                    <li key={s} className="rounded-full border-2 border-current px-3 py-1 text-sm font-bold">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className={`mt-auto rounded-2xl p-4 text-[0.95rem] leading-relaxed ${l.soft}`}>
                  <span className="font-bold">What you’ll notice: </span>
                  {o.takeaway}
                </p>
              </div>

              {/* Side face: big rotated word, like a card spine */}
              <span
                aria-hidden
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 font-display text-5xl font-extrabold tracking-[-0.04em] [writing-mode:vertical-rl] transition-opacity duration-300 ${
                  d < 0 ? "left-[30%] -translate-x-1/2" : "right-[30%] translate-x-1/2"
                } ${front || hidden ? "opacity-0" : "opacity-100"}`}
              >
                {o.word}
              </span>
              {!front && !hidden && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => setActive(i)}
                  className="absolute inset-0 cursor-pointer rounded-[2rem]"
                />
              )}
            </motion.article>
          );
        })}
      </motion.div>

      {/* Controls */}
      <div className="relative z-40 mt-8 flex items-center justify-center gap-3 sm:gap-5">
        <button type="button" onClick={() => go(-1)} className={arrow} aria-label="Previous shift">
          <ArrowLeft className="size-5" />
        </button>
        <ul className="hidden gap-2 sm:flex">
          {items.map((o, i) => (
            <li key={o.word}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  i === active ? "bg-ink text-white" : "bg-ink/[0.06] text-ink/75 hover:bg-ink/[0.12]"
                }`}
              >
                {o.word}
              </button>
            </li>
          ))}
        </ul>
        <p className="min-w-28 text-center text-sm font-bold sm:hidden">
          {items[active].word} <span className="text-ink/50">· {active + 1}/{n}</span>
        </p>
        <button type="button" onClick={() => go(1)} className={arrow} aria-label="Next shift">
          <ArrowRight className="size-5" />
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {items[active].word}, {active + 1} of {n}: {items[active].line}
      </p>
      <p className="mt-4 text-center text-sm text-ink/55 sm:hidden">Swipe the cards</p>
    </div>
  );
}
