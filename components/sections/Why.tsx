import { why } from "@/lib/content";
import { OffsetPhoto } from "@/components/ui/OffsetPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const blocks = ["sun", "orange", "sage"] as const;

/** Why kids should meet business early: three things they practise. */
export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="section">
      <div className="container-bc">
        <SectionTitle id="why-title" title={why.title} accent={why.titleAccent} sub={why.sub} />
        <ul className="grid gap-x-14 gap-y-16 md:grid-cols-3">
          {why.items.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 0.08}>
                <OffsetPhoto src={w.image} alt={w.alt} block={blocks[i]} objectPosition={w.position} sizes="(min-width: 768px) 24rem, 90vw" className="mr-3 md:mr-5" />
                <h3 className="mt-12 text-2xl font-bold">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{w.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
