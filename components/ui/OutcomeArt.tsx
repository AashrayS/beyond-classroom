const ink = "#0d262c";
const teal = "#12514f";
const green = "#2e8661";
const sage = "#8fbc94";
const sun = "#ffc93c";
const orange = "#f06a24";
const cream = "#f4efe1";

/** Understand: the people a product is for, with one customer in focus. */
function Understand() {
  return (
    <>
      <rect width="320" height="220" fill={sun} />
      {[52, 78, 104, 130].map((r) => (
        <circle key={r} cx="160" cy="110" r={r} fill="none" stroke={ink} strokeWidth="1.5" />
      ))}
      <circle cx="160" cy="94" r="15" fill={orange} />
      <path d="M130 144a30 30 0 0 1 60 0z" fill={orange} />
      {[[56, 62], [262, 58], [42, 152], [276, 156]].map(([x, y]) => (
        <g key={x} fill={teal}>
          <circle cx={x} cy={y} r="9" />
          <path d={`M${x - 18} ${y + 30}a18 18 0 0 1 36 0z`} />
        </g>
      ))}
    </>
  );
}

/** Build: a product coming together, with pieces still to place. */
function Build() {
  return (
    <>
      <rect width="320" height="220" fill={orange} />
      <rect x="28" y="28" width="122" height="76" fill={ink} />
      <rect x="230" y="116" width="62" height="76" fill={sun} />
      <rect x="28" y="116" width="58" height="76" fill={cream} />
      {[[164, 28, 54, 76], [230, 28, 62, 76], [100, 116, 118, 76]].map(([x, y, w, h]) => (
        <g key={x} stroke={ink} strokeWidth="2" fill="none">
          <rect x={x} y={y} width={w} height={h} strokeDasharray="7 6" />
          <path d={`M${x + w / 2 - 12} ${y + h / 2}h24M${x + w / 2} ${y + h / 2 - 12}v24`} />
        </g>
      ))}
    </>
  );
}

/** Manage: money in, money out, and a checklist. */
function Manage() {
  return (
    <>
      <rect width="320" height="220" fill={teal} />
      {[[38, 96, 58], [84, 70, 84], [130, 118, 40]].map(([x, a, b]) => (
        <g key={x}>
          <rect x={x} y={176 - a} width="16" height={a} fill={sun} />
          <rect x={x + 16} y={176 - b} width="16" height={b} fill={sage} />
        </g>
      ))}
      {[62, 110, 158].map((y, i) => (
        <g key={y}>
          <circle cx="212" cy={y} r="15" fill={i < 2 ? sun : "none"} stroke={sun} strokeWidth="2" />
          {i < 2 && <path d={`M205 ${y}l5 6 9-11`} fill="none" stroke={ink} strokeWidth="3" />}
          <path d={`M240 ${y}h48`} stroke={i < 2 ? sun : sage} strokeWidth="3" />
        </g>
      ))}
    </>
  );
}

/** Sell: a market stall, open for business. */
function Sell() {
  return (
    <>
      <rect width="320" height="220" fill={sage} />
      <path d="M78 84v112M242 84v112" stroke={ink} strokeWidth="5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${64 + i * 32} 40h32v44a16 16 0 0 1-32 0z`} fill={i % 2 ? cream : orange} />
      ))}
      <rect x="60" y="146" width="200" height="50" fill={ink} />
      <rect x="92" y="118" width="24" height="28" fill={sun} />
      <circle cx="148" cy="132" r="14" fill={cream} />
      <rect x="178" y="126" width="46" height="20" fill={green} />
    </>
  );
}

const ART = [Understand, Build, Manage, Sell];

/** Flat colour panel for each outcome. Decorative: the text beside it says the same thing. */
export function OutcomeArt({ i }: { i: number }) {
  const Art = ART[i % ART.length];
  return (
    <svg viewBox="0 0 320 220" aria-hidden className="relative block h-auto w-full">
      <Art />
    </svg>
  );
}
