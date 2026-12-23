import { why } from "@/lib/content";
import { ProblemStory } from "@/components/ui/ProblemStory";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Why kids should meet business early: before/after scenes, then one sourced number. */
export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="section">
      <div className="container-bc">
        <SectionTitle id="why-title" eyebrow={why.eyebrow} title={why.title} accent={why.titleAccent} sub={why.sub} />
        <ProblemStory />
        <Reveal>
          <figure className="mt-20 flex flex-col gap-x-10 gap-y-4 rounded-[1.75rem] bg-sun p-8 sm:flex-row sm:items-center md:mt-28 md:p-12">
            <p className="font-display text-[clamp(4rem,8vw,6.5rem)] font-extrabold leading-none tracking-[-0.03em]">{why.stat.n}</p>
            <div>
              <blockquote className="max-w-xl font-display text-xl font-semibold leading-snug md:text-2xl">{why.stat.label}</blockquote>
              <figcaption className="mt-3 text-sm">
                Source:{" "}
                <a href={why.stat.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                  {why.stat.source}
                </a>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
