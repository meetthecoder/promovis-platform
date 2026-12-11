"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { StageKey, WorkflowNiche } from "@/content/workflow";
import { STAGES } from "./meta";
import { play, setSoundEnabled, soundEnabled, type Sfx } from "./sound";
import {
  AutomationView,
  GrowthView,
  PerformanceView,
  ShootView,
  SocialView,
  SpecialView,
  WebView,
} from "./StageViews";

type Key = StageKey | "special";

const SOUND: Record<Key, [Sfx, number?, number?]> = {
  shoot: ["shutter"],
  social: ["pop", 3, 0.16],
  performance: ["chime"],
  web: ["key", 12, 0.055],
  automation: ["message", 2, 0.45],
  growth: ["whoosh"],
  special: ["sparkle"],
};

export default function WorkflowJourney({ niche }: { niche: WorkflowNiche }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Key | null>(null);
  const [soundOn, setSoundOn] = useState(true);

  const stages: { key: Key; render: React.ReactNode; count: number }[] = [
    ...niche.stages.map((s) => {
      const views: Record<StageKey, React.ReactNode> = {
        shoot: <ShootView services={s.services} />,
        social: <SocialView services={s.services} />,
        performance: <PerformanceView services={s.services} />,
        web: <WebView services={s.services} />,
        automation: <AutomationView services={s.services} />,
        growth: <GrowthView services={s.services} />,
      };
      return { key: s.key as Key, render: views[s.key], count: s.services.length };
    }),
    ...(niche.special.length
      ? [{ key: "special" as Key, render: <SpecialView items={niche.special} nicheName={niche.name} />, count: niche.special.length }]
      : []),
  ];

  useEffect(() => {
    setSoundOn(soundEnabled());
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-stage]"));
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastSound = 0;

    const fire = (key: Key) => {
      // Jumping past several stages at once would otherwise play a burst of sounds.
      const now = performance.now();
      if (now - lastSound > 700) {
        const [sfx, repeat, gap] = SOUND[key];
        play(sfx, repeat, gap);
        lastSound = now;
      }
      if (key === "shoot" && !reduceMotion && flashRef.current) {
        const flash = flashRef.current;
        flash.classList.remove("is-firing");
        void flash.offsetWidth;
        flash.classList.add("is-firing");
      }
    };

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          reveal.unobserve(el);
          el.classList.add("is-on");
          fire(el.dataset.stage as Key);
        }
      },
      { rootMargin: "0px 0px -30% 0px" }
    );
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive((entry.target as HTMLElement).dataset.stage as Key);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      reveal.observe(s);
      spy.observe(s);
    });
    return () => {
      reveal.disconnect();
      spy.disconnect();
    };
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) play("pop");
  };

  return (
    <div ref={rootRef} id="workflow" className="relative bg-ink pb-24">
      <div ref={flashRef} aria-hidden className="wf-flash" />

      {stages.map((stage, i) => {
        const meta = STAGES[stage.key];
        const Icon = meta.icon;
        const num = String(i + 1).padStart(2, "0");
        return (
          <div key={stage.key}>
            {i > 0 && (
              <div aria-hidden className="wf-connector mx-auto" style={{ "--accent": meta.accent } as CSSProperties} />
            )}
            <section
              id={`stage-${stage.key}`}
              data-stage={stage.key}
              className="wf-stage relative scroll-mt-28 px-5 py-16 md:px-10 md:py-24"
              style={{ "--accent": meta.accent } as CSSProperties}
            >
              <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
                <header className="wf-head lg:sticky lg:top-28 lg:self-start">
                  <div className="flex items-center gap-4">
                    <span
                      className="grid h-14 w-14 place-items-center rounded-2xl border"
                      style={{ borderColor: meta.accent, color: meta.accent, boxShadow: `0 0 40px -10px ${meta.accent}` }}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-sm text-white/40">Stage {num}</span>
                  </div>
                  <h2 className="mt-6 text-[10vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[5vw] lg:text-[3.4vw]">
                    {meta.title}
                  </h2>
                  <p className="mt-5 max-w-md leading-relaxed text-white/60">{meta.tagline}</p>
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-sm text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.accent }} />
                    {stage.count} {stage.key === "special" ? (stage.count === 1 ? "extra" : "extras") : stage.count === 1 ? "service" : "services"}
                  </p>
                </header>
                <div>{stage.render}</div>
              </div>
            </section>
          </div>
        );
      })}

      <nav
        aria-label="Workflow stages"
        className={`fixed bottom-5 left-4 right-24 z-[80] transition-all duration-500 md:left-1/2 md:right-auto md:-translate-x-1/2 ${
          active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-ink/85 p-1.5 shadow-2xl backdrop-blur-xl">
          {stages.map((stage) => {
            const meta = STAGES[stage.key];
            const Icon = meta.icon;
            const on = active === stage.key;
            return (
              <a
                key={stage.key}
                href={`#stage-${stage.key}`}
                title={meta.title}
                aria-current={on ? "step" : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-full px-2.5 py-2 text-xs font-medium transition-all duration-300 ${
                  on ? "text-ink" : "text-white/55 hover:text-white"
                }`}
                style={on ? { background: meta.accent } : undefined}
              >
                <Icon className="h-4 w-4" />
                <span className={on ? "hidden md:inline" : "hidden"}>{meta.short}</span>
              </a>
            );
          })}
          <span className="mx-1 h-5 w-px shrink-0 bg-white/15" />
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
            aria-pressed={soundOn}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:text-white"
          >
            {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </div>
  );
}
