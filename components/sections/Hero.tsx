import Image from "next/image";
import { hero, impact } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** A real photo card that breaks out of the hero panel's edge. */
function PhotoCard({ src, alt, className, sizes }: { src: string; alt: string; className: string; sizes: string }) {
  return (
    <figure className={`overflow-hidden rounded-2xl border-[3px] border-ink bg-sage ${className}`}>
      <Image src={src} alt={alt} fill priority sizes={sizes} className="object-cover" />
    </figure>
  );
}

/** Links to the article when we have a link that works for everyone; otherwise just the logo. */
function PressLogo({ outlet, logo, url }: { outlet: string; logo: { src: string; w: number; h: number }; url: string }) {
  const img = <Image src={logo.src} alt={outlet} width={logo.w} height={logo.h} className={logo.w / logo.h > 3 ? "h-5 w-auto" : "h-7 w-auto"} />;
  if (!url) return img;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${outlet} (opens in a new tab)`} className="rounded-md opacity-85 transition-opacity hover:opacity-100">
      {img}
    </a>
  );
}

/**
 * Poster-style hero: a white grid panel with a big centred headline, real
 * fair photos breaking out of both sides, and a ribbon of outcomes across it.
 */
export function Hero() {
  const words = [...hero.ribbon, ...hero.ribbon];
  return (
    <section id="top" className="relative min-h-svh overflow-x-clip pb-4 pt-20 sm:pb-6 md:h-svh md:min-h-[600px]">
      <div className="container-bc md:h-full">
        <div
          className="relative flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center rounded-[2rem] border-[3px] border-ink px-5 pb-8 pt-8 text-center sm:rounded-[2.5rem] md:h-full md:min-h-0 md:pb-32"
          style={{
            backgroundImage:
              "linear-gradient(rgb(143 188 148 / 0.28) 1px, transparent 1px), linear-gradient(90deg, rgb(143 188 148 / 0.28) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            backgroundPosition: "center",
          }}
        >
          {/* Real photos: a pair above the text on phones, breaking out of the sides on desktop */}
          <div className="mb-6 flex justify-center gap-3 md:mb-8 lg:mb-0">
            <PhotoCard
              src={hero.sideImage}
              alt={hero.sideImageAlt}
              sizes="(min-width: 768px) 14rem, 8rem"
              className="relative aspect-[4/5] w-32 -rotate-6 md:w-40 lg:absolute lg:-left-10 lg:top-[10%] lg:w-[clamp(10rem,14.5vw,14rem)] [&_img]:object-[12%_50%]"
            />
            <PhotoCard
              src={hero.image}
              alt={hero.imageAlt}
              sizes="(min-width: 768px) 14rem, 8rem"
              className="relative aspect-[4/5] w-32 rotate-6 md:w-40 lg:absolute lg:-right-10 lg:bottom-[24%] lg:w-[clamp(10rem,14.5vw,14rem)] [&_img]:object-[50%_40%]"
            />
          </div>

          <Reveal className="relative max-w-4xl">
            <p className="text-sm font-bold text-green sm:text-base">{hero.eyebrow}</p>
            <h1 className="mt-4 text-[clamp(2.6rem,min(6.6vw,11vh),5.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              {hero.titleTop}
              <br />
              <span className="text-green">{hero.titleEnd}</span>
            </h1>
            <p className="lead mx-auto mt-5 max-w-lg">{hero.sub}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              <Button href="#waitlist" size="lg">
                Join the waitlist
              </Button>
              <a href="#how-it-works" className="text-sm font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
                How it works
              </a>
            </div>
            <p className="mt-6 text-sm font-semibold text-ink/70">{hero.proof}</p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <span className="text-sm text-ink/60">Featured in</span>
              {impact.press.map((p) => (
                <PressLogo key={p.outlet} {...p} />
              ))}
            </div>
          </Reveal>

          {/* Outcome ribbon crossing the panel */}
          <div aria-hidden className="relative z-10 mt-10 w-[106vw] shrink-0 -rotate-2 overflow-hidden border-y-[3px] border-ink bg-green py-3 md:absolute md:bottom-10 md:left-1/2 md:mt-0 md:-translate-x-1/2">
            <div className="marquee flex w-max">
              {words.map((w, i) => (
                <span key={i} className="flex items-center gap-6 pr-6 font-display text-base font-bold text-white sm:text-lg">
                  {w}
                  <span className="size-2 rounded-full bg-sun" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
