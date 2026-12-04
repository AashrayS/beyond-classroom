import { CircleCheck } from "lucide-react";
import { camp, report } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Coin } from "@/components/ui/Doodles";

const fmt = (n: number) => `${camp.currency}${n.toLocaleString("en-IN")}`;

function Sample() {
  return <span className="rounded-full border-2 border-ink/70 px-2.5 py-0.5 text-xs font-bold">Sample</span>;
}

export function Report() {
  return (
    <section aria-labelledby="report-title" className="section">
      <div className="container-bc">
        <SectionTitle id="report-title" title={report.title} accent={report.titleAccent} sub={report.sub} />
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* Skills report */}
          <Reveal>
            <article className="h-full rounded-3xl bg-cream p-6 text-ink shadow-[0_30px_60px_rgb(0_0_0/0.35)] sm:p-8">
              <header className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-sage font-display text-xl font-bold">
                    {report.child[0]}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{report.child}’s camp report</h3>
                    <p className="text-sm text-ink/60">{report.childMeta}</p>
                  </div>
                </div>
                <Sample />
              </header>
              <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-10">
                <ul className="grid gap-4" aria-label="Skills practised">
                  {report.skills.map((s) => {
                    const filled = Math.round(s.value / 12.5);
                    return (
                      <li key={s.name}>
                        <div className="mb-1.5 text-sm font-bold">{s.name}</div>
                        <div className="flex gap-1" role="img" aria-label={`${filled} of 8`}>
                          {Array.from({ length: 8 }, (_, k) => (
                            <span
                              key={k}
                              className={`h-4 flex-1 rounded-[3px] border-2 ${
                                k < filled - 1
                                  ? "border-ink bg-ink"
                                  : k === filled - 1
                                    ? "border-ink bg-sun"
                                    : "border-ink/25"
                              }`}
                            />
                          ))}
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="md:border-l md:border-ink/15 md:pl-8">
                  <p className="text-sm font-bold text-ink/60">Big wins</p>
                  <ul className="mt-3 grid gap-3">
                    {report.wins.map((w) => (
                      <li key={w} className="flex items-start gap-2 font-bold">
                        <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 fill-green text-cream" />
                        {w}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 font-hand text-2xl leading-tight text-teal">“I didn’t know I could talk to strangers!”</p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Team ledger */}
          <Reveal delay={0.12}>
            <article className="flex h-full flex-col rounded-3xl bg-cream p-6 text-ink shadow-[0_30px_60px_rgb(0_0_0/0.35)] sm:p-8">
              <header className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">Team ledger</h3>
                  <p className="text-sm text-ink/60">Team Sunny Soaps, market day</p>
                </div>
                <Sample />
              </header>
              <dl className="mt-6">
                {report.ledger.map((r) => (
                  <div key={r.k} className="flex items-center justify-between border-b border-ink/15 py-4">
                    <dt className="font-semibold text-ink/75">{r.k}</dt>
                    <dd className={`font-display text-lg font-semibold ${r.sign === "−" ? "text-ink/60" : ""}`}>
                      {r.sign} {fmt(r.v)}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="relative mt-auto flex items-center justify-between rounded-2xl bg-ink px-5 py-5 text-cream">
                <div>
                  <p className="text-sm font-bold text-sage">Profit they keep</p>
                  <p className="font-display text-4xl font-bold text-sun">{fmt(report.profit)}</p>
                </div>
                <Coin className="size-14 text-xl" />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
