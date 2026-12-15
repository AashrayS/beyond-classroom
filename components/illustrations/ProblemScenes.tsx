"use client";

import { useId, type ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { useAttr } from "./useAttr";
import { C, Kid, Grownup, Note, SKIN } from "./parts";

const KID = { skin: SKIN[1], shirt: C.green, pants: C.teal } as const;

/** Before (school mode, greyed out and still) fades into After (colour, moving) as p goes 0 → 1. */
function Scene({ p, before, after, label }: { p: MotionValue<number>; before: ReactNode; after: ReactNode; label: string }) {
  const id = useId().replace(/:/g, "");
  // a page-turn wipe from left to right: mid-way the frame reads as a split before | after
  const w = useTransform(p, [0.15, 0.7], [0, 400]);
  const edgeX = useTransform(w, (v) => `translate(${v} 0)`);
  const edgeRef = useAttr<SVGGElement>(edgeX);
  const edgeOpacity = useTransform(p, [0.13, 0.17, 0.66, 0.7], [0, 1, 1, 0]);
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <filter id={`g${id}`}>
          <feColorMatrix type="saturate" values="0.08" />
        </filter>
        <clipPath id={`w${id}`}>
          <motion.rect x={0} y={0} height={300} width={w} />
        </clipPath>
      </defs>
      <g filter={`url(#g${id})`}>{before}</g>
      <g clipPath={`url(#w${id})`}>{after}</g>
      <motion.g ref={edgeRef} transform={edgeX.get()} style={{ opacity: edgeOpacity }}>
        <rect x={-4} y={-4} width={8} height={308} fill={C.sun} stroke={C.ink} strokeWidth={3} />
      </motion.g>
    </svg>
  );
}

const Ink = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };

/** Soft sun light behind the scene's hero; it comes up as the "after" settles. */
function Glow({ p, cx, cy, r = 90 }: { p: MotionValue<number>; cx: number; cy: number; r?: number }) {
  const id = useId().replace(/:/g, "");
  const o = useTransform(p, [0.55, 0.9], [0, 1]);
  return (
    <>
      <defs>
        <radialGradient id={`l${id}`}>
          <stop offset="0%" stopColor={C.sun} stopOpacity={0.75} />
          <stop offset="55%" stopColor={C.sun} stopOpacity={0.28} />
          <stop offset="100%" stopColor={C.sun} stopOpacity={0} />
        </radialGradient>
      </defs>
      <motion.circle cx={cx} cy={cy} r={r} fill={`url(#l${id})`} style={{ opacity: o }} />
    </>
  );
}

function Outdoors() {
  return (
    <>
      <rect width={400} height={300} fill="#fdf8ea" />
      <circle cx={340} cy={58} r={24} fill={C.sun} {...Ink} className="ill-glow" />
      <rect y={250} width={400} height={50} fill={C.sage} />
      <path d="M0 250 H400" {...Ink} />
    </>
  );
}

function Room() {
  return (
    <>
      <rect width={400} height={300} fill={C.cream} />
      <rect y={250} width={400} height={50} fill={C.cream2} />
      <path d="M0 250 H400" {...Ink} />
    </>
  );
}

/* 1. Copying answers  →  spotting a real problem outside */
export function SceneProblems({ p }: { p: MotionValue<number> }) {
  return (
    <Scene
      p={p}
      label="A child stops copying sums off the board and goes outside to look closely at a leaking tap."
      before={
        <>
          <Room />
          <rect x={40} y={36} width={210} height={120} rx={6} fill={C.teal} {...Ink} />
          <text x={145} y={108} textAnchor="middle" fontSize={34} fontWeight={700} fill="#fff" fontFamily="var(--font-display), sans-serif">
            2 + 2 = 4
          </text>
          <Kid x={290} y={262} {...KID} pose="forward" mood="flat" />
          <rect x={220} y={196} width={150} height={12} rx={3} fill={C.orange} {...Ink} />
          <rect x={232} y={208} width={126} height={44} fill={C.orange} {...Ink} />
          <rect x={262} y={186} width={52} height={10} fill="#fff" {...Ink} />
          <path className="ill-scribble" d="M270 184 l8 -14" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
        </>
      }
      after={
        <>
          <Outdoors />
          {/* tree */}
          <rect x={44} y={160} width={16} height={92} fill="#8b5a36" {...Ink} />
          <circle cx={52} cy={140} r={40} fill={C.green} {...Ink} />
          {/* wall tap */}
          <rect x={110} y={110} width={14} height={140} fill={C.cream2} {...Ink} />
          <path d="M124 136 H158 V150" fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
          <path d="M124 136 H158 V150" fill="none" stroke="#9fb4b8" strokeWidth={4} strokeLinecap="round" />
          <circle cx={140} cy={128} r={6} fill={C.orange} {...Ink} />
          <g transform="translate(158 158)">
            <ellipse className="ill-drip" rx={4} ry={6} fill="#5fb7d4" stroke={C.ink} strokeWidth={2} />
            <ellipse className="ill-drip" style={{ animationDelay: "0.7s" }} rx={4} ry={6} fill="#5fb7d4" stroke={C.ink} strokeWidth={2} />
          </g>
          <ellipse cx={158} cy={248} rx={22} ry={5} fill="#5fb7d4" {...Ink} />
          {/* kid with magnifier, scanning the leak */}
          <Glow p={p} cx={200} cy={170} r={100} />
          <Kid x={256} y={252} {...KID} pose="point" flip look={-4} mood="wow" />
          <g className="ill-scan" style={{ transformOrigin: "238px 176px" }}>
            <path d="M212 166 L232 174" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
            <circle cx={198} cy={160} r={16} fill="#dff1f6" fillOpacity={0.75} {...Ink} />
          </g>
        </>
      }
    />
  );
}

/* 2. Scrolling a feed  →  making something with their hands */
export function SceneMaking({ p }: { p: MotionValue<number> }) {
  const clip = useId().replace(/:/g, "");
  return (
    <Scene
      p={p}
      label="A child puts down a phone full of endless posts and makes a greeting card and a candle at a table."
      before={
        <>
          <Room />
          <Kid x={120} y={252} {...KID} pose="hold" mood="flat" />
          <rect x={102} y={176} width={36} height={22} rx={4} fill={C.ink} />
          <rect x={220} y={34} width={130} height={232} rx={18} fill={C.ink} {...Ink} />
          <clipPath id={`c${clip}`}>
            <rect x={232} y={52} width={106} height={196} rx={8} />
          </clipPath>
          <rect x={232} y={52} width={106} height={196} rx={8} fill="#fff" />
          <g clipPath={`url(#c${clip})`}>
            <g className="ill-feed">
              {Array.from({ length: 7 }, (_, i) => (
                <g key={i} transform={`translate(240 ${60 + i * 48})`}>
                  <rect width={90} height={40} rx={6} fill={[C.sage, C.sun, C.orange][i % 3]} {...Ink} strokeWidth={2} />
                  <circle cx={16} cy={20} r={8} fill="#fff" stroke={C.ink} strokeWidth={2} />
                  <path d="M32 15 H78 M32 26 H64" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                </g>
              ))}
            </g>
          </g>
        </>
      }
      after={
        <>
          <Room />
          <Glow p={p} cx={196} cy={170} r={110} />
          <Kid x={200} y={262} {...KID} pose="forward" mood="smile" />
          {/* table */}
          <rect x={70} y={198} width={260} height={12} rx={3} fill="#c98f63" {...Ink} />
          <path d="M90 210 V250 M310 210 V250" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          {/* card being made */}
          <path d="M150 198 L162 164 L206 164 L194 198 Z" fill={C.sun} {...Ink} />
          <path d="M172 178 l6 6 l10 -12" fill="none" stroke={C.orange} strokeWidth={4} strokeLinecap="round" />
          {/* scissors */}
          <g transform="translate(236 178)">
            <g className="ill-snip-a" style={{ transformOrigin: "0px 6px" }}>
              <circle cx={-12} cy={0} r={5.5} fill="none" stroke={C.orange} strokeWidth={3} />
              <path d="M-7 2 L26 6" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
            </g>
            <g className="ill-snip-b" style={{ transformOrigin: "0px 6px" }}>
              <circle cx={-12} cy={12} r={5.5} fill="none" stroke={C.orange} strokeWidth={3} />
              <path d="M-7 10 L26 6" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
            </g>
          </g>
          {/* candle */}
          <rect x={98} y={160} width={26} height={38} rx={4} fill="#fff" {...Ink} />
          <path d="M111 160 V150" stroke={C.ink} strokeWidth={2.5} />
          <path className="ill-glow" d="M111 132 C120 142 118 152 111 152 C104 152 102 142 111 132 Z" fill={C.orange} {...Ink} strokeWidth={2.5} />
          {/* paper scraps */}
          {/* offcuts falling from the scissors */}
          <rect className="ill-fall" x={262} y={186} width={10} height={8} rx={1.5} fill={C.sage} {...Ink} strokeWidth={2} />
          <rect className="ill-fall" style={{ animationDelay: "1s" }} x={258} y={188} width={8} height={7} rx={1.5} fill={C.sun} {...Ink} strokeWidth={2} />
        </>
      }
    />
  );
}

/* 3. Numbers in an app  →  real notes, real change */
export function SceneMoney({ p }: { p: MotionValue<number> }) {
  return (
    <Scene
      p={p}
      label="A balance on a phone screen turns into real notes going into a cash box, with change handed to a customer."
      before={
        <>
          <Room />
          <rect x={120} y={40} width={160} height={210} rx={20} fill={C.ink} {...Ink} />
          <rect x={132} y={56} width={136} height={178} rx={10} fill="#fff" />
          <text x={200} y={126} textAnchor="middle" fontSize={14} fill={C.ink} fontFamily="var(--font-sans), sans-serif">
            Balance
          </text>
          <text x={200} y={162} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.ink} fontFamily="var(--font-display), sans-serif">
            ₹ 1,250
          </text>
          <path d="M160 196 H240" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        </>
      }
      after={
        <>
          <Outdoors />
          <Glow p={p} cx={160} cy={175} r={110} />
          <Kid x={186} y={262} {...KID} pose="point" mood="smile" />
          <Grownup x={318} y={252} shirt={C.orange} pants={C.ink} skin={SKIN[2]} hair="bun" flip pose="point" mood="smile" />
          {/* table */}
          <rect x={60} y={196} width={180} height={12} rx={3} fill="#c98f63" {...Ink} />
          <rect x={72} y={208} width={156} height={44} fill={C.cream2} {...Ink} />
          {/* cash box */}
          <rect x={82} y={168} width={70} height={28} rx={4} fill={C.teal} {...Ink} />
          <path d="M82 168 L92 150 H162 L152 168" fill={C.green} {...Ink} />
          <Note x={110} y={164} r={-8} />
          <g className="ill-drop">
            <Note x={128} y={150} r={4} fill={C.sage} />
          </g>
          {/* change handed over */}
          <Note x={244} y={166} r={-6} fill={C.sun} />
          <circle cx={266} cy={180} r={6} fill={C.sun} {...Ink} strokeWidth={2} />
        </>
      }
    />
  );
}

/* 4. AI does the homework  →  AI helps, the kid decides */
export function SceneAI({ p }: { p: MotionValue<number> }) {
  const tick = useTransform(p, [0.6, 0.95], [0, 1]);
  return (
    <Scene
      p={p}
      label="A robot stops doing the homework for a sleeping child; instead the child picks an idea on a board while the robot suggests options."
      before={
        <>
          <Room />
          {/* robot writing */}
          <Robot x={110} y={196} />
          <path className="ill-scribble" d="M160 184 l8 -16" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
          <Kid x={270} y={290} {...KID} pose="hold" mood="sleep" />
          <rect x={60} y={196} width={290} height={12} rx={3} fill={C.orange} {...Ink} />
          <rect x={72} y={208} width={266} height={44} fill={C.orange} {...Ink} />
          <rect x={150} y={184} width={44} height={12} fill="#fff" {...Ink} />
          <g fontFamily="var(--font-display), sans-serif" fontWeight={700} fill={C.ink}>
            <text className="ill-float" x={300} y={150} fontSize={20}>z</text>
            <text className="ill-float" style={{ animationDelay: "0.9s" }} x={314} y={130} fontSize={16}>z</text>
          </g>
        </>
      }
      after={
        <>
          <Room />
          {/* board */}
          <rect x={150} y={34} width={220} height={150} rx={8} fill="#fff" {...Ink} />
          {[
            [172, 58, C.sun],
            [232, 58, C.sage],
            [292, 58, C.orange],
            [202, 116, C.sage],
            [262, 116, C.sun],
          ].map(([x, y, f], i) => (
            <rect key={i} x={x as number} y={y as number} width={46} height={44} rx={3} fill={f as string} {...Ink} strokeWidth={2.5} />
          ))}
          <motion.path
            d="M270 138 l9 10 l18 -26"
            fill="none"
            stroke={C.ink}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: tick }}
          />
          <Glow p={p} cx={170} cy={150} r={120} />
          <Kid x={128} y={262} {...KID} pose="raise" mood="smile" />
          {/* robot with idea bubble */}
          <g>
            <Robot x={60} y={250} />
            <path d="M52 152 h46 a10 10 0 0 1 10 10 v20 a10 10 0 0 1 -10 10 h-30 l-10 10 v-10 h-6 a10 10 0 0 1 -10 -10 v-20 a10 10 0 0 1 10 -10 z" fill="#fff" {...Ink} strokeWidth={2.5} />
            <circle className="ill-glow" cx={75} cy={168} r={8} fill={C.sun} stroke={C.ink} strokeWidth={2} />
            <rect x={71} y={176} width={8} height={6} fill={C.ink} />
          </g>
        </>
      }
    />
  );
}

function Robot({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -78 V-90" stroke={C.ink} strokeWidth={3} />
      <circle cx={0} cy={-92} r={5} fill={C.orange} {...Ink} strokeWidth={2.5} />
      <rect x={-22} y={-78} width={44} height={34} rx={9} fill="#d9e4e6" {...Ink} />
      <circle cx={-9} cy={-61} r={4} fill={C.teal} />
      <circle cx={9} cy={-61} r={4} fill={C.teal} />
      <rect x={-18} y={-42} width={36} height={40} rx={7} fill="#b9c9cc" {...Ink} />
      <rect x={-6} y={-30} width={12} height={8} rx={2} fill={C.sun} stroke={C.ink} strokeWidth={2} />
    </g>
  );
}
