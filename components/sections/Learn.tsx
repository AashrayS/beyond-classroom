import { learn } from "@/lib/content";
import { OutcomeArt } from "@/components/ui/OutcomeArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Flat colour behind each panel, like the photos. No dark outlines: the user asked for none. */
const blocks = ["bg-orange", "bg-sun", "bg-sage", "bg-teal"];

/** What kids learn and take away: four themes. On phones the picture sits beside the heading to keep it short. */
export function Learn() {
  return (
    <section id="learn" aria-labelledby="learn-title" className="section">
      <div className="container-bc">
        <SectionTitle id="learn-title" title={learn.title} accent={learn.titleAccent} sub={learn.sub} center />
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-4">
          {learn.items.map((o, i) => (
            <li key={o.word}>
              <Reveal delay={i * 0.08}>
                <div className="flex items-center gap-7 sm:block">
                  <div className="relative mt-2 w-28 shrink-0 sm:mr-3 sm:mt-3 sm:w-auto">
                    <span aria-hidden className={`absolute inset-0 -translate-y-2 translate-x-2 sm:-translate-y-3 sm:translate-x-3 ${blocks[i]}`} />
                    <OutcomeArt i={i} />
                  </div>
                  <h3 className="text-[1.75rem] font-bold leading-tight sm:mt-8">{o.word}</h3>
                </div>
                <ul className="mt-5 space-y-2 font-semibold leading-snug sm:mt-4">
                  {o.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="mt-4 leading-relaxed text-ink/75">{o.takeaway}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
