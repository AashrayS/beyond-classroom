"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-ink/90 shadow-[0_1px_0_rgb(244_239_225/0.12)] backdrop-blur-md" : ""
      }`}
    >
      <nav aria-label="Main" className="container-bc flex h-20 items-center justify-between gap-6">
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="text-[0.95rem] font-semibold text-cream/80 transition-colors hover:text-sun">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <a href="#waitlist" className={`${buttonClass("sun")} !py-2.5`}>
              Join the waitlist
            </a>
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border-2 border-cream/40 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="container-bc pb-6 md:hidden">
          <ul className="grid gap-1 border-t border-cream/15 pt-4">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 font-display text-xl font-semibold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#waitlist" onClick={() => setOpen(false)} className={`${buttonClass("sun")} mt-4 w-full`}>
            Join the waitlist
          </a>
        </div>
      )}
    </header>
  );
}
