import Preloader from "@/components/fx/Preloader";
import RevealObserver from "@/components/fx/RevealObserver";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Insights from "@/components/sections/Insights";
import Manifesto from "@/components/sections/Manifesto";
import Marquee from "@/components/sections/Marquee";
import Navbar from "@/components/sections/Navbar";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Work />
        <Process />
        <Testimonials />
        <Insights />
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
