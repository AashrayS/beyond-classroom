import Image from "next/image";

/** Founderlings logo with the Polygnan logo as the parent brand. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex shrink-0 items-center gap-3 ${className}`} aria-label="Founderlings by Polygnan, back to top">
      <Image src="/brand/founderlings.svg" alt="" width={7033} height={1268} className="h-8 w-auto max-w-none" />
      <span className="flex items-center gap-1.5 border-l border-ink/20 pl-3">
        <span className="hidden text-xs text-ink/60 sm:inline">by</span>
        <Image src="/images/polygnan-logo.png" alt="" width={600} height={215} className="h-5 w-auto max-w-none" />
      </span>
    </a>
  );
}
