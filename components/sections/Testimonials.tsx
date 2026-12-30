import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const tones = ["bg-teal text-white", "bg-sun text-ink", "bg-sage text-ink"];

/** Named quotes from parents and kids. Hidden until lib/content.ts has a real one. */
export function Testimonials() {
  const { items } = testimonials;
  if (!items.length) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="container-bc">
        <SectionTitle id="testimonials-title" title={testimonials.title} accent={testimonials.titleAccent} />
        <Reveal>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {items.map((t, i) => {
              const wide = items.length % 2 === 1 && i === items.length - 1;
              return (
                <li key={t.quote} className={`${tones[i % tones.length]} ${i % 3 === 1 ? "lg:translate-y-10" : ""} ${wide ? "md:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="flex h-full flex-col p-8 md:p-10">
                    <blockquote className="font-display text-xl font-semibold leading-snug md:text-2xl">“{t.quote}”</blockquote>
                    <p className="mt-auto pt-10">
                      <span className="font-bold">{t.name}</span>
                      <span className="block text-sm">{t.role}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
