import { about } from "@/lib/content";
import { Framed } from "@/components/ui/Framed";
import { Reveal } from "@/components/ui/Reveal";


export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-bc grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <Framed
            src={about.image}
            alt={about.imageAlt}
            caption={about.imageCaption}
            aspect="aspect-[3/2]"
            objectPosition="60% 40%"
            className="-rotate-[1.5deg]"
          />
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="mb-4 font-hand text-2xl text-green">{about.eyebrow}</p>
          <h2 id="about-title" className="display-lg">
            {about.title}
            <br />
            <span className="text-green">{about.titleAccent}</span>
          </h2>
          {about.body.map((p) => (
            <p key={p} className="lead mt-6">
              {p}
            </p>
          ))}
          <dl className="mt-10 border-t border-ink/20">
            {about.facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[7rem_1fr] border-b border-ink/20 py-4">
                <dt className="text-sm font-semibold text-ink/60">{f.k}</dt>
                <dd className="font-display text-lg font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
