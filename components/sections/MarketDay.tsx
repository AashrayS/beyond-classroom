import { marketDay } from "@/lib/content";
import { MorphPhoto } from "@/components/ui/MorphPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Real photos from the first wave: proof it works. */
export function MarketDay() {
  const tilts = [-1, 1, -0.5, 1, 1, -1, 0.5, -1];
  return (
    <section id="market-day" aria-labelledby="market-title" className="section bg-cream">
      <div className="container-bc">
        <SectionTitle
          id="market-title"
          eyebrow={marketDay.eyebrow}
          title={marketDay.title}
          accent={marketDay.titleAccent}
          sub={marketDay.sub}
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {marketDay.photos.map((p, i) => (
            <Reveal key={p.src} delay={0.05 * i}>
              <MorphPhoto {...p} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 18rem, 45vw" tilt={tilts[i]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
