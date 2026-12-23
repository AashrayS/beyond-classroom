import { Check } from "lucide-react";
import { waitlist } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistForm } from "@/components/ui/WaitlistForm";

export function Waitlist() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="section">
      <div className="container-bc grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="font-bold text-green">{waitlist.eyebrow}</p>
          <h2 id="waitlist-title" className="display-lg mt-4">
            {waitlist.title}
            <br />
            <span className="text-green">{waitlist.titleAccent}</span>
          </h2>
          <p className="lead mt-6 max-w-md">{waitlist.sub}</p>

          <ul className="mt-8 grid max-w-md gap-4">
            {waitlist.perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[1.05rem] font-semibold">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-green" strokeWidth={3} />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="rounded-[1.75rem] bg-cream px-5 py-7 sm:px-9 sm:py-9">
            <WaitlistForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
