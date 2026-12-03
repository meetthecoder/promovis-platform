import { ArrowDown } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import type { CaseStudy, Status } from "@/content/portfolio";
import { delay } from "@/lib/scroll";
import StatusPill from "./StatusPill";

const legend: { status: Status; text: string }[] = [
  { status: "Completed", text: "Delivered and handed over." },
  { status: "In progress", text: "Live, and still being refined." },
  { status: "Drafted", text: "Created and ready, awaiting sign-off or launch." },
];

export default function PortfolioHero({ caseStudies }: { caseStudies: CaseStudy[] }) {
  return (
    <section className="relative overflow-hidden bg-ink px-5 pb-28 pt-44 md:px-10 md:pb-36 md:pt-56">
      <div className="pointer-events-none absolute -right-[10vmax] -top-[10vmax] h-[55vmax] w-[55vmax] rounded-full bg-brand/20 blur-[150px]" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="relative mx-auto max-w-[1440px]">
        <Eyebrow index="✦" label="Portfolio" />
        <h1 className="mt-8 text-[15vw] font-medium leading-[0.9] tracking-[-0.055em] md:text-[9vw]">
          <Lines
            lines={[
              "Real work,",
              <>
                told as <em className="font-serif font-normal italic text-brand-light">journeys.</em>
              </>,
            ]}
          />
        </h1>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-[1.2fr_1fr] md:items-end">
          <p data-reveal="up" style={delay(150)} className="max-w-xl text-lg leading-relaxed text-white/60 md:text-xl">
            Each case study follows a client from the first conversation to what&rsquo;s live today, step by step,
            with an honest status on every piece of work.
          </p>
          <div data-reveal="up" style={delay(250)} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">How to read the status</p>
            <ul className="mt-5 space-y-3">
              {legend.map((l) => (
                <li key={l.status} className="flex items-center gap-4 text-sm text-white/65">
                  <span className="w-32 shrink-0">
                    <StatusPill status={l.status} tone="dark" />
                  </span>
                  {l.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 md:mt-32">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[11px] uppercase tracking-[0.28em] text-white/40">
            <span>Case studies</span>
            <span>{String(caseStudies.length).padStart(2, "0")}</span>
          </div>
          {caseStudies.map((cs, i) => (
            <a
              key={cs.slug}
              href={`#${cs.slug}`}
              data-cursor="Open"
              data-reveal="up"
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 overflow-hidden border-b border-white/10 py-8 md:grid-cols-[80px_1.6fr_1fr_1fr_auto] md:gap-8 md:py-10"
            >
              <span
                className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                style={{ background: cs.theme.accent }}
              />
              <span className="relative font-mono text-sm text-white/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative text-3xl font-medium tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 md:text-5xl">
                {cs.client}
              </span>
              <span className="relative hidden text-white/60 md:block">{cs.industry}</span>
              <span className="relative hidden text-white/60 md:block">{cs.location}</span>
              <span className="relative flex items-center gap-3">
                <span className="hidden gap-1 md:flex">
                  {cs.palette.map((c) => (
                    <span key={c.hex} className="h-3 w-3 rounded-full border border-white/20" style={{ background: c.hex }} />
                  ))}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink">
                  <ArrowDown className="h-4 w-4" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
