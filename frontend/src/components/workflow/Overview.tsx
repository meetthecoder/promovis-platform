import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import { onboardingSteps } from "@/content/workflow";
import { delay } from "@/lib/scroll";
import { STAGES, STAGE_ORDER } from "./meta";

/** The six stages every workflow runs through, with a light travelling along the track. */
export function Pipeline() {
  return (
    <section className="relative bg-ink px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Eyebrow index="01" label="How every workflow runs" />
        <h2 className="mt-6 text-[12vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[5.4vw]">
          <Lines
            lines={[
              "Six stages,",
              <>
                one <em className="font-serif font-normal italic text-brand-light">team.</em>
              </>,
            ]}
          />
        </h2>
        <div className="relative mt-16 md:mt-20">
          <div aria-hidden className="absolute left-[38px] top-0 h-full w-px bg-white/10 md:left-0 md:top-[38px] md:h-px md:w-full">
            <span className="wf-comet absolute block rounded-full" />
          </div>
          <ol className="grid gap-10 md:grid-cols-6 md:gap-5">
            {STAGE_ORDER.map((k, i) => {
              const s = STAGES[k];
              const Icon = s.icon;
              return (
                <li key={k} data-reveal="up" style={delay(i * 90)} className="relative flex gap-6 md:block">
                  <span
                    className="relative z-10 grid h-[76px] w-[76px] shrink-0 place-items-center rounded-full border bg-ink transition-transform duration-500 hover:scale-110"
                    style={{ borderColor: s.accent, color: s.accent, boxShadow: `0 0 50px -18px ${s.accent}` }}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-white/40 md:mt-6">0{i + 1}</p>
                    <h3 className="mt-1 text-lg font-medium leading-snug">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">{s.tagline}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

const ONE_TEAM = [
  { when: "Monday", what: "Our team shoots your reel." },
  { when: "Wednesday", what: "The same reel is live as an ad." },
  { when: "Same week", what: "A landing page is built for that exact ad." },
  { when: "Every lead", what: "Lands straight in your WhatsApp." },
  { when: "Every month", what: "One report, from one point of contact." },
];

export function OneTeam() {
  return (
    <section className="relative overflow-hidden rounded-t-[40px] bg-paper px-5 py-24 text-ink md:rounded-t-[64px] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Eyebrow index="03" label="Why one team matters" className="text-ink/50" />
          <h2 className="mt-6 text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[4.6vw]">
            <Lines
              lines={[
                "Nothing gets lost",
                <>
                  between <em className="font-serif font-normal italic text-brand">agencies.</em>
                </>,
              ]}
            />
          </h2>
          <p data-reveal="up" className="mt-8 max-w-lg text-lg leading-relaxed text-ink/65">
            When the people who shoot your videos also run your ads and build your website, every step hands
            straight to the next.
          </p>
        </div>
        <ol className="relative">
          <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-ink/15" />
          {ONE_TEAM.map((step, i) => (
            <li key={step.when} data-reveal="up" style={delay(i * 110)} className="relative flex items-center gap-6 py-4">
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand font-mono text-xs text-white">
                {i + 1}
              </span>
              <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/10 pb-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-brand">{step.when}</span>
                <span className="text-xl font-medium tracking-[-0.01em] md:text-2xl">{step.what}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GettingStarted({ index = "04" }: { index?: string }) {
  return (
    <section className="relative -mt-10 rounded-t-[40px] bg-ink px-5 py-24 md:-mt-16 md:rounded-t-[64px] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index={index} label="Getting started" />
            <h2 className="mt-6 text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[4.6vw]">
              <Lines
                lines={[
                  <>
                    It starts with a <em className="font-serif font-normal italic text-brand-light">free call.</em>
                  </>,
                ]}
              />
            </h2>
            <p data-reveal="up" className="mt-6 max-w-xl leading-relaxed text-white/55">
              We learn about your business, review your online presence and competitors, then propose the service
              mix that fits your goals and budget. Start small and add services as you grow.
            </p>
          </div>
          <a
            data-reveal="up"
            href="#contact"
            className="group flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-ink transition-colors hover:bg-brand hover:text-white"
          >
            Book your discovery call
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
        <ol className="mt-16 grid gap-4 md:grid-cols-5">
          {onboardingSteps.map((step, i) => (
            <li
              key={step.title}
              data-reveal="up"
              style={delay(i * 90)}
              className="relative rounded-[22px] border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="font-mono text-sm text-brand-light">0{i + 1}</span>
              <p className="mt-6 text-xl font-medium tracking-[-0.02em]">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
