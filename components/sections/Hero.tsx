import Image from "next/image";
import { hero, impact } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { LoopArrow, Speckle } from "@/components/ui/Decor";
import { OffsetPhoto } from "@/components/ui/OffsetPhoto";
import { Reveal } from "@/components/ui/Reveal";

/** Links to the article when we have a link that works for everyone; otherwise just the logo. */
function PressLogo({ outlet, logo, url }: { outlet: string; logo: { src: string; w: number; h: number }; url: string }) {
  const img = <Image src={logo.src} alt={outlet} width={logo.w} height={logo.h} className={logo.w / logo.h > 3 ? "h-4 w-auto sm:h-5" : "h-6 w-auto sm:h-7"} />;
  if (!url) return img;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${outlet} (opens in a new tab)`} className="opacity-85 transition-opacity hover:opacity-100">
      {img}
    </a>
  );
}

/** Cream hero: the promise on the left, real fair photos on the right, and a ribbon of what kids learn. */
export function Hero() {
  const words = [...hero.ribbon, ...hero.ribbon];
  return (
    <section id="top" className="relative overflow-x-clip bg-cream pt-24 md:pt-28">
      <div className="container-bc grid flex-1 items-center gap-16 pb-14 lg:grid-cols-[1.12fr_1fr] lg:gap-12 lg:pb-16">
        <Reveal className="relative">
          <p className="font-bold">{hero.eyebrow}</p>
          <h1 className="mt-5 text-[clamp(2.4rem,13vw,4.75rem)] lg:text-[min(5.7vw,12.5vh,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-green">
            {hero.titleTop}
            <br />
            {hero.titleEnd}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="#waitlist" size="lg">
              Join the waitlist
            </Button>
            <a href="#how-it-works" className="font-bold underline decoration-orange decoration-2 underline-offset-4 hover:text-green">
              How it works
            </a>
          </div>
          <p className="mt-9 font-semibold">{hero.proof}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5">
            <span className="text-sm text-ink/70">Featured in</span>
            {impact.press.map((p) => (
              <PressLogo key={p.outlet} {...p} />
            ))}
          </div>
          <LoopArrow className="pointer-events-none absolute -bottom-9 right-0 hidden w-24 text-sun-deep xl:block" />
        </Reveal>

        {/* Two real photos inside a thin, speckle-capped frame */}
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[24rem] lg:mr-6 lg:max-w-[min(27rem,56svh)]">
          <span aria-hidden className="absolute -left-4 -top-10 bottom-10 right-6 border border-ink lg:-left-8">
            <Speckle className="border-b border-ink" />
          </span>
          <OffsetPhoto src={hero.image} alt={hero.imageAlt} block="orange" aspect="aspect-[4/5]" objectPosition="50% 60%" sizes="(min-width: 1024px) 27rem, 24rem" priority />
          <OffsetPhoto
            src={hero.sideImage}
            alt={hero.sideImageAlt}
            block="sun"
            aspect="aspect-[4/3]"
            sizes="15rem"
            priority
            className="!absolute -bottom-10 -left-3 w-[46%] xl:-left-24 xl:w-[52%]"
          />
        </Reveal>
      </div>

      {/* What kids learn, running the full width */}
      <div aria-hidden className="mt-6 overflow-hidden bg-green py-4">
        <div className="marquee flex w-max">
          {words.map((w, i) => (
            <span key={i} className="flex items-center gap-7 pr-7 font-display text-lg font-bold text-white sm:text-xl">
              {w}
              <span className="size-2 bg-sun" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
