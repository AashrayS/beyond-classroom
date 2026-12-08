import { CalendarDays, MapPin } from "lucide-react";
import { camp, hero, legend } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Hopscotch } from "@/components/ui/Hopscotch";
import { Framed } from "@/components/ui/Framed";
import { Reveal } from "@/components/ui/Reveal";
import { Squiggle } from "@/components/ui/Doodles";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 lg:pb-12 lg:pt-32">
      <div className="container-bc relative">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <h1 className="display-xl pb-[0.12em]">
              {hero.titleTop}
              <br />
              {hero.titleMid}{" "}
              <span className="relative inline-block text-green">
                {hero.titleEnd}
                <Squiggle className="pointer-events-none absolute left-0 top-[calc(100%-0.02em)] h-[0.14em] w-full text-sun" />
              </span>
            </h1>
            <p className="mt-8 font-display text-2xl font-medium text-ink/85">{hero.sub}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
              <li className="rounded-full border-2 border-ink/40 px-3 py-1.5">{camp.ages}</li>
              <li className="rounded-full border-2 border-ink/40 px-3 py-1.5">{camp.length}</li>
              <li className="flex items-center gap-1.5 rounded-full border-2 border-ink/40 px-3 py-1.5">
                <MapPin aria-hidden className="size-4 text-green" /> {camp.city}
              </li>
              <li className="flex items-center gap-1.5 rounded-full bg-sun px-3 py-1.5 text-ink">
                <CalendarDays aria-hidden className="size-4" /> {camp.datesNote}
              </li>
            </ul>
          </Reveal>

          {/* Real photo from the last Kids Business Fair */}
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-[25rem] lg:justify-self-end">
            <Framed
              src={hero.image}
              alt={hero.imageAlt}
              priority
              aspect="aspect-[4/4.3]"
              objectPosition="50% 45%"
              sizes="(min-width: 1024px) 25rem, 90vw"
              className="rotate-[2.5deg]"
            />
          </Reveal>
        </div>

        <p className="mt-10 max-w-xl text-[1.02rem] leading-relaxed text-ink/75 lg:hidden">{hero.promise}</p>

        {/* Path + action row */}
        <div className="mt-14 grid gap-12 lg:mt-28 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="overflow-x-auto pb-2 pt-16 lg:overflow-visible lg:pb-0 lg:pt-0">
            <div className="lg:pl-6 lg:pt-24">
              <Hopscotch />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink/80 lg:mt-14">
              {legend.map((l) => (
                <li key={l.label} className="flex items-center gap-2">
                  <span className={`size-3.5 rounded-[3px] ${l.color}`} /> {l.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pb-1">
            <p className="mb-8 hidden max-w-sm text-[1.02rem] leading-relaxed text-ink/75 lg:block">{hero.promise}</p>
            <Button href="#waitlist" size="lg">
              Join the waitlist
            </Button>
            <p className="mt-4 text-sm text-ink/70">
              Want to see the days first?{" "}
              <a href="#how-it-works" className="font-bold text-ink underline decoration-sun decoration-2 underline-offset-4">
                How it works
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
