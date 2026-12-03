"use client";

import { useEffect, useRef } from "react";
import { clamp } from "@/lib/scroll";

function Tape({ words, reverse = false, className }: { words: string[]; reverse?: boolean; className: string }) {
  return (
    <div className={`-mx-[5vw] flex w-[110vw] overflow-hidden py-4 md:py-6 ${className}`}>
      <div className={`marquee flex shrink-0 ${reverse ? "marquee-reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {words.map((word) => (
              <span key={word} className="flex items-center">
                <span className="px-5 text-[9vw] font-medium leading-none tracking-[-0.04em] md:px-8 md:text-[4.6vw]">
                  {word}
                </span>
                <span className="text-[5vw] md:text-[2.4vw]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Marquee({ words }: { words: string[] }) {
  const skewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let skew = 0;
    let raf = 0;
    const loop = () => {
      const y = window.scrollY;
      const target = clamp((y - last) * 0.3, -14, 14);
      last = y;
      skew += (target - skew) * 0.1;
      if (skewRef.current) skewRef.current.style.transform = `skewX(${-skew}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section aria-label="What we do" className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div ref={skewRef} className="will-change-transform">
        <Tape words={words} className="relative z-10 -rotate-2 bg-brand text-white" />
        <Tape words={words} reverse className="-mt-4 rotate-[1.5deg] bg-paper text-ink md:-mt-8" />
      </div>
    </section>
  );
}
