"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Round button that appears after scrolling down and jumps back to the top. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-6 right-6 z-40 hidden md:grid size-14 place-items-center rounded-full bg-sun text-ink shadow-[0_8px_24px_rgb(0_0_0/0.4)] transition-all duration-300 hover:-translate-y-1 hover:bg-sun-deep ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ChevronUp className="size-6" strokeWidth={2.5} />
    </a>
  );
}
