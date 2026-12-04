import Image from "next/image";
import type { ReactNode } from "react";
import { hasImage } from "@/lib/images";

/**
 * Renders a photo from /public when it exists,
 * otherwise the given chalk doodle so the layout still looks finished.
 * fit="contain" is for cut-outs (anchored to the bottom), "cover" for framed photos.
 * fade softens the bottom edge where a cut-out is cropped.
 */
export function Photo({
  src,
  alt,
  fallback,
  className = "",
  sizes = "(min-width: 1024px) 30vw, 80vw",
  priority = false,
  fit = "contain",
  fade = false,
}: {
  src: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "contain" | "cover";
  fade?: boolean;
}) {
  if (!hasImage(src)) return <>{fallback}</>;
  return (
    <span
      className={`block ${/\babsolute\b/.test(className) ? "" : "relative"} ${
        fade ? "[mask-image:linear-gradient(to_bottom,black_82%,transparent)]" : ""
      } ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={fit === "cover" ? "object-cover object-top" : "object-contain object-bottom"}
      />
    </span>
  );
}
