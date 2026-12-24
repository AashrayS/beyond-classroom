import { why } from "@/lib/content";
import { OffsetPhoto } from "@/components/ui/OffsetPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const blocks = ["sun", "orange", "sage"] as const;

/** Why kids should meet business early: three things they practise, and one sourced number. */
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
        <Reveal>
          <figure className="relative ml-3 mt-20 md:ml-5 md:mt-28">
            <span aria-hidden className="absolute inset-0 -translate-x-3 translate-y-3 border-2 border-teal md:-translate-x-5 md:translate-y-5" />
            <div className="relative flex flex-col gap-x-12 gap-y-4 bg-teal p-8 text-white sm:flex-row sm:items-center md:p-14">
              <p className="shrink-0 whitespace-nowrap font-display text-[clamp(4rem,8vw,7rem)] font-extrabold leading-none tracking-[-0.04em] text-sun">{why.stat.n}</p>
              <div>
                <blockquote className="max-w-xl font-display text-xl font-semibold leading-snug md:text-[1.7rem]">{why.stat.label}</blockquote>
                <figcaption className="mt-4 text-sm text-white/85">
                  Source:{" "}
                  <a href={why.stat.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                    {why.stat.source}
                  </a>
                </figcaption>
              </div>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
