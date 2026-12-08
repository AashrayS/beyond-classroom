"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  // Scrollspy: highlight the menu item for the section in the middle of the screen.
  useEffect(() => {
    const ids = new Set(nav.map((n) => n.href.slice(1)));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(ids.has(e.target.id) ? e.target.id : "");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white/90 shadow-[0_1px_0_rgb(13_38_44/0.1)] backdrop-blur-md" : ""
      }`}
    >
      <nav aria-label="Main" className="container-bc flex h-20 items-center justify-between gap-6">
        <Logo />
        <ul className="hidden items-center gap-2 xl:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                aria-current={current === n.href.slice(1) ? "location" : undefined}
                className={`rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors ${
                  current === n.href.slice(1) ? "bg-ink text-white" : "bg-ink/[0.06] text-ink/80 hover:bg-ink/[0.12]"
                }`}
              >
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
            className="grid size-11 place-items-center rounded-xl border-2 border-ink/40 xl:hidden"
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
        <div id="mobile-menu" className="container-bc pb-6 xl:hidden">
          <ul className="grid gap-1 border-t border-ink/15 pt-4">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={current === n.href.slice(1) ? "location" : undefined}
                  className={`block rounded-lg px-3 py-3 font-display text-xl font-semibold ${current === n.href.slice(1) ? "bg-ink/[0.06]" : ""}`}
                >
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
