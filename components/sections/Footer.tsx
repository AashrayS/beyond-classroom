import Image from "next/image";
import { camp, nav } from "@/lib/content";
import { BackToTop } from "@/components/ui/BackToTop";
import { Button } from "@/components/ui/Button";
import { Burst } from "@/components/ui/Decor";

const campLinks = [
  { label: "First wave report", href: "/report/founderlings-first-wave.pdf" },
  { label: "Privacy note", href: "/privacy" },
];

const linkClass = "font-semibold text-white/90 underline-offset-4 transition-colors hover:text-sun hover:underline";

/** Solid teal close: links either side, one last invitation in the middle. */
export function Footer() {
  return (
    <footer className="bg-teal text-white">
      <div className="container-bc grid gap-14 pb-28 pt-16 md:grid-cols-[1fr_1.4fr_1fr] md:pb-20 md:pt-24">
        <div>
          <a href="#top" aria-label="Founderlings by Polygnan, back to top" className="inline-block">
            <Image src="/brand/founderlings-reversed.svg" alt="" width={7033} height={1268} className="h-9 w-auto" />
          </a>
          <p className="mt-4 max-w-[16rem] leading-relaxed text-white/85">A business and entrepreneurship programme for kids, by Polygnan.</p>
        </div>

        <div className="order-first text-center md:order-none md:self-center">
          <p className="font-display text-3xl font-bold leading-tight md:text-4xl">Your child’s first business.</p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <Burst className="w-12 -rotate-90 text-orange" />
            <Button href="#waitlist">Join the waitlist</Button>
            <Burst className="w-12 rotate-90 text-orange" />
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 md:justify-self-end">
          <ul className="grid content-start gap-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={linkClass}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="grid content-start gap-3">
            {campLinks.map((n) => (
              <li key={n.label}>
                <a href={n.href} className={linkClass}>
                  {n.label}
                </a>
              </li>
            ))}
            {camp.whatsappUrl && (
              <li>
                <a href={camp.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </nav>
        <p className="text-sm text-white/75 md:col-span-3">© Polygnan. All rights reserved.</p>
      </div>
      <BackToTop />
    </footer>
  );
}
