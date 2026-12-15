import { problems } from "@/lib/content";
import { ProblemStory } from "@/components/ui/ProblemStory";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="section">
      <div className="container-bc">
        <SectionTitle id="problems-title" title={problems.title} accent={problems.titleAccent} sub={problems.sub} />
        <ProblemStory />
      </div>
    </section>
  );
}
