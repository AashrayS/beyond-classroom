import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const tones = ["bg-teal text-white", "bg-sun text-ink", "bg-sage text-ink"];

/** Samples are for judging the layout on a developer's computer. They must never reach the live site. */
const showSamples = process.env.SHOW_SAMPLE_TESTIMONIALS === "1" && !process.env.VERCEL;

/** Named quotes from parents and kids. Renders nothing on the live site until lib/content.ts has real ones. */
export function Testimonials() {
  const real = testimonials.items.length > 0;
  if (!real && !showSamples) return null;
  const items = real ? testimonials.items : testimonials.samples;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="container-bc">
        <SectionTitle
          id="testimonials-title"
          title={testimonials.title}
          accent={testimonials.titleAccent}
          sub={real ? undefined : "Sample layout. Not shown on the live site."}
        />
        <Reveal>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {items.map((t, i) => (
              <li key={t.quote} className={`${tones[i % tones.length]} ${i % 3 === 1 ? "lg:translate-y-10" : ""} ${items.length % 2 && i === items.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}>
                <figure className="flex h-full flex-col p-8 md:p-10">
                  <blockquote className="font-display text-xl font-semibold leading-snug md:text-2xl">“{t.quote}”</blockquote>
                  <figcaption className="mt-auto pt-10">
                    <span className="font-bold">{t.name}</span>
                    <span className="block text-sm">{t.role}</span>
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
