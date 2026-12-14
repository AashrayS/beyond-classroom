import { faq } from "@/lib/content";
import { FaqTabs } from "@/components/ui/FaqTabs";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-bc">
        <Reveal>
          <FaqTabs
            heading={
              <h2 id="faq-title" className="display-lg">
                {faq.title}
                <br />
                <span className="text-green">{faq.titleAccent}</span>
              </h2>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
