import type { Metadata } from "next";
import { business } from "@/lib/content";
import { Days } from "@/components/sections/Days";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { MarketDay } from "@/components/sections/MarketDay";
import { Nav } from "@/components/sections/Nav";
import { Outcomes } from "@/components/sections/Outcomes";
import { Problems } from "@/components/sections/Problems";
import { Statement } from "@/components/sections/Statement";
import { Waitlist } from "@/components/sections/Waitlist";
import { MobileCta } from "@/components/ui/MobileCta";
import { WaitlistDialog } from "@/components/ui/WaitlistDialog";

export const metadata: Metadata = {
  title: "Business & Entrepreneurship | Beyond Classroom by Polygnan",
  description: `${business.hero.sub} Join the waitlist.`,
  openGraph: { title: "Business & Entrepreneurship | Beyond Classroom by Polygnan", description: business.hero.sub },
};

export default function BusinessPage() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav items={business.nav} />
      <main id="main">
        <Hero data={business.hero} />
        <Problems id="problems" data={business.problems} />
        <Days data={business.days} />
        <MarketDay />
        <Outcomes data={business.outcomes} />
        <Statement />
        <Faq data={business.faq} />
        <Waitlist />
      </main>
      <Footer items={business.nav} />
      <MobileCta />
      <WaitlistDialog />
    </>
  );
}
