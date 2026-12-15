"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

/** Writes a motion value straight into an SVG attribute (motion doesn't drive `transform` attributes on <g>). */
export function useAttr<T extends SVGElement>(mv: MotionValue<string>, name = "transform") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const set = (v: string) => ref.current?.setAttribute(name, v);
    set(mv.get());
    return mv.on("change", set);
  }, [mv, name]);
  return ref;
}
