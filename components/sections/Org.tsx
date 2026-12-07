import Image from "next/image";
import { org } from "@/lib/content";
import { Framed } from "@/components/ui/Framed";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const tilt = ["-rotate-1", "rotate-[1.5deg]", "-rotate-[0.5deg]"];
const tones = ["cream", "sage", "sun"] as const;

/** Who runs the camp: Polygnan and its wider work with kids. */
export function Org() {
  return (
    <section id="polygnan" aria-labelledby="org-title" className="section">
      <div className="container-bc">
        <SectionTitle id="org-title" eyebrow={org.eyebrow} title={org.title} accent={org.titleAccent} sub={org.body} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_0.8fr] lg:items-start">
          {org.photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.1} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <Framed
                src={p.src}
                alt={p.alt}
                caption={p.caption}
                tone={tones[i]}
                aspect={i === 0 ? "aspect-[16/9]" : "aspect-[3/4]"}
                objectPosition={i === 2 ? "50% 5%" : "center"}
                sizes={i === 0 ? "(min-width: 1024px) 36rem, 92vw" : "(min-width: 1024px) 20rem, 46vw"}
                className={tilt[i]}
              />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Image src="/images/polygnan-logo.png" alt="Polygnan" width={600} height={215} className="mx-auto mt-20 h-16 w-auto sm:h-20" />
          <p className="mx-auto mt-8 max-w-3xl text-center font-display text-[clamp(1.5rem,3vw,2.3rem)] font-semibold leading-tight">
            “{org.tagline.replace(/\.$/, "")}<span className="text-green">.</span>”
          </p>
          <p className="mt-3 text-center text-sm font-bold uppercase tracking-[0.18em] text-ink/55">Polygnan’s mission</p>
        </Reveal>
      </div>
    </section>
  );
}
