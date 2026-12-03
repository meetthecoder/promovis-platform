"use client";

import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/content/portfolio";
import { clamp, delay, onScrollFrame } from "@/lib/scroll";
import JourneyVisual from "./JourneyVisual";
import StatusPill from "./StatusPill";

export default function Journey({ study }: { study: CaseStudy }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    const base = baseRef.current;
    const trail = trailRef.current;
    const dot = dotRef.current;
    if (!wrap || !svg || !base || !trail || !dot) return;

    const markers = Array.from(wrap.querySelectorAll<HTMLElement>("[data-marker]"));
    let length = 0;
    let markerY: number[] = [];

    // Draws a winding line from the top of the journey through every step marker.
    const measure = () => {
      const box = wrap.getBoundingClientRect();
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;
      const pts = markers.map((m) => {
        const r = m.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      if (!pts.length) return;
      markerY = pts.map((p) => p.y);
      const desktop = window.innerWidth >= 768;
      const swing = desktop ? Math.min(110, w * 0.08) : 0;

      let d = `M ${pts[0].x} 0 L ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const dy = b.y - a.y;
        const s = swing * (i % 2 ? 1 : -1);
        d += ` C ${a.x + s} ${a.y + dy * 0.5}, ${b.x + s} ${b.y - dy * 0.5}, ${b.x} ${b.y}`;
      }
      const last = pts[pts.length - 1];
      d += ` L ${last.x} ${h}`;

      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      base.setAttribute("d", d);
      trail.setAttribute("d", d);
      length = trail.getTotalLength();
      trail.style.strokeDasharray = `${length} ${length}`;
    };

    const update = () => {
      if (!length) return;
      const rect = wrap.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.55 - rect.top) / rect.height);
      const at = length * p;
      trail.style.strokeDashoffset = String(length - at);
      const pt = trail.getPointAtLength(at);
      dot.style.opacity = p > 0 && p < 1 ? "1" : "0";
      dot.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
      markers.forEach((m, i) => m.classList.toggle("is-active", pt.y >= markerY[i] - 4));
    };

    measure();
    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(wrap);
    const stop = onScrollFrame(update);
    return () => {
      ro.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <svg ref={svgRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <path ref={baseRef} fill="none" stroke="var(--cs-line)" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
        <path ref={trailRef} fill="none" stroke="var(--cs-accent)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 h-5 w-5 rounded-full bg-(--cs-accent) opacity-0 shadow-[0_0_0_8px_var(--cs-tint),0_0_30px_var(--cs-soft)] transition-opacity duration-300"
      />

      <ol>
        {study.journey.map((step, i) => {
          const even = i % 2 === 0;
          return (
            <li
              key={step.title}
              className="relative grid grid-cols-[56px_1fr] gap-x-5 gap-y-10 py-14 md:grid-cols-[1fr_120px_1fr] md:gap-x-16 md:py-24"
            >
              <div className="col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2 md:row-span-1 md:items-center">
                <span
                  data-marker
                  className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 border-(--cs-line) bg-(--cs-bg) font-mono text-sm text-(--cs-muted) transition-all duration-500 [&.is-active]:scale-110 [&.is-active]:border-(--cs-accent) [&.is-active]:bg-(--cs-accent) [&.is-active]:text-(--cs-bg)"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div
                data-reveal="up"
                className={`col-start-2 row-start-1 self-center md:row-start-1 ${even ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-(--cs-soft)">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h4 className="mt-3 text-[9vw] font-medium leading-[1] tracking-[-0.04em] md:text-[3.4vw]">
                  {step.title}
                </h4>
                <p className={`mt-5 max-w-md leading-relaxed text-(--cs-muted) ${even ? "md:ml-auto" : ""}`}>{step.copy}</p>
                <ul className={`mt-6 flex flex-col gap-2.5 ${even ? "md:items-end" : ""}`}>
                  {step.items.map((item) => (
                    <li key={item.label} className={`flex items-center gap-3 text-sm ${even ? "md:flex-row-reverse" : ""}`}>
                      <StatusPill status={item.status} />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                data-reveal="zoom"
                style={delay(150)}
                className={`col-start-2 row-start-2 md:row-start-1 ${even ? "md:col-start-3" : "md:col-start-1"}`}
              >
                <JourneyVisual visual={step.visual} study={study} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
