import { Check } from "lucide-react";
import { waitlist } from "@/lib/content";
import { Contact } from "@/components/ui/Contact";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistForm } from "@/components/ui/WaitlistForm";

export function Waitlist() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="section">
      <div className="container-bc grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="font-bold">{waitlist.eyebrow}</p>
          <h2 id="waitlist-title" className="display-lg mt-4 text-green">
            {waitlist.title}
            <br />
            {waitlist.titleAccent}
          </h2>
          <p className="lead mt-6 max-w-md">{waitlist.sub}</p>

          <ul className="mt-8 grid max-w-md gap-4">
            {waitlist.perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[1.05rem] font-semibold">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-orange" strokeWidth={3} />
                {p}
              </li>
            ))}
          </ul>
          <Contact before="Questions first? Write to us: " className="mt-8 max-w-md text-ink/75" linkClass="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:text-green" />
        </Reveal>

        <Reveal>
          <div className="relative mr-3 md:mr-5">
            <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 bg-orange md:translate-x-5 md:translate-y-5" />
            <div className="relative bg-cream px-5 py-7 sm:px-10 sm:py-11">
              <WaitlistForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
