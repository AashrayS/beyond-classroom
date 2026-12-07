import Image from "next/image";

/** A real photo in a rounded, ink-outlined frame. */
export function Framed({
  src,
  alt,
  className = "",
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority = false,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-2xl border-[3px] border-ink bg-white ${className}`}>
      <div className={`relative ${aspect}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition }} />
      </div>
    </figure>
  );
}
