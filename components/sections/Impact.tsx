import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { impact } from "@/lib/content";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Proof from the first wave, told in calm steps:
 * headline + report → the numbers → a sourced quote → press coverage.
 */
export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section">
      <div className="container-bc">
        {/* 1. Headline, with the report beside it */}
        <Reveal className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-green">{impact.eyebrow}</p>
            <h2 id="impact-title" className="display-lg">
              {impact.title}
              <br />
              <span className="text-green">{impact.titleAccent}</span>
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="lead max-w-sm">{impact.intro}</p>
            <a
              href={impact.report.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass("sun")} mt-6`}
            >
              <FileText aria-hidden className="size-5" />
              {impact.report.label}
            </a>
            <p className="mt-2 text-sm text-ink/55">{impact.report.note}</p>
          </div>
        </Reveal>

        {/* 2. The numbers, open and unboxed */}
        <Reveal delay={0.1}>
          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 md:mt-24 md:grid-cols-3 md:gap-x-16 md:gap-y-16">
            {impact.stats.map((s, i) => (
              <div key={s.n} className="flex flex-col-reverse justify-end gap-3 border-t-2 border-ink/15 pt-5 md:pt-7">
                <dt className="max-w-[17rem] text-[0.95rem] leading-snug text-ink/65 md:text-base">{s.label}</dt>
                <dd
                  className={`font-display text-[clamp(2.4rem,4.4vw,3.75rem)] font-extrabold leading-none tracking-[-0.03em] ${
                    i === 4 ? "text-green" : ""
                  }`}
                >
                  {s.n}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* 3. One sourced quote, centred, with room around it */}
        <Reveal delay={0.1}>
          <figure className="mx-auto mt-20 max-w-3xl text-center md:mt-32">
            <blockquote className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-snug">
              “{impact.quote.replace(/[“”]/g, "")}”
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ink/60">
              <a
                href={impact.quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-sun decoration-2 underline-offset-4 hover:text-green"
              >
                {impact.quoteBy} ↗
              </a>
            </figcaption>
          </figure>
        </Reveal>

        {/* 4. Press coverage */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-16 max-w-4xl md:mt-24">
            <p className="mb-5 text-center text-sm font-bold uppercase tracking-[0.16em] text-ink/60">In the news</p>
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              {impact.press.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border-[3px] border-ink bg-white p-6 transition-colors hover:bg-cream md:p-7"
                  >
                    <span className="flex h-8 items-center">
                      <Image src={p.logo.src} alt={p.outlet} width={p.logo.w} height={p.logo.h} className="h-auto max-h-8 w-auto max-w-full" />
                    </span>
                    <span className="mt-5 font-display text-[1.05rem] font-semibold leading-snug">“{p.headline}”</span>
                    <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-bold">
                      <span className="text-ink/55">{p.date}</span>
                      <span className="flex items-center gap-1 text-green">
                        Read
                        <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
