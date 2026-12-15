import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { impact } from "@/lib/content";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Proof from the first fair: real numbers from the event report, a parent's words and press coverage. */
export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section">
      <div className="container-bc">
        <Reveal className="mb-8 grid gap-8 md:mb-10 lg:grid-cols-[1fr_1.15fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-green">{impact.eyebrow}</p>
            <h2 id="impact-title" className="display-lg">
              {impact.title}
              <br />
              <span className="text-green">{impact.titleAccent}</span>
            </h2>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-ink">In the news</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {impact.press.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border-[3px] border-ink bg-white p-5 transition-colors hover:bg-cream"
                  >
                    <span className="flex h-8 items-center">
                      <Image src={p.logo.src} alt={p.outlet} width={p.logo.w} height={p.logo.h} className="h-auto max-h-8 w-auto max-w-full" />
                    </span>
                    <span className="mt-4 font-display text-[1.05rem] font-semibold leading-snug">“{p.headline}”</span>
                    <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm font-bold">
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

        <Reveal delay={0.1}>
          <dl className="chalk grid grid-cols-2 md:grid-cols-3">
            {impact.stats.map((s, i) => (
              <div
                key={s.n}
                className={`flex flex-col-reverse justify-end gap-2 p-5 sm:p-7 ${i % 2 === 1 ? "border-l-[3px] border-ink" : ""} ${
                  i >= 2 ? "border-t-[3px] border-ink" : ""
                } md:border-l-0 md:border-t-0 ${i % 3 !== 0 ? "md:border-l-[3px]" : ""} ${i >= 3 ? "md:border-t-[3px]" : ""} ${
                  i === 4 ? "bg-sun" : ""
                }`}
              >
                <dt className="text-[0.95rem] font-semibold leading-snug text-ink/75">{s.label}</dt>
                <dd className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] font-extrabold leading-none tracking-[-0.03em]">{s.n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <figure className="max-w-3xl">
            <blockquote className="font-display text-[clamp(1.15rem,1.7vw,1.5rem)] font-semibold leading-snug">
              “{impact.quote.replace(/[“”]/g, "")}”
            </blockquote>
            <figcaption className="mt-3 text-sm font-semibold text-ink/60">
              <a href={impact.quoteHref} target="_blank" rel="noopener noreferrer" className="underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
                {impact.quoteBy} ↗
              </a>
            </figcaption>
          </figure>
          <div className="md:text-right">
            <a href={impact.report.href} target="_blank" rel="noopener noreferrer" className={buttonClass("sun")}>
              <FileText aria-hidden className="size-5" />
              {impact.report.label}
            </a>
            <p className="mt-2 text-sm text-ink/60">{impact.report.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
