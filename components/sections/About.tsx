import { about } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Burst } from "@/components/ui/Decor";
import { OffsetPhoto } from "@/components/ui/OffsetPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** The plain answer to "what is this?": who, what, how and the outcome. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-bc">
        <SectionTitle id="about-title" title={about.title} accent={about.titleAccent} center />
        <div className="grid items-center gap-20 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <Reveal className="relative">
            <OffsetPhoto src={about.image} alt={about.imageAlt} aspect="aspect-[3/2]" objectPosition="50% 40%" />
            <Burst className="absolute -top-12 right-[12%] w-20 text-orange" />
            <Burst className="absolute -bottom-16 left-[14%] w-20 rotate-180 text-orange" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-6 text-lg leading-relaxed">
              {about.facts.map((f) => (
                <p key={f.k}>
                  <strong className="font-bold">{f.k}.</strong> {f.v}
                </p>
              ))}
            </div>
            <Button href="#waitlist" className="mt-9">
              Join the waitlist
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
