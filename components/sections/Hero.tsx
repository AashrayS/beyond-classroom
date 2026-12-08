import Image from "next/image";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Full-screen hero on white: message on the left, a tall real photo from
 * Polygnan's Kids Business Fair filling the right (on top on phones).
 */
export function Hero() {
  return (
    <section id="top" className="relative h-svh min-h-[600px] pb-4 pt-20 sm:pb-6">
      <div className="container-bc flex h-full flex-col gap-6 pt-2 md:grid md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12 md:pt-4 lg:gap-16">
        <Reveal className="order-2 md:order-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-green sm:text-sm">{hero.eyebrow}</p>
          <h1 className="mt-4 font-serif text-[clamp(3rem,min(6.4vw,12vh),6.5rem)] font-normal leading-[0.92] tracking-[-0.015em]">
            {hero.titleTop}
            <br />
            <em className="text-green">{hero.titleEnd}</em>
          </h1>
          <p className="lead mt-5 max-w-md">{hero.sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href="#waitlist" size="lg">
              Join the waitlist
            </Button>
            <a href="#how-it-works" className="text-sm font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
              How it works
            </a>
          </div>
        </Reveal>

        {/* Real photo: in view on first load, no reveal delay */}
        <figure className="relative order-1 min-h-0 flex-1 overflow-hidden rounded-[2rem] border-[3px] border-ink bg-sage md:order-2 md:h-full md:flex-none">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-[50%_35%] md:object-[50%_50%]"
          />
        </figure>
      </div>
    </section>
  );
}
