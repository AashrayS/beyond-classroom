import Image from "next/image";

/** Camp mark (chalk square with a sun dot breaking out) plus the Polygnan logo as the parent brand. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Beyond Classroom by Polygnan, back to top">
      <span className="relative block size-9 shrink-0 rounded-[6px] border-[3px] border-ink">
        <span className="absolute -right-2 -top-2 size-4 rounded-full bg-sun transition-transform duration-300 ease-[var(--ease-hop)] group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
      <span className="flex flex-col leading-none sm:flex-row sm:items-center sm:gap-3">
        <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight">
          beyond <span className="text-green">classroom</span>
        </span>
        <span className="mt-1 flex items-center gap-1.5 sm:mt-0 sm:border-l sm:border-ink/20 sm:pl-3">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-ink/55">by</span>
          <Image src="/images/polygnan-logo.png" alt="" width={600} height={215} className="h-5 w-auto sm:h-8" />
        </span>
      </span>
    </a>
  );
}
