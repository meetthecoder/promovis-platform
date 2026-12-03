"use client";

import { useEffect, useRef } from "react";
import CountUp from "@/components/fx/CountUp";
import Eyebrow from "@/components/fx/Eyebrow";
import type { Stat } from "@/lib/cms";
import { clamp, delay, onScrollFrame } from "@/lib/scroll";

// Words wrapped in *asterisks* (as typed in the admin) are highlighted.
const toWords = (text: string) =>
  text
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const match = raw.match(/^\*(.+)\*$/);
      return match ? { text: match[1], em: true } : { text: raw, em: false };
    });

export default function Manifesto({ text, stats }: { text: string; stats: Stat[] }) {
  const words = toWords(text);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;
    const spans = Array.from(text.querySelectorAll<HTMLElement>("[data-word]"));

    return onScrollFrame(() => {
      const rect = text.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.35));
      const lit = p * spans.length;
      spans.forEach((span, i) => {
        span.style.opacity = String(0.14 + 0.86 * clamp(lit - i));
      });
    });
  }, [text]);

  return (
    <section id="about" className="relative bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[40vmax] w-[40vmax] rounded-full bg-brand/10 blur-[140px]" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 md:mb-20">
          <Eyebrow index="01" label="Who we are" />
          <span data-reveal="up" className="text-[11px] uppercase tracking-[0.3em] text-white/35">
            Strategy · Creative · Performance
          </span>
        </div>

        <p
          ref={textRef}
          className="text-[8.5vw] font-medium leading-[1.08] tracking-[-0.035em] md:text-[4.4vw]"
        >
          {words.map((w, i) => (
            <span key={i}>
              <span
                data-word
                style={{ opacity: 0.14 }}
                className={w.em ? "font-serif font-normal italic text-brand-light" : undefined}
              >
                {w.text}
              </span>{" "}
            </span>
          ))}
        </p>

        <div className="mt-24 grid grid-cols-2 border-t border-white/10 md:mt-36 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal="up"
              style={delay(i * 100)}
              className={`py-10 md:py-12 ${i % 2 === 1 ? "pl-6" : "pr-6"} md:px-8 ${
                i > 0 ? "md:border-l md:border-white/10" : "md:pl-0"
              }`}
            >
              <p className="text-[15vw] font-medium leading-none tracking-[-0.05em] md:text-[5.5vw]">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 text-sm text-white/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
