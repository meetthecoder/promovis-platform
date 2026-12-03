"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import Magnetic from "@/components/fx/Magnetic";
import type { Project } from "@/lib/cms";
import { onScrollFrame, stickyProgress } from "@/lib/scroll";

export default function Work({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const measure = () => {
      section.style.height = `${window.innerHeight + distance()}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);

    const posters = Array.from(track.querySelectorAll<HTMLElement>("[data-parallax]"));
    const stop = onScrollFrame(() => {
      const p = stickyProgress(section);
      track.style.transform = `translate3d(${-p * distance()}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const vw = window.innerWidth;
      posters.forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        const offset = (r.left + r.width / 2 - vw / 2) / vw;
        el.style.transform = `translate3d(${offset * -10}%, 0, 0) scale(1.2)`;
      });
    });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      stop();
    };
  }, []);

  return (
    <section id="work" ref={sectionRef} className="relative bg-ink">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div ref={trackRef} className="flex w-max items-center gap-6 pl-5 pr-[8vw] will-change-transform md:gap-10 md:pl-10">
          <div className="flex w-[84vw] shrink-0 flex-col justify-center md:w-[34vw] md:pr-6">
            <Eyebrow index="03" label="Selected work" />
            <h2 className="mt-6 text-[13vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[5.6vw]">
              <Lines
                lines={[
                  "Work that",
                  <>
                    <em className="font-serif font-normal italic text-brand-light">moves</em> the
                  </>,
                  "needle.",
                ]}
              />
            </h2>
            <p data-reveal="up" className="mt-8 max-w-sm leading-relaxed text-white/55">
              A few recent launches, rebrands and growth programmes. Keep scrolling to explore.
            </p>
            <div data-reveal="up" className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/portfolio"
                className="group flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm transition-colors hover:border-white hover:bg-white hover:text-ink"
              >
                Read the case studies
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
              <span className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/45">
                Scroll <ArrowRight className="h-4 w-4 animate-pulse" />
              </span>
            </div>
          </div>

          {projects.map((p, i) => (
            <a
              key={`${p.client}-${i}`}
              href={p.link || "/portfolio"}
              {...(p.link?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              data-cursor="View"
              className="group block w-[78vw] shrink-0 md:w-[44vw]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] md:aspect-[16/11] md:rounded-[32px]">
                <div data-parallax className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.2)" }}>
                  {p.image ? (
                    <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 44vw, 78vw" className="object-cover" />
                  ) : (
                    <>
                      <div className="absolute inset-0" style={{ background: p.gradient }} />
                      <div className="grid-lines absolute inset-0 opacity-20" />
                      <span className="absolute inset-0 grid place-items-center text-[30vw] font-semibold tracking-[-0.08em] text-white/85 mix-blend-overlay md:text-[14vw]">
                        {p.mark}
                      </span>
                    </>
                  )}
                </div>
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
                <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1.5 font-mono text-xs backdrop-blur">
                  {String(i + 1).padStart(2, "0")} · {p.year}
                </span>
                <span className="absolute right-5 top-5 grid h-12 w-12 scale-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:scale-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">{p.client}</p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight md:text-3xl">
                    <span className="link-underline">{p.title}</span>
                  </h3>
                </div>
                <div className="hidden flex-wrap justify-end gap-2 sm:flex">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}

          <div className="flex w-[70vw] shrink-0 flex-col items-start justify-center gap-8 md:w-[30vw] md:pl-6">
            <p className="text-[9vw] font-medium leading-[1] tracking-[-0.04em] md:text-[3.6vw]">
              Your brand
              <br />
              <em className="font-serif font-normal italic text-brand-light">could be next.</em>
            </p>
            <Magnetic>
              <a
                href="#contact"
                className="grid h-36 w-36 place-items-center rounded-full bg-brand text-center text-sm font-medium transition-colors duration-300 hover:bg-white hover:text-ink md:h-44 md:w-44"
              >
                Start a<br />project ↗
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 right-24 flex items-center gap-6 md:left-10 md:right-32">
          <span className="text-[11px] uppercase tracking-[0.3em] text-white/40">Selected work</span>
          <span className="block h-px flex-1 overflow-hidden bg-white/10">
            <span ref={barRef} className="block h-full w-full origin-left bg-brand-light" style={{ transform: "scaleX(0)" }} />
          </span>
          <span className="font-mono text-xs text-white/40">{String(projects.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
