import { About } from "@/components/sections/About";
import { Days } from "@/components/sections/Days";
import { FactBand } from "@/components/sections/FactBand";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Outcomes } from "@/components/sections/Outcomes";
import { Problems } from "@/components/sections/Problems";
import { MarketDay } from "@/components/sections/MarketDay";
import { Impact } from "@/components/sections/Impact";
import { Org } from "@/components/sections/Org";
import { Statement } from "@/components/sections/Statement";
import { MobileCta } from "@/components/ui/MobileCta";
import { WaitlistDialog } from "@/components/ui/WaitlistDialog";
import { Waitlist } from "@/components/sections/Waitlist";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <FactBand />
        <About />
        <Impact />
        <Problems />
        <Days />
        <MarketDay />
        <Outcomes />
        <Statement />
        <Org />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
      <MobileCta />
      <WaitlistDialog />
    </>
  );
}
