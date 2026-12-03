"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Clapperboard,
  Compass,
  Mail,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import type { ServiceIcon } from "@/content/home";
import type { Service } from "@/lib/cms";
import { clamp, delay, onScrollFrame } from "@/lib/scroll";

const ICONS: Record<ServiceIcon, typeof Compass> = {
  compass: Compass,
  trending: TrendingUp,
  megaphone: Megaphone,
  clapperboard: Clapperboard,
  palette: Palette,
  search: Search,
  mail: Mail,
  sparkles: Sparkles,
};

const THEMES = [
  { card: "bg-[#14111b] text-white", muted: "text-white/60", chip: "border-white/20 text-white/80" },
  { card: "bg-brand text-white", muted: "text-white/80", chip: "border-white/40 text-white" },
  { card: "bg-paper text-ink", muted: "text-ink/60", chip: "border-ink/20 text-ink/80" },
  { card: "bg-[#0f1016] text-white", muted: "text-white/60", chip: "border-white/20 text-white/80" },
  {
    card: "bg-gradient-to-br from-[#2a1150] to-[#0e0b14] text-white",
    muted: "text-white/65",
    chip: "border-white/20 text-white/80",
  },
];

export default function Services({ services }: { services: Service[] }) {
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    return onScrollFrame(() => {
      cards.current.forEach((card, i) => {
        const panel = card?.querySelector<HTMLElement>("[data-panel]");
        const shade = card?.querySelector<HTMLElement>("[data-shade]");
        const next = cards.current[i + 1];
        if (!card || !panel || !shade) return;
        // 0 until the next card starts covering this one, 1 once it has fully stacked on top.
        const gap = next ? next.getBoundingClientRect().top - card.getBoundingClientRect().top : Infinity;
        const t = clamp(1 - gap / card.offsetHeight);
        panel.style.transform = `scale(${1 - t * 0.08})`;
        shade.style.opacity = String(t * 0.55);
      });
    });
  }, []);

  return (
    <section id="services" className="relative bg-ink px-5 pb-24 pt-10 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Eyebrow index="02" label="What we do" />
            <h2 className="mt-6 text-[12vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[6.4vw]">
              <Lines
                lines={[
                  "Services built",
                  <>
                    for <em className="font-serif font-normal italic text-brand-light">momentum.</em>
                  </>,
                ]}
              />
            </h2>
          </div>
          <p data-reveal="up" style={delay(200)} className="max-w-md text-lg leading-relaxed text-white/55">
            Every discipline under one roof, so your brand, your content and your campaigns finally
            pull in the same direction.
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Sparkles;
            const theme = THEMES[i % THEMES.length];
            return (
              <div
                key={s.title}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className="sticky mb-[6vh] last:mb-0"
                style={{ top: `calc(12vh + ${i * 22}px)` }}
              >
                <div
                  data-panel
                  className={`relative origin-top overflow-hidden rounded-[28px] will-change-transform md:rounded-[40px] ${theme.card}`}
                >
                  <div className="relative z-10 grid min-h-[70vh] gap-10 p-7 md:grid-cols-[1.25fr_1fr] md:p-14">
                    <div className="flex flex-col justify-between gap-10">
                      <div className="flex items-center justify-between md:justify-start md:gap-6">
                        <span className={`font-mono text-sm ${theme.muted}`}>
                          ({String(i + 1).padStart(2, "0")})
                        </span>
                        <span className={`text-[11px] uppercase tracking-[0.3em] ${theme.muted}`}>Service</span>
                        <Icon className="h-7 w-7 md:hidden" strokeWidth={1.4} />
                      </div>
                      <div>
                        <h3 className="text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[4.8vw]">
                          {s.title}
                        </h3>
                        <p className={`mt-6 max-w-lg text-base leading-relaxed md:text-lg ${theme.muted}`}>
                          {s.blurb}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-2">
                          {s.tags.map((tag) => (
                            <span key={tag} className={`rounded-full border px-4 py-1.5 text-sm ${theme.chip}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative hidden items-center justify-center md:flex">
                      <div className="relative aspect-square w-full max-w-[420px]">
                        <div className="absolute inset-0 rounded-full border border-current opacity-15" />
                        <div className="absolute inset-[13%] animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-current opacity-30">
                          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-current" />
                        </div>
                        <div className="absolute inset-[30%] grid place-items-center rounded-full border border-current/20 bg-current/10 backdrop-blur-sm">
                          <Icon className="h-1/3 w-1/3" strokeWidth={1.2} />
                        </div>
                      </div>
                      <a
                        href="#contact"
                        className="group absolute bottom-0 right-0 flex items-center gap-2 text-sm"
                      >
                        <span className="link-underline">Start with {s.title.split(" ")[0]}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                      </a>
                    </div>
                  </div>
                  <div data-shade className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
