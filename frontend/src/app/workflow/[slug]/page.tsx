import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight, ShieldCheck, Volume2 } from "lucide-react";
import RevealObserver from "@/components/fx/RevealObserver";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { categoryMeta, STAGES } from "@/components/workflow/meta";
import { GettingStarted } from "@/components/workflow/Overview";
import WorkflowJourney from "@/components/workflow/WorkflowJourney";
import { getCategory, getNiche, serviceCount, workflowNiches } from "@/content/workflow";
import { delay } from "@/lib/scroll";

type Params = PageProps<"/workflow/[slug]">["params"];

export function generateStaticParams() {
  return workflowNiches.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/workflow/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) return { title: "Workflow — Promovis Marketing" };
  return {
    title: `${niche.name} workflow — Promovis Marketing`,
    description: niche.intro,
  };
}

export default function NicheWorkflowPage({ params }: PageProps<"/workflow/[slug]">) {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-svh bg-ink" />}>
          <NicheWorkflow params={params} />
        </Suspense>
        <CTA />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}

async function NicheWorkflow({ params }: { params: Params }) {
  const { slug } = await params;
  const niche = getNiche(slug);
  if (!niche) notFound();
  const category = getCategory(niche.category)!;
  const { icon: CategoryIcon, accent } = categoryMeta(category.slug);
  const siblings = category.niches.filter((s) => s !== niche.slug).map((s) => getNiche(s)!);
  const stageKeys = [...niche.stages.map((s) => s.key), ...(niche.special.length ? (["special"] as const) : [])];
  const facts = [
    { value: String(niche.stages.length), label: "Stages" },
    { value: String(serviceCount(niche)), label: "Services" },
    { value: String(niche.special.length), label: "Industry extras" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-ink px-5 pb-20 pt-40 md:px-10 md:pb-28 md:pt-52">
        <div
          className="pointer-events-none absolute -right-[10vmax] -top-[10vmax] h-[55vmax] w-[55vmax] rounded-full opacity-25 blur-[150px]"
          style={{ background: accent }}
        />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.05]" />
        <div className="relative mx-auto max-w-[1440px]">
          <Link
            href="/workflow"
            className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All industries
          </Link>
          <p data-reveal="up" className="mt-10 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/55">
            <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: `${accent}22`, color: accent }}>
              <CategoryIcon className="h-4 w-4" />
            </span>
            {category.name}
          </p>
          <h1 data-reveal="up" style={delay(80)} className="mt-6 max-w-6xl text-[13vw] font-medium leading-[0.92] tracking-[-0.05em] md:text-[7.4vw]">
            {niche.name}
          </h1>
          <p data-reveal="up" style={delay(160)} className="mt-8 max-w-3xl text-lg leading-relaxed text-white/65 md:text-xl">
            {niche.intro}
          </p>

          {category.notes.map((note) => {
            const [label, ...rest] = note.split(":");
            return (
              <div
                key={note}
                data-reveal="up"
                style={delay(220)}
                className="mt-10 flex max-w-4xl gap-5 rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
              >
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0" style={{ color: accent }} />
                <p className="leading-relaxed text-white/70">
                  <strong className="font-medium text-white">{label}:</strong>
                  {rest.join(":")}
                </p>
              </div>
            );
          })}

          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
            {facts.map((f, i) => (
              <div key={f.label} data-reveal="up" style={delay(260 + i * 80)}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-5xl font-medium tracking-[-0.04em]">{f.value}</dd>
                <dd className="mt-1 text-sm text-white/50">{f.label}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal="up" style={delay(300)} className="mt-14 border-t border-white/10 pt-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">Your workflow at a glance</p>
            <ol className="mt-5 flex flex-wrap items-center gap-2">
              {stageKeys.map((k, i) => {
                const s = STAGES[k];
                const Icon = s.icon;
                return (
                  <li key={k} className="flex items-center gap-2">
                    <a
                      href={`#stage-${k}`}
                      className="flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-sm text-white/75 transition-colors hover:border-white/40 hover:text-white"
                    >
                      <Icon className="h-4 w-4" style={{ color: s.accent }} />
                      {s.short}
                    </a>
                    {i < stageKeys.length - 1 && <span className="text-white/25">→</span>}
                  </li>
                );
              })}
            </ol>
          </div>

          <a
            href="#workflow"
            className="group mt-12 inline-flex items-center gap-4 text-sm text-white/60 transition-colors hover:text-white"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
            <span>
              Scroll to start the workflow
              <span className="mt-1 flex items-center gap-1.5 text-xs text-white/40">
                <Volume2 className="h-3.5 w-3.5" /> Best with sound on
              </span>
            </span>
          </a>
        </div>
      </section>

      <WorkflowJourney key={niche.slug} niche={niche} />

      {siblings.length > 0 && (
        <section className="bg-ink px-5 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto max-w-[1440px] border-t border-white/10 pt-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">More in {category.name}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {siblings.map((s) => (
                <Link
                  key={s.slug}
                  href={`/workflow/${s.slug}`}
                  className="group flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-base text-white/75 transition-colors hover:border-white hover:bg-white hover:text-ink"
                >
                  {s.name}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <GettingStarted index="✦" />
    </>
  );
}
