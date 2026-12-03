"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import Magnetic from "@/components/fx/Magnetic";
import type { ProcessStep } from "@/lib/cms";
import { clamp, delay, onScrollFrame } from "@/lib/scroll";

export default function Process({ steps: processSteps }: { steps: ProcessStep[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));

    return onScrollFrame(() => {
      const rect = list.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.55 - rect.top) / rect.height);
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
      steps.forEach((step) => {
        step.classList.toggle("is-active", step.offsetTop / rect.height <= p);
      });
    });
  }, []);

  return (
    <section id="process" className="relative bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-[0.9fr_1.1fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow index="04" label="How we work" />
          <h2 className="mt-6 text-[12vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[5.2vw]">
            <Lines
              lines={[
                "From first call",
                <>
                  to <em className="font-serif font-normal italic text-brand-light">full throttle.</em>
                </>,
              ]}
            />
          </h2>
          <p data-reveal="up" style={delay(150)} className="mt-8 max-w-md text-lg leading-relaxed text-white/55">
            A simple, transparent process. You always know what&rsquo;s happening, what&rsquo;s next and
            what it&rsquo;s delivering.
          </p>
          <div data-reveal="up" style={delay(250)} className="mt-10">
            <Magnetic>
              <a
                href="#contact"
                className="group flex items-center gap-3 rounded-full border border-white/20 py-2 pl-6 pr-2 text-sm font-medium transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
              >
                Book a discovery call
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <ol ref={listRef} className="relative">
          <span className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10" />
          <span
            ref={fillRef}
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-brand-light to-brand"
            style={{ transform: "scaleY(0)" }}
          />
          {processSteps.map((step, i) => (
            <li
              key={step.title}
              data-step
              className="group relative border-b border-white/10 py-12 pl-12 last:border-0 md:py-16 md:pl-16"
            >
              <span className="absolute left-0 top-[3.6rem] h-[15px] w-[15px] rounded-full border border-white/30 bg-ink transition-all duration-500 group-[.is-active]:border-brand-light group-[.is-active]:bg-brand group-[.is-active]:shadow-[0_0_24px_rgba(182,124,255,0.9)] md:top-[4.6rem]" />
              <div data-reveal="up" className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-sm text-white/35">0{i + 1}</span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
                  {step.time}
                </span>
              </div>
              <h3
                data-reveal="up"
                style={delay(80)}
                className="mt-5 text-4xl font-medium tracking-[-0.04em] text-white/40 transition-colors duration-500 group-[.is-active]:text-white md:text-6xl"
              >
                {step.title}
              </h3>
              <p data-reveal="up" style={delay(160)} className="mt-5 max-w-lg leading-relaxed text-white/55">
                {step.copy}
              </p>
              <ul data-reveal="up" style={delay(220)} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                {step.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-brand-light" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
