"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { problems } from "@/lib/content";
import { SceneAI, SceneMaking, SceneMoney, SceneProblems } from "@/components/illustrations/ProblemScenes";

const SCENES = [SceneProblems, SceneMaking, SceneMoney, SceneAI];

function Row({ i, problem, fix }: { i: number; problem: string; fix: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center 85%", "center 40%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const done = useMotionValue(1);
  const p: MotionValue<number> = reduce ? done : smooth;

  const strike = useTransform(p, [0.25, 0.6], ["0% 3px", "100% 3px"]);
  const problemColor = useTransform(p, [0.25, 0.6], ["#0d262c", "#7d8a8c"]);
  const fixOpacity = useTransform(p, [0.5, 0.85], [0, 1]);
  const fixY = useTransform(p, [0.5, 0.85], [14, 0]);

  const SceneC = SCENES[i];
  const flip = i % 2 === 1;

  return (
    <li ref={ref} className="grid items-center gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
      <div className={`overflow-hidden rounded-[1.75rem] border-[3px] border-ink ${flip ? "md:order-2" : ""}`}>
        <SceneC p={p} />
      </div>
      <div className="flex gap-5 md:gap-7">
        <span className="w-10 shrink-0 font-display text-5xl font-bold leading-none text-green md:w-14 md:text-6xl">{i + 1}</span>
        <div className="flex flex-col gap-5">
          <p className="font-display text-xl font-semibold leading-snug md:text-[1.6rem]">
            <motion.span
              style={{
                color: problemColor,
                backgroundImage: "linear-gradient(#f06a24, #f06a24)",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "0 58%",
                backgroundSize: strike,
                WebkitBoxDecorationBreak: "clone",
                boxDecorationBreak: "clone",
              }}
            >
              {problem}
            </motion.span>
          </p>
          <motion.p style={{ opacity: fixOpacity, y: fixY }} className="text-lg leading-relaxed md:text-xl">
            <span className="font-bold text-green">With us: </span>
            {fix}
          </motion.p>
        </div>
      </div>
    </li>
  );
}

export function ProblemStory() {
  return (
    <ol className="grid gap-20 md:gap-28">
      {problems.items.map((p, i) => (
        <Row key={p.problem} i={i} problem={p.problem} fix={p.fix} />
      ))}
    </ol>
  );
}
