import Image from "next/image";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Squiggle } from "@/components/ui/Doodles";

/**
 * Exactly one screen tall on md+: the text block takes what it needs and the
 * real event photo fills the rest, so the photo is always in the first view.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-6 pt-24 md:!h-svh md:min-h-[600px] md:pb-8 md:pt-28">
      <div className="container-bc flex h-full flex-col">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-green sm:text-sm sm:tracking-[0.16em]">{hero.eyebrow}</p>
          <h1 className="mx-auto mt-4 text-[clamp(2.75rem,min(7vw,9.5vh),6rem)] font-bold leading-[0.95] tracking-[-0.025em]">
            {hero.titleTop}
            <br />
            <span className="relative inline-block text-green">
              {hero.titleEnd}
              <Squiggle className="pointer-events-none absolute left-0 top-[calc(100%-0.04em)] h-[0.13em] w-full text-sun" />
            </span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl md:mt-7">{hero.sub}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mt-7">
            <Button href="#waitlist" size="lg">
              Join the waitlist
            </Button>
            <a href="#how-it-works" className="text-sm font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
              How it works
            </a>
          </div>
        </Reveal>

        {/* Real photo from the last Kids Business Fair: fills the rest of the screen */}
        <figure className="relative mt-8 aspect-[4/3] min-h-[200px] overflow-hidden rounded-[2rem] border-[3px] border-ink bg-sage md:mt-10 md:aspect-auto md:flex-1">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(min-width: 1280px) 72rem, 94vw"
            className="object-cover object-[68%_45%] md:object-[50%_42%]"
          />
        </figure>
      </div>
    </section>
  );
}
