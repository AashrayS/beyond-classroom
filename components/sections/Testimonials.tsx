import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Named quotes from parents and kids. Renders nothing until lib/content.ts has some. */
export function Testimonials() {
  if (testimonials.items.length === 0) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="container-bc">
        <SectionTitle id="testimonials-title" title={testimonials.title} accent={testimonials.titleAccent} />
        <Reveal>
          <ul className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            {testimonials.items.map((t) => (
              <li key={t.quote}>
                <figure>
                  <blockquote className="font-display text-xl font-semibold leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="mt-4">
                    <span className="font-bold">{t.name}</span>
                    <span className="block text-sm text-ink/65">{t.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
