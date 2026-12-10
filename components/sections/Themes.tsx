import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { themes } from "@/lib/content";
import { buttonClass } from "@/components/ui/Button";
import { Framed } from "@/components/ui/Framed";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** The themes under Beyond Classroom: the first one featured. */
export function Themes() {
  const t = themes.featured;
  return (
    <section id="themes" aria-labelledby="themes-title" className="section">
      <div className="container-bc">
        <SectionTitle id="themes-title" eyebrow={themes.eyebrow} title={themes.title} accent={themes.titleAccent} sub={themes.sub} />
        <Reveal>
          <article className="grid overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-white lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0 p-4 sm:p-5">
              <Framed src={t.image} alt={t.imageAlt} aspect="aspect-[16/10] lg:aspect-auto lg:h-full" sizes="(min-width: 1024px) 40rem, 92vw" className="lg:h-full" />
            </div>
            <div className="flex min-w-0 flex-col p-7 pt-3 sm:p-10 sm:pt-5 lg:pl-6 lg:pt-10">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-green">
                <span className="size-2.5 rounded-full bg-green" />
                {t.status}
              </p>
              <h3 className="mt-4 text-[clamp(2rem,3.4vw,2.9rem)] font-extrabold leading-[1] tracking-[-0.03em]">{t.name}</h3>
              <p className="lead mt-5">{t.body}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link href={t.href} className={buttonClass("ink")}>
                  Explore the theme
                  <ArrowRight aria-hidden className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a href="#waitlist" className="text-sm font-bold underline decoration-sun decoration-2 underline-offset-4 hover:text-green">
                  Join the waitlist
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
