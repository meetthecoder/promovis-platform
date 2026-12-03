"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/fx/Magnetic";
import { clamp, delay, easeInOut, onScrollFrame, stickyProgress } from "@/lib/scroll";

type Inset = [top: number, right: number, bottom: number, left: number];

// Where each scene starts (as a small window, in % of the screen) before zooming to full screen.
const DESKTOP_START: Inset[] = [
  [20, 5, 20, 62],
  [8, 60, 54, 6],
  [56, 6, 8, 60],
  [54, 58, 10, 8],
  [36, 38, 36, 38],
];
const MOBILE_START: Inset[] = [
  [62, 6, 6, 6],
  [12, 36, 60, 6],
  [58, 6, 12, 36],
  [56, 40, 14, 6],
  [38, 24, 38, 24],
];
const LABELS = ["Strategy", "Branding", "Content", "Growth", "Magic"];
const SCENE_VH = 85;
const DWELL = 0.12;

const clip = ([t, r, b, l]: Inset, g: number) => {
  const k = 1 - g;
  return `inset(${t * k}% ${r * k}% ${b * k}% ${l * k}% round ${28 * k}px)`;
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ready = () => section.classList.add("is-ready");
    if (document.documentElement.dataset.loaded) ready();
    window.addEventListener("promovis:loaded", ready);
    return () => window.removeEventListener("promovis:loaded", ready);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const span = (1 - DWELL) / SCENES.length;

    return onScrollFrame(() => {
      const p = stickyProgress(section);
      const starts = window.innerWidth < 768 ? MOBILE_START : DESKTOP_START;
      let active = 0;

      frames.current.forEach((frame, i) => {
        if (!frame) return;
        const local = clamp((p - i * span) / span);
        const appear = i === 0 ? 1 : clamp(local / 0.2);
        const grow = easeInOut(i === 0 ? local : clamp((local - 0.2) / 0.8));
        frame.style.clipPath = clip(starts[i], grow);
        frame.style.opacity = String(appear);
        frame.style.visibility = appear > 0 ? "visible" : "hidden";
        const inner = inners.current[i];
        if (inner) inner.style.transform = `scale(${1.35 - 0.35 * grow})`;
        if (local > 0) active = i;
      });

      const fade = clamp(p / (span * 0.7));
      if (introRef.current) {
        introRef.current.style.opacity = String(1 - fade);
        introRef.current.style.transform = `translate3d(0, ${-fade * 60}px, 0) scale(${1 - fade * 0.06})`;
      }
      if (hudRef.current) hudRef.current.style.opacity = String(clamp((p - 0.02) * 12));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (countRef.current) countRef.current.textContent = `0${active + 1}`;
      if (labelRef.current) labelRef.current.textContent = LABELS[active];
    });
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero relative"
      style={{ height: `calc(100svh + ${SCENES.length * SCENE_VH}svh)` }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-ink">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-[15vmax] top-[5vmax] h-[60vmax] w-[60vmax] rounded-full bg-brand/25 blur-[150px]" />
          <div className="grid-lines absolute inset-0 opacity-[0.06]" />
        </div>

        {/* Intro */}
        <div
          ref={introRef}
          className="absolute inset-0 z-0 flex flex-col px-5 pt-36 will-change-transform md:justify-center md:px-10 md:pt-24"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p
              data-hero-fade
              style={delay(100)}
              className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/55"
            >
              <span className="h-px w-10 bg-brand-light" />
              Digital Marketing Agency
            </p>
            <h1 className="text-[13.5vw] font-medium leading-[0.92] tracking-[-0.045em] md:max-w-[60vw] md:text-[7.4vw]">
              <span data-hero style={delay(150)} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span className="block">We make brands</span>
              </span>
              <span data-hero style={delay(260)} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span className="block font-serif font-normal italic text-brand-light">impossible</span>
              </span>
              <span data-hero style={delay(370)} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span className="block">to ignore.</span>
              </span>
            </h1>
            <div data-hero-fade style={delay(650)} className="mt-8 max-w-xl md:mt-10">
              <p className="hidden text-lg leading-relaxed text-white/55 md:block">
                Strategy, design and performance marketing for ambitious brands that want to be
                seen, remembered and chosen.
              </p>
              <div className="flex flex-wrap items-center gap-6 md:mt-10">
                <Magnetic>
                  <a
                    href="#contact"
                    className="group flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-ink transition-colors duration-300 hover:bg-brand hover:text-white"
                  >
                    Start a project
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </Magnetic>
                <a href="#work" className="link-underline text-sm text-white/70 hover:text-white">
                  See our work
                </a>
              </div>
            </div>
          </div>

          <div
            data-hero-fade
            style={delay(900)}
            className="absolute bottom-8 left-5 hidden items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-white/45 md:left-10 md:flex"
          >
            <span className="relative h-12 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-0 animate-[scroll-line_2.2s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-white" />
            </span>
            Scroll to explore
          </div>
        </div>

        {/* Zooming scenes */}
        {SCENES.map((Scene, i) => (
          <div
            key={i}
            ref={(el) => {
              frames.current[i] = el;
            }}
            className="absolute inset-0 overflow-hidden"
            style={{
              zIndex: 10 + i,
              clipPath: clip(DESKTOP_START[i], 0),
              opacity: i === 0 ? 1 : 0,
              visibility: i === 0 ? "visible" : "hidden",
            }}
          >
            <div
              ref={(el) => {
                inners.current[i] = el;
              }}
              className="absolute inset-0 origin-center will-change-transform"
              style={{ transform: "scale(1.35)" }}
            >
              <Scene />
            </div>
          </div>
        ))}

        {/* Progress HUD */}
        <div
          ref={hudRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex items-end justify-between pb-6 pl-5 pr-24 opacity-0 mix-blend-difference md:pb-8 md:pl-10 md:pr-32"
        >
          <div className="flex items-baseline gap-2">
            <span ref={countRef} className="text-3xl font-medium tabular-nums tracking-tight">
              01
            </span>
            <span className="text-xs text-white/60">/ 0{SCENES.length}</span>
            <span ref={labelRef} className="ml-3 text-[11px] uppercase tracking-[0.3em]">
              Strategy
            </span>
          </div>
          <span className="block h-px w-28 overflow-hidden bg-white/30 md:w-56">
            <span ref={barRef} className="block h-full w-full origin-left bg-white" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Scenes ---------- */

function SceneText({
  index,
  kicker,
  word,
  copy,
  align = "left",
}: {
  index: string;
  kicker: string;
  word: ReactNode;
  copy: string;
  align?: "left" | "right";
}) {
  const right = align === "right";
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-6 pb-24 pt-28 md:p-12 md:pb-28 md:pt-36">
      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.3em] text-white/65">
        <span>
          {index} — {kicker}
        </span>
        <span>Promovis ✦</span>
      </div>
      <div className={right ? "flex flex-col items-end text-right" : ""}>
        <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/80 md:text-base">{copy}</p>
        <h2 className="text-[19vw] font-medium leading-[0.82] tracking-[-0.06em] md:text-[14vw] [&_em]:font-serif [&_em]:font-normal [&_em]:italic">
          {word}
        </h2>
      </div>
    </div>
  );
}

function SceneStrategy() {
  return (
    <div className="absolute inset-0 bg-[#0d0b14]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 60% at 78% 50%, rgba(142,45,226,0.6), transparent 70%), radial-gradient(40% 45% at 12% 92%, rgba(56,97,251,0.35), transparent 70%)",
        }}
      />
      <div className="grid-lines absolute inset-0 opacity-20" />
      <div className="absolute right-[6%] top-1/2 aspect-square w-[min(48vw,72vh)] -translate-y-1/2">
        <div className="absolute inset-0 rounded-full border border-white/15" />
        <div className="absolute inset-[12%] animate-[spin_40s_linear_infinite] rounded-full border border-white/25">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-light shadow-[0_0_24px_rgba(182,124,255,0.9)]" />
        </div>
        <div className="absolute inset-[28%] animate-[spin_24s_linear_infinite_reverse] rounded-full border border-dashed border-white/30">
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white" />
        </div>
        <div className="absolute inset-[41%] rounded-full bg-gradient-to-br from-brand-light to-brand shadow-[0_0_90px_rgba(142,45,226,0.9)]" />
      </div>
      <SceneText
        index="01"
        kicker="Think"
        word={
          <>
            Strat<em>egy</em>
          </>
        }
        copy="Positioning, audience insight and a clear plan that turns ambition into a roadmap."
      />
    </div>
  );
}

function SceneBrand() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#a35cff] via-brand to-[#3a0a78]">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(45% 50% at 25% 30%, rgba(255,255,255,0.28), transparent 70%)" }}
      />
      <div className="absolute left-[6%] top-1/2 h-[78vh] w-[52vh] -translate-y-1/2">
        <Image
          src="/logo-mark-light.png"
          alt=""
          fill
          sizes="52vh"
          className="object-contain brightness-0 invert drop-shadow-[0_40px_60px_rgba(0,0,0,0.35)]"
        />
      </div>
      <SceneText
        index="02"
        kicker="Look"
        align="right"
        word={
          <>
            Brand<em>ing</em>
          </>
        }
        copy="Identity systems with presence: logos, type, colour and voice that people recognise instantly."
      />
    </div>
  );
}

function SceneContent() {
  const tiles = [
    "linear-gradient(160deg, #ff9a62, #d6336c)",
    "linear-gradient(160deg, #ffd166, #ff7a45)",
    "linear-gradient(160deg, #b67cff, #ff5fa2)",
  ];
  return (
    <div className="absolute inset-0 bg-[#160b10]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 55% at 75% 72%, rgba(255,106,61,0.6), transparent 70%), radial-gradient(45% 45% at 22% 22%, rgba(214,51,132,0.5), transparent 70%)",
        }}
      />
      <div className="absolute bottom-[12%] right-[6%] flex -rotate-6 gap-3 md:gap-5">
        {tiles.map((bg, i) => (
          <div
            key={i}
            className="relative aspect-[9/16] w-[22vw] overflow-hidden rounded-2xl border border-white/20 shadow-2xl md:w-[10.5vw]"
            style={{ background: bg, transform: `translateY(${i % 2 ? -8 : 6}%)` }}
          >
            <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/25 backdrop-blur">
              <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-white" />
            </span>
            <span className="absolute bottom-3 left-3 right-3 space-y-1.5">
              <span className="block h-1.5 w-3/4 rounded-full bg-white/60" />
              <span className="block h-1.5 w-1/2 rounded-full bg-white/40" />
            </span>
          </div>
        ))}
      </div>
      <SceneText
        index="03"
        kicker="Create"
        word={
          <>
            Cont<em>ent</em>
          </>
        }
        copy="Scroll-stopping photo, video and motion made for the feed, the ad and the homepage."
      />
    </div>
  );
}

function SceneGrowth() {
  const line =
    "M0 470 C 120 455, 170 410, 250 420 S 380 340, 470 350 S 600 250, 690 260 S 840 120, 1000 50";
  return (
    <div className="absolute inset-0 bg-[#07090d]">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(50% 50% at 80% 20%, rgba(142,45,226,0.4), transparent 70%)" }}
      />
      <div className="grid-lines absolute inset-0 opacity-25" />
      <svg
        className="absolute inset-x-0 bottom-0 h-[78%] w-full"
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="hero-growth-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#b67cff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#b67cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${line} L1000 500 L0 500 Z`} fill="url(#hero-growth-area)" />
        <path d={line} fill="none" stroke="#c99bff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute right-[8%] top-[30%] rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Revenue</p>
        <p className="mt-1 text-3xl font-medium tracking-tight">Trending ↑</p>
      </div>
      <SceneText
        index="04"
        kicker="Scale"
        align="right"
        word={
          <>
            Gro<em>wth</em>
          </>
        }
        copy="Performance campaigns measured, tested and optimized until every channel pulls its weight."
      />
    </div>
  );
}

function SceneMagic() {
  return (
    <div className="absolute inset-0 bg-ink">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(50% 55% at 50% 45%, rgba(142,45,226,0.5), transparent 70%)" }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div className="relative mb-8 h-24 w-16 md:h-32 md:w-[86px]">
          <Image src="/logo-mark-light.png" alt="" fill sizes="90px" className="object-contain" />
        </div>
        <h2 className="text-[14vw] font-medium leading-[0.9] tracking-[-0.05em] md:text-[8.5vw]">
          Let&rsquo;s make
          <br />
          some <em className="font-serif font-normal italic text-brand-light">magic.</em>
        </h2>
        <p className="mt-8 max-w-md text-white/60">
          Four disciplines, one team, and a single obsession: making your brand the one people
          choose.
        </p>
        <span className="mt-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/45">
          <ArrowDown className="h-4 w-4 animate-bounce" />
          Keep scrolling
        </span>
      </div>
    </div>
  );
}

const SCENES = [SceneStrategy, SceneBrand, SceneContent, SceneGrowth, SceneMagic];
