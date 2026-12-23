import Image from "next/image";

const blocks = { cream: "bg-cream", orange: "bg-orange", sun: "bg-sun", sage: "bg-sage", teal: "bg-teal" } as const;

/** A real photo with a flat colour block sitting behind it. A light teal wash ties the photos to the palette. */
export function OffsetPhoto({
  src,
  alt,
  block = "cream",
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 45vw, 90vw",
  priority = false,
  objectPosition = "center",
  className = "",
}: {
  src: string;
  alt: string;
  block?: keyof typeof blocks;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
  className?: string;
}) {
  return (
    <figure className={`relative ${className}`}>
      <span aria-hidden className={`absolute inset-0 translate-x-3 translate-y-3 md:translate-x-5 md:translate-y-5 ${blocks[block]}`} />
      <div className={`relative overflow-hidden ${aspect}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition }} />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-teal/50 via-teal/5 to-transparent mix-blend-multiply" />
      </div>
    </figure>
  );
}
