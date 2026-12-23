"use client";

import { useEffect, useId, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useAttr } from "./useAttr";
import { C, Kid, Grownup, Note, SKIN } from "./parts";

const Ink = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
const KID = { skin: SKIN[1], shirt: C.green, pants: C.teal } as const;
const LABELS = [
  "A child holds up the certificate for their new company.",
  "The child pitches to a banker, who hands over a loan.",
  "The child stands behind a table of handmade candles and cards with price tags.",
  "A striped awning, a shop sign and a poster turn the table into a stall.",
  "Customers buy from the stall, notes go into the cash box and a Sold flag goes up.",
];

/** Fades a group in or out. `animate` off renders the end state directly (static scenes, reduced motion). */
function Show({ on, children, animate, dy = 16, delay = 0 }: { on: boolean; children: ReactNode; animate: boolean; dy?: number; delay?: number }) {
  return (
    <motion.g
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : dy, scale: on ? 1 : 0.82 }}
      transition={
        animate
          ? on
            ? { type: "spring", stiffness: 260, damping: 13, delay, opacity: { duration: 0.2, delay } }
            : { duration: 0.25, ease: "easeIn" }
          : { duration: 0 }
      }
      style={{ pointerEvents: "none", transformBox: "fill-box", transformOrigin: "50% 100%" }}
    >
      {children}
    </motion.g>
  );
}

function Candle({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-11} y={266} width={22} height={30} rx={4} fill={color} {...Ink} strokeWidth={2.5} />
      <path d="M0 266 V258" stroke={C.ink} strokeWidth={2} />
      <path className="ill-glow" d="M0 244 C7 252 6 258 0 258 C-6 258 -7 252 0 244 Z" fill={C.orange} stroke={C.ink} strokeWidth={2} />
    </g>
  );
}

function Tag({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-6)`}>
      <path d="M0 -9 H30 L38 0 L30 9 H0 Z" fill={C.sun} {...Ink} strokeWidth={2} />
      <text x={16} y={4} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink} fontFamily="var(--font-sans), sans-serif">
        ₹50
      </text>
    </g>
  );
}

/** Where the camera looks at each step: [focus x, focus y, zoom]. Close on the kid first, then pull back to the whole stall. */
const CAM: [number, number, number][] = [
  [285, 232, 1.34],
  [290, 236, 1.12],
  [262, 262, 1.3],
  [272, 204, 1.0],
  [260, 200, 1.0],
];

function useCamera(step: number, a: boolean) {
  const [x0, y0, s0] = CAM[step];
  const spring = { stiffness: 55, damping: 17, mass: 1 };
  const cx = useSpring(x0, spring);
  const cy = useSpring(y0, spring);
  const cs = useSpring(s0, spring);
  useEffect(() => {
    const [x, y, z] = CAM[step];
    if (a) {
      cx.set(x); cy.set(y); cs.set(z);
    } else {
      cx.jump(x); cy.jump(y); cs.jump(z);
    }
  }, [step, a, cx, cy, cs]);
  return useTransform([cx, cy, cs], ([x, y, z]) => `translate(260 200) scale(${z}) translate(${-(x as number)} ${-(y as number)})`);
}

export function StallScene({ step, animate = true }: { step: number; animate?: boolean }) {
  const reduce = useReducedMotion();
  const a = animate && !reduce;
  const cam = useCamera(step, a);
  const camRef = useAttr<SVGGElement>(cam);
  const gid = `stall-glow-${useId().replace(/:/g, "")}`;
  const kidX = step === 1 ? 190 : 260;

  return (
    <svg viewBox="0 0 520 400" role="img" aria-label={LABELS[step]} className="block h-auto w-full">
      {/* sky stays put; everything else sits in the camera group */}
      <rect width={520} height={400} fill="#fdf8ea" />
      <circle cx={462} cy={62} r={26} fill={C.sun} {...Ink} />
      <g ref={camRef} transform={cam.get()}>
      <rect x={-300} y={340} width={1120} height={200} fill={C.sage} />
      <path d="M-300 340 H820" {...Ink} />
      {/* the hero's light */}
      <defs>
        <radialGradient id={gid}>
          <stop offset="0%" stopColor={C.sun} stopOpacity={0.7} />
          <stop offset="55%" stopColor={C.sun} stopOpacity={0.25} />
          <stop offset="100%" stopColor={C.sun} stopOpacity={0} />
        </radialGradient>
      </defs>
      <motion.circle initial={false} animate={{ cx: kidX }} transition={a ? { type: "spring", stiffness: 90, damping: 16 } : { duration: 0 }} cy={230} r={120} fill={`url(#${gid})`} />

      {/* 4 · awning, sign, poster (behind the kid) */}
      <Show on={step >= 3} animate={a} dy={-30}>
        <path d="M140 340 V112 M380 340 V112" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        <path d="M140 340 V112 M380 340 V112" stroke="#c98f63" strokeWidth={3} strokeLinecap="round" />
        <rect x={190} y={52} width={140} height={34} rx={6} fill="#fff" {...Ink} />
        <text x={260} y={75} textAnchor="middle" fontSize={16} fontWeight={800} fill={C.teal} fontFamily="var(--font-display), sans-serif">
          OUR STALL
        </text>
        <path d="M222 86 V100 M298 86 V100" stroke={C.ink} strokeWidth={3} />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M${124 + i * 34} 100 h34 v40 a17 17 0 0 1 -34 0 z`}
            fill={i % 2 ? "#fff" : C.green}
            {...Ink}
          />
        ))}
        <g transform="translate(400 196) rotate(4)">
          <rect width={70} height={88} rx={4} fill="#fff" {...Ink} />
          <rect x={10} y={10} width={50} height={36} rx={3} fill={C.orange} {...Ink} strokeWidth={2} />
          <text x={35} y={68} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.ink} fontFamily="var(--font-display), sans-serif">
            NEW!
          </text>
        </g>
      </Show>

      {/* 2 · bank desk + banker */}
      <Show on={step === 1} animate={a}>
        <Grownup x={400} y={318} shirt={C.teal} pants={C.ink} skin={SKIN[2]} flip pose="point" mood="smile" hairColor="#3a2a20" />
        <rect x={330} y={248} width={150} height={92} rx={4} fill={C.cream2} {...Ink} />
        <rect x={322} y={240} width={166} height={12} rx={3} fill="#c98f63" {...Ink} />
        <text x={405} y={300} textAnchor="middle" fontSize={20} fontWeight={800} fill={C.teal} fontFamily="var(--font-display), sans-serif">
          BANK
        </text>
        <g className="ill-float">
          <Note x={300} y={206} r={-10} />
        </g>
      </Show>

      {/* the kid */}
      <motion.g initial={false} animate={{ x: kidX - 260 }} transition={a ? { type: "spring", stiffness: 90, damping: 16 } : { duration: 0 }}>
        <Kid x={260} y={340} s={1.15} {...KID} pose={step === 0 ? "raise" : step === 1 ? "point" : step >= 4 ? "point" : "forward"} mood="smile" />
      </motion.g>

      {/* 1 · the company certificate */}
      <Show on={step === 0} animate={a} dy={10}>
        <g transform="translate(296 118) rotate(5)">
          <rect width={104} height={76} rx={4} fill="#fff" {...Ink} />
          <rect x={7} y={7} width={90} height={62} rx={2} fill="none" stroke={C.sage} strokeWidth={2} />
          <text x={52} y={26} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.teal} fontFamily="var(--font-display), sans-serif">
            CERTIFICATE
          </text>
          <path d="M20 37 H84 M20 46 H62" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <path d="M76 56 l-5 15 l8 -4 l6 6 l1 -16 z" fill={C.orange} {...Ink} strokeWidth={2} />
          <circle cx={80} cy={53} r={9} fill={C.sun} {...Ink} strokeWidth={2.5} />
        </g>
      </Show>

      {/* 2 · pitch board */}
      <Show on={step === 1} animate={a} delay={0.1}>
        <g transform="translate(92 168)">
          <rect width={64} height={78} rx={4} fill="#fff" {...Ink} />
          <path d="M12 60 V46 M26 60 V36 M40 60 V24 M54 60 V14" stroke={C.green} strokeWidth={7} strokeLinecap="round" />
          <path d="M32 78 V172" stroke={C.ink} strokeWidth={4} />
        </g>
      </Show>

      {/* 3 · table, products, prices */}
      <Show on={step >= 2} animate={a} dy={24}>
        <rect x={150} y={296} width={220} height={14} rx={3} fill="#c98f63" {...Ink} />
        <rect x={162} y={310} width={196} height={30} fill={C.cream2} {...Ink} />
        <Candle x={178} color="#fff" />
        <Candle x={206} color={C.sage} />
        <path d="M296 296 L304 268 L340 268 L332 296 Z" fill={C.sun} {...Ink} />
        <path d="M312 282 l5 5 l9 -10" fill="none" stroke={C.orange} strokeWidth={3} strokeLinecap="round" />
      </Show>
      <Show on={step >= 2} animate={a} delay={0.25}>
        <Tag x={168} y={324} />
        <Tag x={306} y={324} />
      </Show>

      {/* 5 · customers, cash box, Sold flag */}
      <Show on={step >= 4} animate={a}>
        <Grownup x={448} y={366} shirt={C.orange} pants={C.ink} skin={SKIN[0]} hair="bun" flip pose="point" mood="smile" />
        <Kid x={74} y={366} s={0.95} shirt={C.sun} pants={C.teal} skin={SKIN[2]} hair="pony" pose="point" mood="smile" />
        <rect x={232} y={270} width={54} height={26} rx={4} fill={C.teal} {...Ink} />
        <Note x={258} y={266} r={-6} />
        <g className="ill-float">
          <Note x={276} y={252} r={8} fill={C.sage} />
        </g>
        <g transform="translate(372 112)">
          <path d="M0 0 V-46" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
          <path d="M0 -46 L56 -36 L0 -24 Z" fill={C.orange} {...Ink} />
          <text x={20} y={-31} fontSize={11} fontWeight={800} fill="#fff" fontFamily="var(--font-display), sans-serif">
            SOLD!
          </text>
        </g>
      </Show>
      </g>
    </svg>
  );
}
