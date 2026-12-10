import { outcomes as homeOutcomes } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SkillDeck } from "@/components/ui/SkillDeck";

export function Outcomes({ data: outcomes = homeOutcomes }: { data?: typeof homeOutcomes }) {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="section overflow-x-clip">
      <div className="container-bc">
        <SectionTitle id="outcomes-title" title={outcomes.title} accent={outcomes.titleAccent} sub={outcomes.sub} />
        <SkillDeck items={outcomes.items} />
      </div>
    </section>
  );
}
