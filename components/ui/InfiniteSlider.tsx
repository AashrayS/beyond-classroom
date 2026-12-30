"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Endless row that slides left, slows down on hover and pauses on tap.
 * Speeds are in pixels per second. With reduced motion it stays still and can be scrolled by hand.
 */
export function InfiniteSlider({ items, speed = 45, speedOnHover = 15 }: { items: { key: string; node: ReactNode }[]; speed?: number; speedOnHover?: number }) {
  const track = useRef<HTMLUListElement>(null);
  const anim = useRef<Animation | null>(null);
  // Each half has to be wider than a big screen, so short lists repeat inside it.
  const perHalf = Math.ceil(8 / items.length) * items.length;
  const row = Array.from({ length: perHalf * 2 }, (_, i) => ({ ...items[i % items.length], id: i }));

  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Animated by share of the width, so it still loops cleanly when cards change size on resize.
    const a = el.animate({ transform: ["translateX(0)", "translateX(-50%)"] }, { duration: (el.scrollWidth / 2 / speed) * 1000, iterations: Infinity });
    anim.current = a;
    return () => a.cancel();
  }, [speed, perHalf]);

  // Mouse only: on touch screens "hover" would stick after a tap.
  const setRate = (type: string, rate: number) => type === "mouse" && anim.current?.updatePlaybackRate(rate);
  const toggle = () => {
    const a = anim.current;
    if (a?.playState === "paused") a.play();
    else a?.pause();
  };

  return (
    <div
      className="w-full overflow-hidden motion-reduce:overflow-x-auto"
      onPointerEnter={(e) => setRate(e.pointerType, speedOnHover / speed)}
      onPointerLeave={(e) => setRate(e.pointerType, 1)}
      onClick={toggle}
    >
      <ul ref={track} className="flex w-max">
        {row.map((r) => (
          <li key={r.id} aria-hidden={r.id >= items.length || undefined} className={`flex shrink-0 pr-5 md:pr-6 ${r.id >= items.length ? "motion-reduce:hidden" : ""}`}>
            {r.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
