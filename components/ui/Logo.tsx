/** Mark: a chalk square (the classroom) with a sun dot breaking out of it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Beyond Classroom, back to top">
      <span className="relative block size-9 rounded-[6px] border-[3px] border-cream">
        <span className="absolute -right-2 -top-2 size-4 rounded-full bg-sun transition-transform duration-300 ease-[var(--ease-hop)] group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
      <span className="whitespace-nowrap font-display text-xl font-semibold leading-none tracking-tight">
        beyond <span className="text-sage">classroom</span>
      </span>
    </a>
  );
}
