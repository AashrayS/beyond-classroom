import { days } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Days() {
  return (
    <section id="how-it-works" aria-labelledby="days-title" className="section">
      <div className="container-bc">
        <SectionTitle id="days-title" title={days.title} accent={days.titleAccent} sub={days.sub} />
        <ol className="chalk grid lg:grid-cols-5">
          {days.items.map((d, i) => {
            const last = i === days.items.length - 1;
            return (
              <li
                key={d.day}
                className={`relative ${i > 0 ? "border-t-[3px] border-ink lg:border-l-[3px] lg:border-t-0" : ""} ${
                  last ? "bg-sun text-ink" : ""
                }`}
              >
                <Reveal delay={i * 0.08} className="flex h-full flex-col p-7 lg:p-6 xl:p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-7xl font-bold leading-none">{d.day}</span>
                  </div>
                  <p className={`mt-6 text-xs font-bold uppercase tracking-wider ${last ? "text-ink/60" : "text-green"}`}>Day {d.day}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{d.title}</h3>
                  <p className={`mt-3 text-[0.98rem] leading-relaxed ${last ? "text-ink/80" : "text-ink/75"}`}>{d.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5 pt-2 lg:mt-auto">
                    {d.tags.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${last ? "bg-ink text-cream" : "border border-ink/35 text-ink/85"}`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
