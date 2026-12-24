import { founders } from "@/lib/content";
import { OffsetPhoto } from "@/components/ui/OffsetPhoto";
import { Reveal } from "@/components/ui/Reveal";

/** The two people behind the programme: why they started it, and who they are. */
export function Founders() {
  return (
    <section id="founders" aria-labelledby="founders-title" className="section">
      <div className="container-bc grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
        <Reveal>
          <h2 id="founders-title" className="display-lg text-green">
            {founders.title}
            <br />
            {founders.titleAccent}
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed">
            {founders.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2">
            {founders.people.map((p) => (
              <li key={p.name}>
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="mt-1 font-semibold text-green">{p.role}</p>
                <p className="mt-3 leading-relaxed text-ink/75">{p.bio}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <OffsetPhoto src={founders.image} alt={founders.imageAlt} block="sun" aspect="aspect-[14/15]" objectPosition="50% 0%" sizes="(min-width: 1024px) 32rem, 90vw" className="mr-3 md:mr-5" />
        </Reveal>
      </div>
    </section>
  );
}
