import Image from "next/image";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Hopscotch } from "@/components/ui/Hopscotch";
import { Reveal } from "@/components/ui/Reveal";

const legend = [
  { label: "Team", swatch: "bg-sage" },
  { label: "Pitch", swatch: "bg-sun" },
  { label: "Build", swatch: "bg-green" },
  { label: "Up next", swatch: "border-2 border-ink bg-white" },
];

/**
 * Hopscotch hero: headline top-left, the path to market rising across the
 * screen, and real kids from Polygnan's Kids Business Fair standing at its end.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 md:h-svh md:min-h-[620px]">
      <div className="container-bc h-full">
        <div className="relative h-full pt-6 md:pt-[4vh]">
          <Reveal className="relative z-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-green sm:text-sm">{hero.eyebrow}</p>
            <h1 className="mt-3 text-[clamp(2.75rem,min(6.4vw,8.6vh),6.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              {hero.titleTop}
              <br />
              <span className="text-green">{hero.titleEnd}</span>
            </h1>
            <p className="mt-4 font-display text-lg font-medium text-ink/80 sm:text-xl">Kids run it. You watch them earn.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button href="#waitlist" size="lg">
                Join the waitlist
              </Button>
              <a href="#how-it-works" className="text-sm font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
                How it works
              </a>
            </div>
          </Reveal>

          {/* The path: in the flow on phones, rising across the bottom-left on desktop */}
          <div className="relative z-10 mt-20 md:absolute md:bottom-[calc(2.75rem+3vh)] md:left-2 md:mt-0">
            <Hopscotch />
          </div>

          <ul className="relative z-10 mt-8 flex flex-wrap gap-x-6 gap-y-2 pb-4 text-sm font-semibold text-ink/80 md:absolute md:bottom-6 md:left-0 md:mt-0 md:pb-0">
            {legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2">
                <span className={`size-3.5 rounded-[3px] ${l.swatch}`} /> {l.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Real kids from the fair, cut out and standing on the bottom edge */}
      <div className="relative mx-auto mt-4 aspect-[1181/820] w-[92%] max-w-md md:absolute md:bottom-0 md:right-[-1.5rem] md:mt-0 md:h-[min(60vh,38rem)] md:w-auto md:max-w-none lg:right-[2%]">
        <Image src={hero.team} alt={hero.teamAlt} fill priority sizes="(min-width: 768px) 55vw, 92vw" className="object-contain object-bottom" />
      </div>
    </section>
  );
}
