import { days as homeDays } from "@/lib/content";
import { DayPath } from "@/components/ui/DayPath";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Days({ data: days = homeDays }: { data?: typeof homeDays }) {
  return (
    <section id="how-it-works" aria-labelledby="days-title" className="section">
      <div className="container-bc">
        <SectionTitle id="days-title" title={days.title} accent={days.titleAccent} sub={days.sub} />
        <DayPath items={days.items} countdown={days.countdown} />
      </div>
    </section>
  );
}
