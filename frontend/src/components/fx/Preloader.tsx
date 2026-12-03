"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  // Only play on the first full page load; skip when navigating back to the home page.
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">(() =>
    typeof document !== "undefined" && document.documentElement.dataset.loaded ? "done" : "loading"
  );
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (phase === "done") return;
    const root = document.documentElement;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
    root.style.overflow = "hidden";

    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 200 : 1700;
    const start = performance.now();
    let raf = 0;
    let leaveTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const v = 1 - Math.pow(1 - t, 3);
      if (countRef.current) countRef.current.textContent = String(Math.round(v * 100)).padStart(3, "0");
      if (barRef.current) barRef.current.style.transform = `scaleX(${v})`;
      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      leaveTimer = window.setTimeout(() => {
        root.style.overflow = "";
        root.dataset.loaded = "true";
        window.dispatchEvent(new Event("promovis:loaded"));
        setPhase("leaving");
        doneTimer = window.setTimeout(() => setPhase("done"), 1300);
      }, 250);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;
  const leaving = phase === "leaving";

  return (
    <div aria-hidden className={`fixed inset-0 z-[200] ${leaving ? "pointer-events-none" : ""}`}>
      <div
        className={`absolute inset-0 bg-brand transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          leaving ? "-translate-y-full delay-150" : ""
        }`}
      />
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-ink p-6 transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] md:p-10 ${
          leaving ? "-translate-y-full" : ""
        }`}
      >
        <div className="flex justify-between text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">
          <span>Promovis Marketing</span>
          <span className="hidden sm:inline">Loading experience</span>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="relative h-36 w-[150px] animate-[preloader-pulse_1.6s_ease-in-out_infinite] md:h-48 md:w-[198px]">
            <Image src="/logo-light.png" alt="" fill sizes="200px" preload className="object-contain" />
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-6">
            <span className="pb-2 text-[11px] uppercase tracking-[0.3em] text-white/40">
              Strategy · Design · Growth
            </span>
            <span
              ref={countRef}
              className="text-[22vw] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums md:text-[10vw]"
            >
              000
            </span>
          </div>
          <span className="mt-6 block h-px w-full bg-white/10">
            <span ref={barRef} className="block h-full w-full origin-left bg-brand-light" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      </div>
    </div>
  );
}
