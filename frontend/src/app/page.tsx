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
import { getHome } from "@/lib/cms";

export default async function Home() {
  const home = await getHome();

  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        {home.marqueeWords.length > 0 && <Marquee words={home.marqueeWords} />}
        <Manifesto text={home.manifesto} stats={home.stats} />
        {home.services.length > 0 && <Services services={home.services} />}
        {home.projects.length > 0 && <Work projects={home.projects} />}
        {home.processSteps.length > 0 && <Process steps={home.processSteps} />}
        {home.testimonials.length > 0 && <Testimonials items={home.testimonials} />}
        {home.posts.length > 0 && <Insights posts={home.posts} />}
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
