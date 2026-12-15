"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { days } from "@/lib/content";
import { StallScene } from "@/components/illustrations/StallScene";

const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="overflow-hidden rounded-[1.75rem] border-[3px] border-ink">{children}</div>
);

function StepText({ d, active }: { d: (typeof days.items)[number]; active: boolean }) {
  const last = d.step === days.items.length;
  return (
    <div className={`transition-opacity duration-500 ${active ? "opacity-100" : "lg:opacity-30"}`}>
      <motion.span
        initial={false}
        animate={{ scale: active ? 1 : 0.88, rotate: active && last ? -4 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 12 }}
        className={`inline-block origin-bottom-left font-display text-5xl font-bold leading-none md:text-6xl ${
          last ? "rounded-xl bg-sun px-3 py-1 text-ink" : "text-green"
        }`}
      >
        {d.step}
      </motion.span>
      <h3 className="mt-5 font-display text-2xl font-bold text-ink md:text-3xl">{d.title}</h3>
      <p className="mt-3 max-w-md text-lg leading-relaxed">{d.body}</p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-teal">{d.tags.join(" · ")}</p>
    </div>
  );
}

export function StallStory() {
  const ref = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = Math.min(days.items.length - 1, Math.max(0, Math.floor(v * days.items.length)));
    setStep((s) => (s === n ? s : n));
  });

  return (
    <div className="lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-20 xl:gap-28">
      {/* desktop: one scene that builds as the steps scroll past */}
      <div className="hidden lg:block">
        <div className="sticky top-28 flex h-[calc(100svh-9rem)] items-center">
          <div className="w-full">
            <Frame>
              <StallScene step={step} />
            </Frame>
          </div>
        </div>
      </div>

      <ol ref={ref} className="grid gap-16 sm:gap-20 lg:gap-0">
        {days.items.map((d, i) => (
          <li key={d.step} className="lg:flex lg:min-h-[62svh] lg:items-center">
            <div className="grid gap-8 sm:grid-cols-2 sm:items-center lg:block">
              {/* phones and tablets: each step gets its own scene */}
              <div className="lg:hidden">
                <Frame>
                  <StallScene step={i} animate={false} />
                </Frame>
              </div>
              <StepText d={d} active={i === step} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
