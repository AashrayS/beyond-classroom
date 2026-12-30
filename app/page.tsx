import { About } from "@/components/sections/About";
import { Days } from "@/components/sections/Days";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Why } from "@/components/sections/Why";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Founders } from "@/components/sections/Founders";
import { Hero } from "@/components/sections/Hero";
import { Learn } from "@/components/sections/Learn";
import { Nav } from "@/components/sections/Nav";
import { Statement } from "@/components/sections/Statement";
import { Impact } from "@/components/sections/Impact";
import { MobileCta } from "@/components/ui/MobileCta";
import { StructuredData } from "@/components/ui/StructuredData";
import { WaitlistDialog } from "@/components/ui/WaitlistDialog";
import { Waitlist } from "@/components/sections/Waitlist";

export default function Home() {
  return (
    <>
      <StructuredData />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sun focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Days />
        <Learn />
        <Statement />
        <Why />
        <Impact />
        <Gallery />
        <Testimonials />
        <Founders />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
      <MobileCta />
      <WaitlistDialog />
    </>
  );
}
