import { gallery } from "@/lib/content";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Real photos from the first wave, in order: workshop, products, fair. */
export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section bg-cream">
      <div className="container-bc">
        <SectionTitle id="gallery-title" title={gallery.title} accent={gallery.titleAccent} sub={gallery.sub} />
        <PhotoGallery photos={gallery.photos} />
      </div>
    </section>
  );
}
