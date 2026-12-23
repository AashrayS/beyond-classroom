import { about } from "@/lib/content";
import { Framed } from "@/components/ui/Framed";
import { Reveal } from "@/components/ui/Reveal";

/** The plain answer to "what is this?": who, what, how and the outcome. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-bc grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <Framed src={about.image} alt={about.imageAlt} aspect="aspect-[3/2]" objectPosition="50% 40%" />
        </Reveal>
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="mb-4 font-bold text-green">{about.eyebrow}</p>
          <h2 id="about-title" className="display-lg">
            {about.title}
            <br />
            <span className="text-green">{about.titleAccent}</span>
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {about.facts.map((f) => (
              <div key={f.k}>
                <dt className="font-display text-xl font-bold">{f.k}</dt>
                <dd className="mt-2 leading-relaxed text-ink/75">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
