import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const tones = ["bg-teal text-white", "bg-sun text-ink", "bg-sage text-ink"];

/** Named quotes from parents and kids, or "coming soon" cards until lib/content.ts has real ones. */
export function Testimonials() {
  const { items, comingSoon } = testimonials;
  const real = items.length > 0;
  const cards = real
    ? items.map((t) => ({ text: `“${t.quote}”`, name: t.name, role: t.role }))
    : comingSoon.items.map((text) => ({ text, name: comingSoon.label, role: "" }));
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="container-bc">
        <SectionTitle id="testimonials-title" title={testimonials.title} accent={testimonials.titleAccent} sub={real ? undefined : comingSoon.sub} />
        <Reveal>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {cards.map((c, i) => {
              const Text = real ? "blockquote" : "p";
              const wide = cards.length % 2 === 1 && i === cards.length - 1;
              return (
                <li key={c.text} className={`${tones[i % tones.length]} ${i % 3 === 1 ? "lg:translate-y-10" : ""} ${wide ? "md:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="flex h-full flex-col p-8 md:p-10">
                    <Text className="font-display text-xl font-semibold leading-snug md:text-2xl">{c.text}</Text>
                    <p className="mt-auto pt-10">
                      <span className="font-bold">{c.name}</span>
                      {c.role && <span className="block text-sm">{c.role}</span>}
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
