import Image from "next/image";
import Link from "next/link";

/** Brand mark (chalk square with a sun dot breaking out) plus the Polygnan logo as the parent brand. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/#top" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Beyond Classroom by Polygnan, home">
      <span className="relative block size-7 shrink-0 rounded-[5px] border-[2.5px] border-ink">
        <span className="absolute -right-1.5 -top-1.5 size-3 rounded-full bg-sun transition-transform duration-300 ease-[var(--ease-hop)] group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
      <span className="flex flex-col leading-none sm:flex-row sm:items-center sm:gap-2.5">
        <span className="whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-tight">
          beyond <span className="text-green">classroom</span>
        </span>
        <span className="mt-1 flex items-center gap-1.5 sm:mt-0 sm:border-l sm:border-ink/20 sm:pl-2.5">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink/55">by</span>
          <Image src="/images/polygnan-logo.png" alt="" width={600} height={215} className="h-4 w-auto sm:h-6" />
        </span>
      </span>
    </Link>
  );
}
