import { learn } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** The curriculum in four plain lists on a teal band. */
export function Learn() {
  return (
    <section id="learn" aria-labelledby="learn-title" className="section bg-teal text-white">
      <div className="container-bc grid gap-x-16 gap-y-16 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 id="learn-title" className="display-lg">
            {learn.title}
            <br />
            {learn.titleAccent}
          </h2>
          <p className="mt-6 max-w-xs text-lg leading-relaxed text-white/85">{learn.sub}</p>
        </Reveal>
        <div className="grid gap-x-14 gap-y-14 sm:grid-cols-2 md:gap-y-16">
          {learn.groups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.08}>
              <h3 className="text-2xl font-bold text-sun md:text-[1.75rem]">{g.name}</h3>
              <ul className="mt-5 space-y-3 text-lg leading-snug">
                {g.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
