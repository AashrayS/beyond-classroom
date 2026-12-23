import { Reveal } from "./Reveal";

/** Big green headline. Left-aligned with a side note, or centred with the note underneath. */
export function SectionTitle({
  id,
  title,
  accent,
  sub,
  eyebrow,
  center = false,
}: {
  id?: string;
  title: string;
  accent?: string;
  sub?: string;
  eyebrow?: string;
  center?: boolean;
}) {
  return (
    <Reveal
      className={`mb-14 grid gap-6 md:mb-20 ${center ? "justify-items-center text-center" : "lg:grid-cols-[1.4fr_1fr] lg:items-end"}`}
    >
      <div>
        {eyebrow && <p className="mb-4 font-bold">{eyebrow}</p>}
        <h2 id={id} className="display-lg text-green">
          {title}
          {accent && (
            <>
              <br />
              {accent}
            </>
          )}
        </h2>
      </div>
      {sub && <p className={`lead max-w-md ${center ? "" : "lg:justify-self-end"}`}>{sub}</p>}
    </Reveal>
  );
}
