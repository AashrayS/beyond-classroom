import { camp, nav } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { BackToTop } from "@/components/ui/BackToTop";

const campLinks = [
  { label: "Join the waitlist", href: "#waitlist" },
  { label: "The 5 days", href: "#how-it-works" },
  { label: "Questions", href: "#faq" },
];

const linkClass = "font-semibold text-ink/80 transition-colors hover:text-green";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-ink/15">
      {/* Top row: tagline left, two link columns right */}
      <div className="container-bc flex flex-col gap-12 pt-16 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <p className="font-display text-2xl font-semibold leading-snug">
            Five days. One real business.
          </p>
          <p className="mt-3 leading-relaxed text-ink/60">
            A day camp for kids aged 10–14 by Polygnan, where skills are earned, not just taught.
          </p>
          <p className="mt-5 text-sm font-semibold text-ink/50">
            {camp.city} · {camp.datesNote}
            {camp.email && (
              <>
                {" · "}
                <a href={`mailto:${camp.email}`} className="hover:text-green">
                  {camp.email}
                </a>
              </>
            )}
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-4 sm:gap-x-24">
          <ul className="grid gap-4">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={linkClass}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="grid content-start gap-4">
            {campLinks.map((n) => (
              <li key={n.label}>
                <a href={n.href} className={n.href === "#waitlist" ? "font-semibold text-green underline decoration-sun decoration-2 underline-offset-4" : linkClass}>
                  {n.label}
                </a>
              </li>
            ))}
            {camp.whatsappUrl && (
              <li>
                <a href={camp.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>

      {/* Giant wordmark, stretched to the container width */}
      <div className="container-bc py-14 md:py-20" aria-hidden>
        <svg viewBox="0 0 1000 120" className="block w-full" preserveAspectRatio="xMidYMid meet">
          <text
            x="0"
            y="104"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            style={{ fontFamily: "var(--font-fredoka)", fontWeight: 700, fontSize: 132 }}
            fill="#0d262c"
          >
            BEYOND<tspan fill="#2e8661"> CLASSROOM</tspan>
          </text>
        </svg>
      </div>

      {/* Bottom bar */}
      <div className="container-bc">
        <div className="flex flex-col gap-5 border-t border-ink/15 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Logo />
            <span className="hidden h-6 w-px bg-ink/20 sm:block" aria-hidden />
            <p className="basis-full text-sm text-ink/50 sm:basis-auto">© Polygnan. All rights reserved.</p>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-bold uppercase tracking-[0.18em] text-ink/55">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-green">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
