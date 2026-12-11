import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import RevealObserver from "@/components/fx/RevealObserver";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import NichePicker from "@/components/workflow/NichePicker";
import { GettingStarted, OneTeam, Pipeline } from "@/components/workflow/Overview";
import { serviceCount, workflowCategories, workflowNiches } from "@/content/workflow";
import { delay } from "@/lib/scroll";

export const metadata: Metadata = {
  title: "Workflow — Promovis Marketing",
  description:
    "Find your industry and see exactly which services Promovis uses for it: shoots, social media, ads, websites, automation and growth support.",
};

export default function WorkflowPage() {
  const niches = workflowNiches.map((n) => ({
    slug: n.slug,
    name: n.name,
    category: n.category,
    intro: n.intro,
    services: serviceCount(n),
  }));
  const categories = workflowCategories.map((c) => ({ slug: c.slug, name: c.name, count: c.niches.length }));
  const stats = [
    { value: String(categories.length), label: "Industry groups" },
    { value: String(niches.length), label: "Business types" },
    { value: "6", label: "Stages per workflow" },
    { value: "1", label: "Team, under one roof" },
  ];

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink px-5 pb-16 pt-44 md:px-10 md:pb-24 md:pt-56">
          <div className="pointer-events-none absolute -left-[10vmax] -top-[10vmax] h-[55vmax] w-[55vmax] rounded-full bg-brand/20 blur-[150px]" />
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.05]" />
          <div className="relative mx-auto max-w-[1440px]">
            <Eyebrow index="✦" label="Workflow" />
            <h1 className="mt-8 text-[15vw] font-medium leading-[0.9] tracking-[-0.055em] md:text-[9vw]">
              <Lines
                lines={[
                  "Your industry,",
                  <>
                    your <em className="font-serif font-normal italic text-brand-light">workflow.</em>
                  </>,
                ]}
              />
            </h1>
            <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1.2fr_1fr] md:items-end">
              <p data-reveal="up" style={delay(150)} className="max-w-xl text-lg leading-relaxed text-white/60 md:text-xl">
                Every industry grows differently, so we don&rsquo;t sell one fixed package. Find your business below
                to see exactly which services we use for it, and what each one does for you.
              </p>
              <a
                data-reveal="up"
                style={delay(250)}
                href="#industries"
                className="group flex w-fit items-center gap-3 rounded-full border border-white/20 py-2 pl-6 pr-2 text-sm font-medium transition-colors hover:border-white hover:bg-white hover:text-ink md:justify-self-end"
              >
                Find your business
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:translate-y-0.5">
                  <ArrowDown className="h-4 w-4" />
                </span>
              </a>
            </div>
            <dl className="mt-16 grid grid-cols-2 border-t border-white/10 md:mt-24 md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal="up"
                  style={delay(i * 90)}
                  className={`py-8 ${i % 2 ? "pl-6" : "pr-6"} md:px-8 ${i > 0 ? "md:border-l md:border-white/10" : "md:pl-0"}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-5xl font-medium tracking-[-0.04em] md:text-6xl">{s.value}</dd>
                  <dd className="mt-2 text-sm text-white/50">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Pipeline />

        <div className="bg-ink px-5 pt-8 md:px-10">
          <div className="mx-auto max-w-[1440px]">
            <Eyebrow index="02" label="Find your business" />
            <h2 className="mt-6 text-[12vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[5.4vw]">
              <Lines
                lines={[
                  <>
                    Pick your <em className="font-serif font-normal italic text-brand-light">industry.</em>
                  </>,
                ]}
              />
            </h2>
            <p data-reveal="up" className="mb-12 mt-6 max-w-xl leading-relaxed text-white/55">
              Tap a business type to open its workflow, stage by stage. Turn your sound on for the full experience.
            </p>
          </div>
        </div>
        <NichePicker niches={niches} categories={categories} />

        <OneTeam />
        <GettingStarted />
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
