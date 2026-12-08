"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";

/** Phone-only sign-up bar: appears after the hero, steps aside when the form or footer is on screen. */
export function MobileCta() {
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setCovered(seen.size > 0);
    });
    document.querySelectorAll("#waitlist, footer").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = past && !covered;
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <p className="text-xs font-semibold leading-tight text-ink/70">
        Ages 10–14
        <br />
        Dates announced soon
      </p>
      <a href="#waitlist" tabIndex={show ? 0 : -1} className={`${buttonClass("sun")} ml-auto !py-2.5`}>
        Join the waitlist
        <ArrowRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}
