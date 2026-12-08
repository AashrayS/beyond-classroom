import { fact } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FactBand() {
  return (
    <section aria-labelledby="fact-title" className="relative bg-sun text-ink">
      <div className="container-bc grid gap-10 py-16 md:py-20 lg:grid-cols-[1.45fr_1fr] lg:items-center">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-ink/70">In the age of AI</p>
          <h2 id="fact-title" className="mt-2 text-[clamp(2rem,3.9vw,3.25rem)] font-bold">
            {fact.title}
            <br />
            <span className="text-teal">{fact.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/80">{fact.body}</p>
          <Button href="#waitlist" variant="ink" className="mt-8">
            Join the waitlist
          </Button>
        </Reveal>
        <Reveal delay={0.15}>
          <figure className="rotate-[2deg] rounded-3xl border-[3px] border-ink bg-cream p-8 shadow-[8px_8px_0_0_#0d262c] md:p-10">
            <p className="font-display text-[clamp(4.5rem,9vw,7.5rem)] font-bold leading-none text-green">{fact.stat}</p>
            <blockquote className="mt-3 font-display text-2xl font-semibold leading-snug">{fact.statLabel}</blockquote>
            <figcaption className="mt-5 text-sm font-semibold text-ink/60">
              Source:{" "}
              <a href={fact.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                {fact.source}
              </a>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
