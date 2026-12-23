/** Small drawn accents: used sparingly, always decorative. */

/** Speckled strip that caps a thin outline frame. */
export function Speckle({ className = "" }: { className?: string }) {
  // Dots get denser towards the bottom of the strip. Fixed positions, so server and browser match.
  const dots: [number, number][] = [
    [9, 4], [41, 5], [24, 10], [53, 11], [4, 15], [34, 15], [15, 18], [46, 18], [58, 20], [26, 21],
    [2, 24], [10, 25], [19, 25], [31, 26], [39, 24], [50, 25], [6, 29], [14, 30], [23, 29], [36, 30], [44, 29], [55, 30],
  ];
  return (
    <svg aria-hidden className={className} width="100%" height="32" preserveAspectRatio="none">
      <defs>
        <pattern id="speckle" width="60" height="32" patternUnits="userSpaceOnUse">
          {dots.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="2" height="2" fill="currentColor" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="32" fill="url(#speckle)" />
    </svg>
  );
}

/** Three quick strokes, as if something just popped. */
export function Burst({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 90 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className={className}>
      <path d="M8 6c5 11 8 21 10 33M45 18l-2 14M82 10C72 19 65 28 58 40" />
    </svg>
  );
}

/** Loose looping arrow that leads the eye down the page. */
export function LoopArrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 210 150" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 8c45 18 92 2 122 18 32 17 25 58-14 62-36 4-50-24-28-37 36-20 80 34 108 88M154 116c17 5 29 13 39 24 0-20-1-36 1-56" />
    </svg>
  );
}
