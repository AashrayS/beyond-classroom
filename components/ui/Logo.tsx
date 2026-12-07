/** Mark: a chalk square (the classroom) with a sun dot breaking out of it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Beyond Classroom by Polygnan, back to top">
      <span className="relative block size-9 rounded-[6px] border-[3px] border-ink">
        <span className="absolute -right-2 -top-2 size-4 rounded-full bg-sun transition-transform duration-300 ease-[var(--ease-hop)] group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight">
          beyond <span className="text-green">classroom</span>
        </span>
        <span className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-ink/55">by Polygnan</span>
      </span>
    </a>
  );
}
