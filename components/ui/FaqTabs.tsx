"use client";

import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { faq } from "@/lib/content";

/** FAQ grouped into tabs so each group fits on one screen. All answers stay in the HTML. */
export function FaqTabs({ heading }: { heading: ReactNode }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = faq.groups.length;

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + n) % n;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-[1fr_auto] lg:items-end">
        {heading}
        <div
          role="tablist"
          aria-label="Question topics"
          onKeyDown={onKey}
          className="-mx-[clamp(1.25rem,4vw,3rem)] flex snap-x scroll-px-[clamp(1.25rem,4vw,3rem)] gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-1 [scrollbar-width:none] lg:mx-0 lg:max-w-[44rem] lg:flex-wrap lg:justify-end lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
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
                className={`relative shrink-0 snap-start whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:text-[0.95rem] ${
                  on
                    ? "text-white"
                    : "bg-ink/[0.06] text-ink/75 hover:bg-ink/[0.12]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="faq-tab"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", bounce: 0.2, duration: 0.35 }
                    }
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative">{g.label}</span>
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
          className="-mx-5 space-y-1 sm:-mx-6"
        >
          {g.items.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl transition-colors hover:bg-cream open:bg-cream"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-display text-lg font-semibold transition-colors hover:text-green sm:px-8 sm:text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-300 group-open:rotate-45 group-open:border-sun group-open:bg-sun group-open:text-ink">
                  <Plus aria-hidden className="size-5" />
                </span>
              </summary>
              <div className="max-w-3xl space-y-3 px-6 pb-6 sm:px-8">
                {f.a.map((p) => (
                  <p key={p} className="leading-relaxed text-ink/75">
                    {p}
                  </p>
                ))}
                {f.waitlist && (
                  <a
                    href="#waitlist"
                    className="inline-block font-bold text-green underline decoration-sun decoration-2 underline-offset-4"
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
