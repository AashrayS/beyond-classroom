import { org } from "@/lib/content";
import { MorphPhoto } from "@/components/ui/MorphPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const tilt = [-1, 1.5, -0.5];

/** The organisation behind the programme: Polygnan and its wider work with kids. */
export function Org() {
  return (
    <section id="polygnan" aria-labelledby="org-title" className="section">
      <div className="container-bc">
        <SectionTitle id="org-title" eyebrow={org.eyebrow} title={org.title} accent={org.titleAccent} sub={org.body} />
        <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-[1.7fr_1fr_1fr] lg:items-center">
          {org.photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.1} className={i === 0 ? "col-span-2 lg:col-span-1" : ""}>
              <MorphPhoto
                {...p}
                aspect={i === 0 ? "aspect-[16/10]" : "aspect-square"}
                objectPosition={i === 2 ? "50% 5%" : "center"}
                sizes={i === 0 ? "(min-width: 1024px) 36rem, 92vw" : "(min-width: 1024px) 20rem, 46vw"}
                tilt={tilt[i]}
              />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mx-auto mt-14 max-w-3xl md:mt-20 text-center font-display text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-tight">
            “{org.tagline.replace(/\.$/, "")}<span className="text-green">.</span>”
          </p>
          <p className="mt-3 text-center text-sm font-bold uppercase tracking-[0.18em] text-ink/55">Polygnan’s mission</p>
        </Reveal>
      </div>
    </section>
  );
}
