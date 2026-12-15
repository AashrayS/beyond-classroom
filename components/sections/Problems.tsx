import { ArrowDownRight } from "lucide-react";
import { problems } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="section">
      <div className="container-bc">
        <SectionTitle id="problems-title" title={problems.title} accent={problems.titleAccent} sub={problems.sub} />
        <Reveal>
          <ol className="grid gap-4 md:grid-cols-2 md:gap-5">
            {problems.items.map((p, i) => (
              <li
                key={p.problem}
                className="group flex gap-4 rounded-[1.75rem] bg-cream p-6 sm:p-7 md:gap-6 md:p-10"
              >
                <span className="w-8 shrink-0 font-display text-4xl font-bold leading-none md:w-10 md:text-5xl">{i + 1}</span>
                <div className="flex flex-col gap-4">
                <p className="font-display text-xl font-semibold leading-snug text-ink md:text-[1.4rem]">
                  {p.problem}
                </p>
                <p className="flex items-start gap-3 text-base leading-relaxed md:text-[1.05rem]">
                  <ArrowDownRight aria-hidden className="mt-1 size-6 shrink-0 text-green transition-transform duration-300 group-hover:rotate-[-45deg]" />
                  <span>
                    <span className="font-bold text-green">With us: </span>
                    {p.fix}
                  </span>
                </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
