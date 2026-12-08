import Image from "next/image";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Squiggle } from "@/components/ui/Doodles";

const facts = [
  { label: "Ages", value: "10–14" },
  { label: "Dates", value: "Soon", accent: true },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-12 pt-28 lg:pt-32">
      <div className="container-bc">
        <Reveal>
          <h1 className="mx-auto max-w-5xl text-center text-[clamp(2.75rem,6.6vw,5.75rem)] font-bold leading-[0.98]">
            {hero.titleTop} {hero.titleMid}{" "}
            <span className="relative inline-block text-green">
              {hero.titleEnd}
              <Squiggle className="pointer-events-none absolute left-0 top-[calc(100%-0.02em)] h-[0.14em] w-full text-sun" />
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-md">
            <p className="font-display text-xl font-semibold sm:text-2xl">{hero.sub}</p>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-ink/75">{hero.promise}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="#waitlist" size="lg">
                Join the waitlist
              </Button>
              <a href="#how-it-works" className="text-sm font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
                How it works
              </a>
            </div>
          </div>

          <dl className="flex gap-8 sm:gap-12 md:text-right">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-ink/70">{f.label}</dt>
                <dd className={`font-display text-4xl font-bold sm:text-5xl ${f.accent ? "text-green" : ""}`}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Real photo from the last Kids Business Fair: in view on first load, no reveal delay */}
        <figure className="relative mt-10 overflow-hidden rounded-[2rem] border-[3px] border-ink bg-sage md:mt-12">
          <div className="relative aspect-[4/3] sm:aspect-[16/8] lg:aspect-[21/8]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1280px) 72rem, 94vw"
              className="object-cover object-[68%_45%] sm:object-[50%_45%]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
