import { days } from "@/lib/content";
import { DayPath } from "@/components/ui/DayPath";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Days() {
  return (
    <section id="how-it-works" aria-labelledby="days-title" className="section overflow-clip">
      <div className="container-bc">
        <SectionTitle id="days-title" title={days.title} accent={days.titleAccent} sub={days.sub} />
        <DayPath />
      </div>
    </section>
  );
}
