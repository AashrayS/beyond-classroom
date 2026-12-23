import { gallery } from "@/lib/content";
import { MorphPhoto } from "@/components/ui/MorphPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Real photos from the first wave, in order: workshop, products, fair. */
export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-cream">
      <div className="container-bc">
        <SectionTitle id="gallery-title" title={gallery.title} accent={gallery.titleAccent} sub={gallery.sub} />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {gallery.photos.map((p, i) => (
            <Reveal key={p.src} delay={0.05 * (i % 4)}>
              <MorphPhoto {...p} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 18rem, 45vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
