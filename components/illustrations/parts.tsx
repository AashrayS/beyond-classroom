/** Shared pieces for the hand-built illustrations: brand colours, a simple kid figure, small props. */

export const C = {
  ink: "#0d262c",
  teal: "#12514f",
  green: "#2e8661",
  sage: "#8fbc94",
  cream: "#f4efe1",
  cream2: "#e9e3d2",
  sun: "#ffc93c",
  orange: "#f06a24",
  white: "#ffffff",
  // "school mode" greys
  g1: "#eceae5",
  g2: "#cfcbc3",
  g3: "#a9a49a",
  g4: "#7d786f",
};

export const SKIN = ["#8d5a3c", "#b07a52", "#c98f63", "#6f4630"];

type Pose = "down" | "forward" | "raise" | "hold" | "point";

/**
 * A simple, rounded kid. (x, y) is where the feet touch the ground; the figure is ~140 units tall at s = 1.
 * Lower body can be hidden behind a desk or table drawn afterwards.
 */
export function Kid({
  x,
  y,
  s = 1,
  shirt = C.green,
  pants = C.teal,
  skin = SKIN[0],
  hair = "short",
  pose = "down",
  mood = "smile",
  look = 0,
  stroke = C.ink,
  hairColor = "#1b1410",
  flip = false,
}: {
  x: number;
  y: number;
  s?: number;
  shirt?: string;
  pants?: string;
  skin?: string;
  hair?: "short" | "pony" | "bun";
  pose?: Pose;
  mood?: "smile" | "flat" | "sleep" | "wow";
  look?: number;
  stroke?: string;
  hairColor?: string;
  flip?: boolean;
}) {
  const arms: Record<Pose, [string, string]> = {
    down: ["M-18 -76 L-27 -46", "M18 -76 L27 -46"],
    forward: ["M-17 -76 L-4 -58", "M17 -76 L30 -60"],
    raise: ["M-18 -76 L-27 -46", "M18 -78 L34 -112"],
    hold: ["M-17 -76 L-8 -60", "M17 -76 L8 -60"],
    point: ["M-18 -76 L-27 -46", "M18 -76 L44 -86"],
  };
  const hands: Record<Pose, [number, number][]> = {
    down: [[-27, -46], [27, -46]],
    forward: [[-4, -58], [30, -60]],
    raise: [[-27, -46], [34, -112]],
    hold: [[-8, -60], [8, -60]],
    point: [[-27, -46], [44, -86]],
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={1} rx={28} ry={5} fill="#0d262c" opacity={0.12} />
      {/* legs */}
      <rect x={-14} y={-42} width={11} height={42} rx={5} fill={pants} stroke={stroke} strokeWidth={3} />
      <rect x={3} y={-42} width={11} height={42} rx={5} fill={pants} stroke={stroke} strokeWidth={3} />
      {/* body */}
      <rect x={-21} y={-88} width={42} height={52} rx={14} fill={shirt} stroke={stroke} strokeWidth={3} />
      {/* arms */}
      {arms[pose].map((d, i) => (
        <path key={i} d={d} stroke={stroke} strokeWidth={12} strokeLinecap="round" fill="none" />
      ))}
      {arms[pose].map((d, i) => (
        <path key={`i${i}`} d={d} stroke={shirt} strokeWidth={6} strokeLinecap="round" fill="none" />
      ))}
      {hands[pose].map(([hx, hy], i) => (
        <circle key={`h${i}`} cx={hx} cy={hy} r={5.5} fill={skin} stroke={stroke} strokeWidth={2.5} />
      ))}
      {/* hair back (pony / bun) */}
      {hair === "pony" && <ellipse cx={-22} cy={-104} rx={8} ry={12} fill={hairColor} stroke={stroke} strokeWidth={2.5} />}
      {hair === "bun" && <circle cx={0} cy={-128} r={9} fill={hairColor} stroke={stroke} strokeWidth={2.5} />}
      {/* head */}
      <circle cx={0} cy={-108} r={21} fill={skin} stroke={stroke} strokeWidth={3} />
      {/* hair top */}
      <path d="M-21 -110 C-21 -134 21 -134 21 -110 C14 -118 -6 -122 -21 -110 Z" fill={hairColor} stroke={stroke} strokeWidth={2.5} />
      {/* face */}
      {mood === "sleep" ? (
        <g stroke={stroke} strokeWidth={2.5} strokeLinecap="round" fill="none">
          <path d={`M${-10 + look} -106 q4 3 8 0`} />
          <path d={`M${3 + look} -106 q4 3 8 0`} />
        </g>
      ) : (
        <g fill={stroke}>
          <circle cx={-7 + look} cy={-108} r={2.4} />
          <circle cx={7 + look} cy={-108} r={2.4} />
        </g>
      )}
      {mood === "smile" && <path d={`M${-6 + look} -98 Q${look} -92 ${6 + look} -98`} stroke={stroke} strokeWidth={2.5} fill="none" strokeLinecap="round" />}
      {mood === "flat" && <path d={`M${-5 + look} -97 L${5 + look} -97`} stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />}
      {mood === "sleep" && <path d="M-4 -97 L4 -97" stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />}
      {mood === "wow" && <ellipse cx={look} cy={-96} rx={3.5} ry={4} fill={stroke} />}
    </g>
  );
}

/** A simple grown-up: the kid figure, a bit bigger. */
export function Grownup(props: Parameters<typeof Kid>[0]) {
  return <Kid s={1.22} {...props} />;
}

export function Note({ x, y, r = 0, fill = C.green }: { x: number; y: number; r?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-17} y={-9} width={34} height={18} rx={3} fill={fill} stroke={C.ink} strokeWidth={2.5} />
      <circle cx={0} cy={0} r={4.5} fill="none" stroke={C.ink} strokeWidth={2} />
    </g>
  );
}
