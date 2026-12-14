import { marketDay } from "@/lib/content";
import { MorphPhoto } from "@/components/ui/MorphPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Real photos from the first wave (from the event report): proof it works. */
export function MarketDay() {
  const [first, ...rest] = marketDay.photos;
  const tilts = [1, -1, -0.5, 1];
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
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
          <Reveal>
            <MorphPhoto {...first} aspect="aspect-[16/11]" sizes="(min-width: 1024px) 40rem, 92vw" tilt={-1} />
          </Reveal>
          <div className="grid grid-cols-2 gap-6 lg:gap-8">
            {rest.map((p, i) => (
              <Reveal key={p.src} delay={0.08 * (i + 1)}>
                <MorphPhoto {...p} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 15rem, 45vw" tilt={tilts[i]} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
