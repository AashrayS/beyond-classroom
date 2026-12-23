import { outcomes } from "@/lib/content";
import { OutcomeArt } from "@/components/ui/OutcomeArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Four things kids take away, each under a flat graphic panel. */
export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="section">
      <div className="container-bc">
        <SectionTitle id="outcomes-title" title={outcomes.title} accent={outcomes.titleAccent} sub={outcomes.sub} center />
        <ul className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.items.map((o, i) => (
            <li key={o.word}>
              <Reveal delay={i * 0.08}>
                <div className="relative mr-3 mt-3">
                  <span aria-hidden className="absolute inset-0 -translate-y-3 translate-x-3 border border-ink" />
                  <OutcomeArt i={i} />
                </div>
                <h3 className="mt-8 text-[1.75rem] font-bold">{o.word}</h3>
                <p className="mt-3 font-semibold leading-snug">{o.line}</p>
                <p className="mt-3 leading-relaxed text-ink/75">{o.takeaway}</p>
                <p className="mt-4 text-[0.95rem] font-bold leading-snug text-green">{o.skills.join(" · ")}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
