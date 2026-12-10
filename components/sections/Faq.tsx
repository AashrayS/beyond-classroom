import { Plus } from "lucide-react";
import { faq as homeFaq } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Faq({ data: faq = homeFaq }: { data?: typeof homeFaq }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-bc">
        <SectionTitle id="faq-title" title={faq.title} accent={faq.titleAccent} />
        <Reveal>
          <div className="chalk">
            {faq.items.map((f, i) => (
              <details key={f.q} className={`group ${i > 0 ? "border-t-[3px] border-ink" : ""}`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-6 font-display text-xl font-semibold transition-colors hover:text-green sm:px-8 sm:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink transition-transform duration-300 group-open:rotate-45 group-open:border-sun group-open:bg-sun group-open:text-ink">
                    <Plus aria-hidden className="size-5" />
                  </span>
                </summary>
                <p className="lead max-w-3xl px-6 pb-7 sm:px-8">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
