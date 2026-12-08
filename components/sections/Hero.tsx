import Image from "next/image";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Full-screen hero: a real photo from Polygnan's Kids Business Fair fills the
 * first view (inset under the nav), with the headline and CTA laid over it.
 */
export function Hero() {
  return (
    <section id="top" className="relative h-svh min-h-[600px] px-2 pb-2 pt-20 sm:px-3 sm:pb-3">
      <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-teal sm:rounded-[2.25rem]">
        {/* Photo: top half on phones, right side on desktop, fading into the ink panel */}
        <div className="absolute inset-x-0 top-0 h-[55%] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[58%]">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover object-[50%_30%] md:object-[50%_55%]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-teal via-teal/20 to-transparent md:bg-gradient-to-r md:from-teal md:via-teal/10 md:to-transparent md:[background-size:45%_100%] md:bg-no-repeat" />
        </div>

        <div className="container-bc relative flex h-full flex-col justify-end pb-8 sm:pb-12 md:justify-center md:pb-0">
          <Reveal className="max-w-xl text-white md:pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage sm:text-sm">{hero.eyebrow}</p>
            <h1 className="mt-4 font-serif text-[clamp(3rem,min(6.6vw,12vh),6.5rem)] font-normal leading-[0.92] tracking-[-0.015em]">
              {hero.titleTop}
              <br />
              <em className="text-sun">{hero.titleEnd}</em>
            </h1>
            <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-white/85 sm:text-lg">{hero.sub}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button href="#waitlist" size="lg">
                Join the waitlist
              </Button>
              <a href="#how-it-works" className="text-sm font-bold text-white underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">
                How it works
              </a>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
