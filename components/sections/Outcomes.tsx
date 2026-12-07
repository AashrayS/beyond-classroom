import { Hammer, Lightbulb, Megaphone, PiggyBank } from "lucide-react";
import { outcomes } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const look = {
  sage: { chip: "bg-sage text-ink", fill: "bg-sage/15", icon: "text-green", Icon: Lightbulb },
  green: { chip: "bg-green text-cream", fill: "bg-green/20", icon: "text-green", Icon: Hammer },
  sun: { chip: "bg-sun text-ink", fill: "bg-sun/15", icon: "text-sun-deep", Icon: Megaphone },
  cream: { chip: "bg-cream-2 text-ink border border-ink/30", fill: "bg-cream", icon: "text-ink", Icon: PiggyBank },
} as const;

export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="section">
      <div className="container-bc">
        <SectionTitle id="outcomes-title" title={outcomes.title} accent={outcomes.titleAccent} sub={outcomes.sub} />
        <ul className="grid gap-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {outcomes.items.map((o, i) => {
            const l = look[o.tone as keyof typeof look];
            return (
              <li key={o.word}>
                <Reveal delay={i * 0.1} className="flex flex-col items-center text-center">
                  <div className="group relative aspect-square w-[62%] max-w-48">
                    <div className={`absolute inset-0 rounded-full border-[3px] border-ink ${l.fill} transition-transform duration-500 ease-[var(--ease-hop)] group-hover:scale-105`} />
                    <span className="absolute inset-0 grid place-items-center">
                      <l.Icon aria-hidden strokeWidth={1.6} className={`size-[44%] ${l.icon} transition-transform duration-500 ease-[var(--ease-hop)] group-hover:-rotate-12`} />
                    </span>
                  </div>
                  <h3 className="mt-7 text-[2.6rem] font-bold">{o.word}</h3>
                  <p className="mt-2 max-w-[16rem] text-[1.02rem] text-ink/75">{o.line}</p>
                  <ul className="mt-5 grid gap-2 text-left">
                    {o.skills.map((s) => (
                      <li key={s} className="flex items-center gap-2.5 text-sm font-bold">
                        <span className={`size-5 rounded-md ${l.chip}`} aria-hidden />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 max-w-[17rem] border-t border-ink/20 pt-4 text-sm leading-relaxed text-ink/80">
                    <span className="font-bold text-green">Key takeaway: </span>
                    {o.takeaway}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
