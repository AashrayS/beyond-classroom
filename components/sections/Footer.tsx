import { camp, nav } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-cream/15">
      <div className="container-bc flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-cream/65">
            A 5-day business camp for kids aged 10–14. Real money, real customers, real profit.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 font-semibold text-cream/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-sun">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#waitlist" className="text-sun hover:underline">
                Join the waitlist
              </a>
            </li>
          </ul>
        </nav>
        <div className="text-cream/70">
          <p className="font-bold text-cream">{camp.city}</p>
          <p className="mt-1">{camp.datesNote}</p>
          {camp.email && (
            <a href={`mailto:${camp.email}`} className="mt-1 block hover:text-sun">
              {camp.email}
            </a>
          )}
        </div>
      </div>
      <div className="container-bc border-t border-cream/10 py-6 text-sm text-cream/50">
        © Beyond Classroom
      </div>
    </footer>
  );
}
