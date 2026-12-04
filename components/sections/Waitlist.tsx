import { Check } from "lucide-react";
import { camp, waitlist } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { Stall } from "@/components/ui/Doodles";

export function Waitlist() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="section">
      <div className="container-bc">
        <Reveal>
          {/* Two boxes on top, then the half-circle "home" of the hopscotch */}
          <div className="grid border-[3px] border-cream md:grid-cols-2">
            <div className="relative flex min-h-72 flex-col justify-between overflow-hidden p-8 md:p-10">
              <div className="relative z-10 max-w-[15rem]">
                <h3 className="text-4xl font-bold">For your child</h3>
                <p className="mt-3 text-cream/75">Five days that feel like a game, and end with profit they earned.</p>
              </div>
              <Photo
                src="/images/waitlist-kid.png"
                alt="A proud child holding a cash box at market day"
                sizes="(min-width: 768px) 18rem, 50vw"
                className="absolute bottom-0 right-2 h-[92%] w-1/2"
                fallback={<Stall className="absolute -bottom-6 right-0 w-1/2 max-w-60 opacity-90" />}
              />
            </div>
            <div className="border-t-[3px] border-cream p-8 md:border-l-[3px] md:border-t-0 md:p-10">
              <h3 className="text-4xl font-bold">For you</h3>
              <ul className="mt-5 grid gap-3">
                {waitlist.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[1.05rem]">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sun text-ink">
                      <Check aria-hidden className="size-4" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="-mt-[3px] rounded-b-[2.5rem] border-[3px] border-t-0 border-cream px-5 pb-16 pt-14 text-center sm:px-10 md:rounded-b-[50%_22%] md:pb-32">
            <p className="font-hand text-2xl text-sun">{camp.datesNote}</p>
            <h2 id="waitlist-title" className="display-lg mt-2">
              {waitlist.title} <span className="text-sun">{waitlist.titleAccent}</span>
            </h2>
            <p className="lead mx-auto mt-5 max-w-xl">{waitlist.sub}</p>
            <div className="relative mt-12">
              <WaitlistForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
