"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import type { Testimonial } from "@/lib/cms";

export default function Testimonials({ items: testimonials }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;
  const go = (n: number) => setIndex((n + total) % total);
  const t = testimonials[index % total];

  return (
    <section
      className="relative overflow-hidden rounded-t-[40px] bg-paper px-5 py-28 text-ink md:rounded-t-[64px] md:px-10 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[0.2em] right-[4vw] font-serif text-[40vw] leading-none text-brand/15 md:text-[28vw]"
      >
        &ldquo;
      </span>

      <div className="relative mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow index="05" label="Kind words" className="text-ink/50" />
            <h2 className="mt-6 text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[4.6vw]">
              <Lines
                lines={[
                  <>
                    Clients who <em className="font-serif font-normal italic text-brand">stayed.</em>
                  </>,
                ]}
              />
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="grid h-14 w-14 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-paper"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="grid h-14 w-14 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-brand"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-16 min-h-[22rem] md:mt-24 md:min-h-[20rem]">
          <blockquote
            key={index}
            className="max-w-5xl animate-[quote-in_1s_cubic-bezier(0.16,1,0.3,1)_both] text-[7.5vw] font-medium leading-[1.12] tracking-[-0.035em] md:text-[3.4vw]"
          >
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div
            key={`author-${index}`}
            className="mt-10 flex animate-[quote-in_1s_cubic-bezier(0.16,1,0.3,1)_0.15s_both] items-center gap-4"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-sm font-semibold text-white">
              {t.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <div>
              <p className="font-medium">{t.name}</p>
              <p className="text-sm text-ink/55">
                {t.role}, {t.company}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex gap-3">
          {testimonials.map((item, k) => (
            <button
              key={item.name}
              onClick={() => go(k)}
              aria-label={`Show testimonial from ${item.name}`}
              className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/15"
            >
              {k < index && <span className="absolute inset-0 bg-ink/50" />}
              {k === index && (
                <span
                  key={index}
                  onAnimationEnd={() => go(index + 1)}
                  className="absolute inset-0 origin-left animate-[fill-x_7s_linear_forwards] bg-brand"
                  style={{ animationPlayState: paused ? "paused" : "running" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
