import { marketDay } from "@/lib/content";
import { Framed } from "@/components/ui/Framed";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Real photos from Polygnan's last Kids Business Fair: proof the market day works. */
export function MarketDay() {
  const [first, second, third] = marketDay.photos;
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
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <Reveal>
            <Framed {...first} aspect="aspect-[16/10]" tone="sun" sizes="(min-width: 1024px) 44rem, 92vw" className="-rotate-1" />
          </Reveal>
          <div className="grid gap-8 lg:gap-10">
            <Reveal delay={0.1}>
              <Framed {...second} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 30rem, 92vw" className="rotate-1" />
            </Reveal>
            <Reveal delay={0.2}>
              <Framed {...third} aspect="aspect-[16/9]" tone="sage" objectPosition="50% 30%" sizes="(min-width: 1024px) 30rem, 92vw" className="-rotate-[0.5deg]" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
