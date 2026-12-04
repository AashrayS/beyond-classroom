import { about } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const tints = ["bg-sage/40", "bg-sun/40", "bg-green/30", "bg-cream-2"];

export function About() {
  const [lead, ...rest] = about.team;
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-bc grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        {/* Team board mock-up */}
        <Reveal className="order-2 lg:order-1">
          <div className="rounded-3xl bg-cream p-3 text-ink shadow-[0_30px_60px_rgb(0_0_0/0.35)] sm:p-4">
            <div className="grid grid-cols-3 gap-3">
              {[lead, ...rest].map((m, i) => (
                <figure
                  key={m.name}
                  className={`relative overflow-hidden rounded-2xl ${tints[i]} ${
                    i === 0 ? "col-span-2 row-span-2 ring-[3px] ring-green" : "aspect-square"
                  }`}
                >
                  <Photo
                    src={m.image}
                    alt={`${m.name}, team ${m.role.toLowerCase()}`}
                    sizes="(min-width: 1024px) 20rem, 50vw"
                    fit="cover"
                    className="absolute inset-0"
                    fallback={
                      <span aria-hidden className={`absolute inset-0 grid place-items-center pb-6 font-display font-bold text-ink/20 ${
                          i === 0 ? "text-[clamp(2.5rem,6vw,5rem)]" : "text-[clamp(0.9rem,1.8vw,1.35rem)]"
                        }`}>
                        {m.role}
                      </span>
                    }
                  />
                  <figcaption className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-bold text-cream">
                    {m.name}
                    <span className="text-sun">· {m.role}</span>
                  </figcaption>
                </figure>
              ))}
              <div className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-sun p-2 text-center">
                <span className="font-display text-[clamp(1.4rem,3vw,2.2rem)] font-bold leading-none">✓</span>
                <span className="mt-1 font-display text-xs font-semibold sm:text-sm">Loan approved</span>
              </div>
              <div className="grid aspect-square place-items-center rounded-2xl bg-cream-2 text-center font-display text-xs font-semibold text-ink/60 sm:text-sm">
                +3 more
                <br />
                teams
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <p className="font-display text-base font-semibold">Team Sunny Soaps</p>
              <span className="flex items-center gap-1.5 rounded-full bg-green/15 px-3 py-1 text-xs font-bold text-teal">
                <span className="size-2 animate-pulse rounded-full bg-green" /> Open for business
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="mb-4 font-hand text-2xl text-sun">{about.eyebrow}</p>
          <h2 id="about-title" className="display-lg">
            {about.title}
            <br />
            <span className="text-sage">{about.titleAccent}</span>
          </h2>
          {about.body.map((p) => (
            <p key={p} className="lead mt-6">
              {p}
            </p>
          ))}
          <dl className="mt-10 border-t border-cream/20">
            {about.facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[7rem_1fr] border-b border-cream/20 py-4">
                <dt className="text-sm font-semibold text-cream/60">{f.k}</dt>
                <dd className="font-display text-lg font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
