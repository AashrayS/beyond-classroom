/** Hand-drawn chalk doodles. Stroke uses currentColor so they can be tinted. */

export function Coin({ className = "", label }: { className?: string; label?: string }) {
  return (
    <span
      aria-hidden={!label}
      aria-label={label}
      className={`grid place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3c4_0%,#ffc93c_45%,#d89a07_100%)] font-display font-bold text-ink/70 shadow-[0_6px_14px_rgb(0_0_0/0.45),inset_0_-3px_0_rgb(0_0_0/0.15)] ${className}`}
    >
      ★
    </span>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M20 4v10M20 26v10M4 20h10M26 20h10" />
    </svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      <path d="M4 12c16-10 26 8 42 0s26-10 42 0 26 8 42 0 26-10 42 0 14 4 24 0" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function CurlyArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 12c30-8 58 4 54 26-3 16-24 12-18-2 8-18 46-14 66 20" />
      <path d="M98 44l10 13-16 2" />
    </svg>
  );
}

/** Chalk-style market stall doodle. */
export function Stall({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 300" className={className} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* awning */}
      <path d="M30 70h260l-10-40H40z" stroke="#0d262c" strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${30 + i * 43.3} 70q21.6 34 43.3 0`}
          stroke="#0d262c"
          strokeWidth="4"
          fill={i % 2 ? "#ffc93c" : "#2e8661"}
        />
      ))}
      {/* posts + counter */}
      <path d="M44 104v170M276 104v170" stroke="#0d262c" strokeWidth="4" />
      <rect x="34" y="190" width="252" height="34" rx="6" stroke="#0d262c" strokeWidth="4" fill="#e9e3d2" />
      <path d="M50 224v50M270 224v50" stroke="#0d262c" strokeWidth="4" />
      {/* products */}
      <rect x="78" y="156" width="34" height="34" rx="6" fill="#ffc93c" />
      <rect x="122" y="146" width="30" height="44" rx="6" fill="#8fbc94" />
      <circle cx="182" cy="172" r="18" fill="#2e8661" />
      <rect x="212" y="160" width="36" height="30" rx="6" fill="#0d262c" />
      {/* sign */}
      <path d="M118 104l42-14 42 14" stroke="#0d262c" strokeWidth="3" />
      <rect x="112" y="104" width="96" height="34" rx="8" fill="#ffc93c" />
      <text x="160" y="128" textAnchor="middle" fontFamily="var(--font-bricolage)" fontWeight="700" fontSize="20" fill="#0d262c">
        OPEN!
      </text>
    </svg>
  );
}

/** Dashed concentric rings, a quiet backdrop for big moments. */
export function Rings({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 800" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 9">
      {[140, 240, 330, 396].map((r) => (
        <circle key={r} cx="400" cy="400" r={r} />
      ))}
      <ellipse cx="400" cy="400" rx="396" ry="210" />
    </svg>
  );
}
