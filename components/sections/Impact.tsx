import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { impact } from "@/lib/content";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Proof from the first wave: headline and report, the numbers, then what the press wrote. */
export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section">
      <div className="container-bc">
        <Reveal className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h2 id="impact-title" className="display-lg text-green">
            {impact.title}
            <br />
            {impact.titleAccent}
          </h2>
          <div className="lg:justify-self-end">
            <p className="lead max-w-sm">{impact.intro}</p>
            <a href={impact.report.href} target="_blank" rel="noopener noreferrer" className={`${buttonClass("sun")} mt-6`}>
              <FileText aria-hidden className="size-5" />
              {impact.report.label}
            </a>
          </div>
        </Reveal>

        {/* The numbers, on flat cream tiles */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:gap-5 lg:grid-cols-5">
            {impact.stats.map((s, i) => {
              const last = i === impact.stats.length - 1;
              return (
                <div key={s.n} className={`flex flex-col-reverse justify-end gap-3 p-5 md:p-7 ${last ? "col-span-2 bg-sun lg:col-span-1" : "bg-cream"}`}>
                  <dt className="leading-snug text-ink/80">{s.label}</dt>
                  <dd className="font-display text-[clamp(2.4rem,3.7vw,3.2rem)] font-extrabold leading-none tracking-[-0.03em]">{s.n}</dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-5 text-sm text-ink/65">{impact.statsSource}</p>
        </Reveal>

        {/* What the press wrote */}
        <Reveal delay={0.1}>
          <ul className="mt-20 grid gap-14 md:mt-24 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            {impact.press.map((p, i) => (
              <li key={p.outlet} className="relative ml-3 md:ml-5">
                <span
                  aria-hidden
                  className={`absolute inset-0 -translate-x-3 translate-y-3 border-2 md:-translate-x-5 md:translate-y-5 ${i === 0 ? "border-orange" : "border-ink/30"}`}
                />
                <figure className={`relative flex h-full flex-col p-7 md:p-11 ${i === 0 ? "bg-orange" : "bg-cream"}`}>
                  <span className="flex h-8 items-center">
                    <Image src={p.logo.src} alt="" width={p.logo.w} height={p.logo.h} className="h-auto max-h-8 w-auto max-w-[15rem]" />
                  </span>
                  <blockquote className="mb-8 mt-7 font-display text-[clamp(1.25rem,1.9vw,1.6rem)] font-semibold leading-snug">“{p.quote}”</blockquote>
                  <figcaption className="mt-auto">
                    <span className="font-bold">{p.outlet}</span>, {p.date}
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-2 flex w-fit items-center gap-1 font-bold underline underline-offset-4">
                        Read the article
                        <ArrowUpRight aria-hidden className="size-4" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
