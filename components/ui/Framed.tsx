import Image from "next/image";

/** A real photo in an outlined "pop" card, with an optional caption strip underneath. */
export function Framed({
  src,
  alt,
  caption,
  className = "",
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority = false,
  objectPosition = "center",
  tone = "cream",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
  tone?: "cream" | "sun" | "sage";
}) {
  const bar = tone === "sun" ? "bg-sun" : tone === "sage" ? "bg-sage" : "bg-cream";
  return (
    <figure className={`card-pop overflow-hidden rounded-2xl bg-white ${className}`}>
      <div className={`relative ${aspect}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition }} />
      </div>
      {caption && (
        <figcaption className={`border-t-[3px] border-ink px-4 py-3 font-display text-[0.95rem] font-semibold ${bar}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
