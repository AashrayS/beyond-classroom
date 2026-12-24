import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { statement } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** Dotted rings behind the big words. */
function Rings({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 800" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 9">
      {[140, 240, 330, 396].map((r) => (
        <circle key={r} cx="400" cy="400" r={r} />
      ))}
      <ellipse cx="400" cy="400" rx="396" ry="210" />
    </svg>
  );
}

/** Oversized type moment with a photo set into the words, and a CTA right where a visitor decides. */
export function Statement() {
  return (
    <section aria-labelledby="statement-title" className="relative overflow-hidden py-24 sm:py-32">
      <Rings className="pointer-events-none absolute left-1/2 top-1/2 w-[72rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-ink/15" />
      <div className="container-bc relative">
        <Reveal>
          <p className="whitespace-pre-line font-display text-[clamp(1.4rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-tight sm:ml-[6%]">
            {statement.kicker}
          </p>
          <h2 id="statement-title" className="sr-only">
            {statement.line1} {statement.line2}
          </h2>
          <div aria-hidden className="mt-6 font-display text-[clamp(3.5rem,14vw,11rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.055em]">
            <div className="flex items-center gap-[0.12em]">
              <span>{statement.line1}</span>
              <span className="relative inline-block aspect-square h-[0.86em] shrink-0 -rotate-6 overflow-hidden rounded-full border-[0.035em] border-sun">
                <Image src={statement.image} alt="" fill sizes="10rem" className="object-cover" style={{ objectPosition: "50% 35%" }} />
              </span>
            </div>
            <div className="text-right text-green">{statement.line2}</div>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="mt-8 flex justify-center sm:-mt-[clamp(3rem,9vw,7.5rem)] sm:justify-start sm:pl-[6%]">
          <a
            href="#waitlist"
            className="group inline-flex -rotate-6 items-center gap-2 rounded-full bg-ink px-8 py-5 font-display text-xl font-semibold text-white transition-transform duration-300 ease-[var(--ease-hop)] hover:rotate-0 hover:scale-105"
          >
            {statement.cta}
            <ArrowUpRight aria-hidden className="size-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
