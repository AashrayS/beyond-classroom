"use client";

import { useState } from "react";
import { buttonClass } from "./Button";
import { ArrowRight } from "lucide-react";

export const AGE_EVENT = "bc:pick-age";
export const OPEN_WAITLIST = "bc:open-waitlist";

/** "Who's joining? Pick an age" chips. Picking one pre-fills the waitlist form. */
export function AgePicker({ ages, compact = false }: { ages: number[]; compact?: boolean }) {
  const [age, setAge] = useState<number | null>(null);

  // Opens the waitlist dialog (see WaitlistDialog) with the age already filled in.
  const go = () => window.dispatchEvent(new CustomEvent(OPEN_WAITLIST, { detail: age ? String(age) : undefined }));

  return (
    <div className={compact ? "flex flex-col items-center" : ""}>
      <p id="age-picker-label" className="mb-3 text-[0.95rem] font-bold">
        Who’s joining? <span className="font-normal text-ink/70">Pick an age</span>
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <div role="radiogroup" aria-labelledby="age-picker-label" className="flex gap-2">
          {ages.map((a) => {
            const on = age === a;
            return (
              <button
                key={a}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setAge(a)}
                className={`grid size-12 place-items-center rounded-full border-[3px] font-display text-lg font-bold transition-all duration-200 ease-[var(--ease-hop)] hover:-translate-y-1 ${
                  on ? "border-sun bg-sun text-ink" : "border-ink text-ink hover:bg-cream"
                }`}
              >
                {a}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={go} className={buttonClass("sun", "lg")}>
          Join the waitlist
          <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
