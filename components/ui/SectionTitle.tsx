import { Reveal } from "./Reveal";

/** Big two-line headline (second line in sage, like the reference) with an optional side note. */
export function SectionTitle({
  id,
  title,
  accent,
  sub,
  eyebrow,
}: {
  id?: string;
  title: string;
  accent?: string;
  sub?: string;
  eyebrow?: string;
}) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 lg:mb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        {eyebrow && (
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-green">{eyebrow}</p>
        )}
        <h2 id={id} className="display-lg">
          {title}
          {accent && (
            <>
              <br />
              <span className="text-green">{accent}</span>
            </>
          )}
        </h2>
      </div>
      {sub && <p className="lead max-w-md lg:justify-self-end">{sub}</p>}
    </Reveal>
  );
}
