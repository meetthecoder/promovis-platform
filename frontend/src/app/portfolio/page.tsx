import type { Metadata } from "next";
import RevealObserver from "@/components/fx/RevealObserver";
import CaseStudy from "@/components/portfolio/CaseStudy";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { caseStudies } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Portfolio — Promovis Marketing",
  description:
    "Client case studies from Promovis Marketing, told step by step: strategy, identity, content, design and web.",
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <PortfolioHero />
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
