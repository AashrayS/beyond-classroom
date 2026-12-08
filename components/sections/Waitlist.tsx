import { camp, waitlist } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistForm } from "@/components/ui/WaitlistForm";

export function Waitlist() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="section">
      <div className="container-bc grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green">{camp.datesNote}</p>
          <h2 id="waitlist-title" className="display-lg mt-4">
            {waitlist.title}
            <br />
            <span className="text-green">{waitlist.titleAccent}</span>
          </h2>
          <p className="lead mt-6 max-w-md">{waitlist.sub}</p>

          <p className="mt-10 text-sm font-bold uppercase tracking-[0.16em] text-ink/70">What you get</p>
          <ol className="mt-3 max-w-md">
            {waitlist.perks.map((p, i) => (
              <li key={p} className="flex items-baseline gap-5 border-t-2 border-ink/15 py-4 text-[1.05rem] last:border-b-2">
                <span aria-hidden className="w-6 shrink-0 font-display text-sm font-bold tabular-nums text-green">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          <div className="rounded-[1.75rem] border-[3px] border-ink bg-white px-5 py-7 sm:px-9 sm:py-9">
            <WaitlistForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
