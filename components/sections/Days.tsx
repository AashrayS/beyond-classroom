import { days } from "@/lib/content";
import { StallStory } from "@/components/ui/StallStory";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Days() {
  return (
    <section id="how-it-works" aria-labelledby="days-title" className="section">
      <div className="container-bc">
        <SectionTitle id="days-title" title={days.title} accent={days.titleAccent} sub={days.sub} />
        <StallStory />
      </div>
    </section>
  );
}
