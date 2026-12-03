import type { Metadata } from "next";
import RevealObserver from "@/components/fx/RevealObserver";
import CaseStudy from "@/components/portfolio/CaseStudy";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { getCaseStudies } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Portfolio — Promovis Marketing",
  description:
    "Client case studies from Promovis Marketing, told step by step: strategy, identity, content, design and web.",
};

export default async function PortfolioPage() {
  const caseStudies = await getCaseStudies();
  return (
    <>
      <Navbar />
      <main>
        <PortfolioHero caseStudies={caseStudies} />
        {caseStudies.map((study, i) => (
          <CaseStudy key={study.slug} study={study} index={i} />
        ))}
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
