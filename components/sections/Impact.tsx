import { ArrowUpRight } from "lucide-react";
import { impact } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Proof from the first fair: real numbers from the event report, a parent's words and press coverage. */
export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section">
      <div className="container-bc">
        <Reveal className="mb-10 grid gap-8 md:mb-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-green">{impact.eyebrow}</p>
            <h2 id="impact-title" className="display-lg">
              {impact.title}
              <br />
              <span className="text-green">{impact.titleAccent}</span>
            </h2>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-ink/55">In the news</p>
            <ul className="border-t-2 border-ink">
              {impact.press.map((p) => (
                <li key={p.url} className="border-b border-ink/20">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 py-3">
                    <span>
                      <span className="block text-sm font-bold text-ink/60">
                        {p.outlet} · {p.date}
                      </span>
                      <span className="mt-0.5 block font-display text-lg font-semibold leading-snug transition-colors group-hover:text-green">
                        {p.headline}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
          <figure>
            <blockquote className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-tight">
              “{impact.quote.replace(/[“”]/g, "")}”
            </blockquote>
            <figcaption className="mt-2 text-sm font-semibold text-ink/60">{impact.quoteBy}</figcaption>
          </figure>
          <div className="md:text-right">
            <Button href="#waitlist">{impact.reportCta}</Button>
            <p className="mt-2 max-w-xs text-sm text-ink/60">{impact.reportNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
