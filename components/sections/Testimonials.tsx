import { camp, testimonials } from "@/lib/content";
import { InfiniteSlider } from "@/components/ui/InfiniteSlider";
import { SectionTitle } from "@/components/ui/SectionTitle";

const tones = ["bg-teal text-white", "bg-sun text-ink", "bg-sage text-ink"];

/** Quotes from parents and kids in a sliding row. Before launch it shows samples; after that, only real ones. */
export function Testimonials() {
  const showMock = !testimonials.items.length && camp.url.endsWith(".vercel.app");
  const items = showMock ? testimonials.mock : testimonials.items;
  if (!items.length) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="w-full min-w-0">
        <div className="container-bc">
          <SectionTitle id="testimonials-title" title={testimonials.title} accent={testimonials.titleAccent} center />
        </div>
        <InfiniteSlider
          items={items.map((t, i) => ({
            key: t.quote,
            node: (
              <figure className={`flex min-h-72 w-72 flex-col p-7 md:min-h-80 md:w-96 md:p-9 ${tones[i % tones.length]}`}>
                <blockquote className="font-display text-xl font-semibold leading-snug md:text-2xl">“{t.quote}”</blockquote>
                <figcaption className="mt-auto pt-8">
                  <span className="font-bold">{t.name}</span>
                  <span className="block text-sm">{t.role}</span>
                </figcaption>
              </figure>
            ),
          }))}
        />
      </div>
    </section>
  );
}
