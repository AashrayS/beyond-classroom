"use client";

import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { faq } from "@/lib/content";

const total = faq.groups.reduce((n, g) => n + g.items.length, 0);

/**
 * FAQ grouped into topics. Topics sit in a fixed left column on desktop
 * (a swipeable row on phones), questions on the right. All answers stay in the HTML.
 */
export function FaqTabs({ heading }: { heading: ReactNode }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = faq.groups.length;

  const onKey = (e: KeyboardEvent) => {
    const fwd = e.key === "ArrowRight" || e.key === "ArrowDown";
    const back = e.key === "ArrowLeft" || e.key === "ArrowUp";
    if (!fwd && !back) return;
    e.preventDefault();
    const next = (active + (fwd ? 1 : -1) + n) % n;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:items-start lg:gap-16 xl:gap-20">
      <div className="lg:sticky lg:top-28">
        {heading}
        <p className="mt-4 text-base text-ink/60 sm:text-lg">
          {total} answers for parents, in {n} topics.
        </p>

        <div
          role="tablist"
          aria-label="Question topics"
          onKeyDown={onKey}
          className="-mx-[clamp(1.25rem,4vw,3rem)] mt-7 flex snap-x scroll-px-[clamp(1.25rem,4vw,3rem)] gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-1 [scrollbar-width:none] lg:mx-0 lg:mt-9 lg:flex-col lg:gap-1 lg:overflow-visible lg:border-t-2 lg:border-ink/10 lg:px-0 lg:pb-0 lg:pt-3 [&::-webkit-scrollbar]:hidden"
        >
          {faq.groups.map((g, i) => {
            const on = i === active;
            return (
              <button
                key={g.label}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={on}
                aria-controls={`faq-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative flex shrink-0 snap-start items-center justify-between gap-4 whitespace-nowrap rounded-full px-4 py-2.5 text-left text-sm font-bold transition-colors lg:rounded-xl lg:py-3 lg:text-base ${
                  on ? "text-white" : "bg-ink/[0.06] text-ink/70 hover:bg-ink/[0.1] hover:text-ink lg:bg-transparent"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="faq-tab"
                    transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.35 }}
                    className="absolute inset-0 rounded-full bg-ink lg:rounded-xl"
                  />
                )}
                <span className="relative">{g.label}</span>
                <span className={`relative hidden text-sm tabular-nums lg:inline ${on ? "text-sun" : "text-ink/35"}`}>
                  {g.items.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {faq.groups.map((g, i) => (
        <div
          key={g.label}
          role="tabpanel"
          id={`faq-panel-${i}`}
          aria-labelledby={`faq-tab-${i}`}
          hidden={i !== active}
          className="chalk divide-y-2 divide-ink/10"
        >
          {g.items.map((f) => (
            <details key={f.q} name={`faq-${i}`} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 font-display text-[1.05rem] font-semibold leading-snug transition-colors hover:text-green sm:gap-8 sm:px-8 sm:py-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-300 group-open:rotate-45 group-open:border-sun group-open:bg-sun">
                  <Plus aria-hidden className="size-4" />
                </span>
              </summary>
              <div className="-mt-1 max-w-[62ch] space-y-3 px-5 pb-6 pr-12 sm:-mt-2 sm:px-8 sm:pb-7 sm:pr-24">
                {f.a.map((p) => (
                  <p key={p} className="text-[0.97rem] leading-relaxed text-ink/75 sm:text-base">
                    {p}
                  </p>
                ))}
                {f.waitlist && (
                  <a
                    href="#waitlist"
                    className="inline-block pt-1 font-bold text-green underline decoration-sun decoration-2 underline-offset-4"
                  >
                    Join the waitlist →
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
