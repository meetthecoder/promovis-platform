import Image from "next/image";
import { Check, Lock, MapPin, PenTool } from "lucide-react";
import type { CaseStudy, JourneyVisual as Visual } from "@/content/portfolio";

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
};

const card = "rounded-[28px] border border-(--cs-line) bg-(--cs-card)";
const label = "text-[11px] font-medium uppercase tracking-[0.28em] text-(--cs-muted)";

export default function JourneyVisual({ visual, study }: { visual: Visual; study: CaseStudy }) {
  switch (visual.kind) {
    case "identity":
      return (
        <div className="relative overflow-hidden rounded-[28px] bg-(--cs-accent) p-8 text-(--cs-bg) md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-(--cs-soft) opacity-50 blur-3xl" />
          <p className="relative text-[11px] uppercase tracking-[0.3em] opacity-70">Brand position</p>
          <p className="relative mt-12 font-serif text-4xl leading-[1.02] md:text-6xl">{visual.name}</p>
          <p className="relative mt-4 opacity-80">
            {visual.role} · {visual.location}
          </p>
          <div className="relative mt-10 flex flex-wrap gap-2">
            {visual.tags.map((t) => (
              <span key={t} className="rounded-full border border-current/30 px-4 py-1.5 text-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
      );

    case "palette":
      return (
        <div className={`overflow-hidden ${card}`}>
          <div className="flex h-48 md:h-60">
            {study.palette.map((c) => (
              <div
                key={c.hex}
                className={`flex flex-1 flex-col justify-end gap-1 p-4 text-xs transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:grow-[2.2] ${
                  isLight(c.hex) ? "text-(--cs-ink)" : "text-white"
                }`}
                style={{ background: c.hex }}
              >
                <span className="font-medium">{c.name}</span>
                <span className="font-mono opacity-70">{c.hex}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 border-t border-(--cs-line)">
            <div className="border-r border-(--cs-line) p-6">
              <p className="font-serif text-6xl leading-none text-(--cs-accent)">Aa</p>
              <p className="mt-4 text-sm text-(--cs-muted)">{visual.typeNote}</p>
            </div>
            <div className="flex flex-col justify-between gap-6 p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-(--cs-tint) text-(--cs-accent)">
                <PenTool className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <p className="text-sm text-(--cs-muted)">{visual.logoNote}</p>
            </div>
          </div>
        </div>
      );

    case "strategy":
      return (
        <div className={`p-7 md:p-8 ${card}`}>
          <p className={label}>Content pillars</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {visual.pillars.map((p, i) => (
              <div
                key={p}
                className="rounded-2xl bg-(--cs-tint) px-4 py-3 text-sm leading-snug transition-transform duration-500 hover:-translate-y-1"
              >
                <span className="block font-mono text-[11px] text-(--cs-accent)">0{i + 1}</span>
                {p}
              </div>
            ))}
          </div>
          <p className={`mt-7 ${label}`}>Audience</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {visual.regions.map((r) => (
              <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-(--cs-line) px-3 py-1.5 text-sm">
                <MapPin className="h-3.5 w-3.5 text-(--cs-accent)" />
                {r}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-(--cs-muted)">
            Tone: <span className="font-serif text-base italic text-(--cs-ink)">{visual.tone.join(" · ")}</span>
          </p>
        </div>
      );

    case "copy":
      return (
        <div className="relative mx-auto w-full max-w-[330px]">
          <div className="absolute -right-8 bottom-28 z-10 hidden rotate-[7deg] rounded-full bg-(--cs-soft) px-4 py-2 text-xs font-medium text-white shadow-lg md:block">
            {visual.languages.join(" + ")}
          </div>
          <div className="flex aspect-[9/16] flex-col justify-between rounded-[44px] border-[10px] border-(--cs-ink) bg-(--cs-accent) p-5 text-(--cs-bg) shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] opacity-70">
              <span>Reel hooks</span>
              <span>● ● ●</span>
            </div>
            <ul className="space-y-2.5">
              {visual.hooks.map((h) => (
                <li key={h} className="flex items-center gap-3 rounded-2xl bg-white/12 p-3 text-sm leading-snug backdrop-blur">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-(--cs-bg) text-(--cs-accent)">
                    <span className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-current" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="space-y-2">
              <span className="block h-1.5 w-4/5 rounded-full bg-white/40" />
              <span className="block h-1.5 w-3/5 rounded-full bg-white/25" />
              <span className="block pt-1 text-[11px] opacity-70">Captions · Keywords · Hashtags · CTAs</span>
            </div>
          </div>
        </div>
      );

    case "creatives":
      return (
        <div className="grid grid-cols-2 gap-4 md:gap-5">
          {visual.cards.map((c, i) => (
            <div
              key={c.title}
              className={`group relative aspect-[4/5] overflow-hidden rounded-[22px] border border-(--cs-line) shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:scale-[1.03] ${
                i % 2 ? "translate-y-6 rotate-[2.5deg]" : "-rotate-[2.5deg]"
              }`}
            >
              {c.image ? (
                <Image src={c.image} alt={c.title} fill sizes="(min-width: 768px) 20vw, 45vw" className="object-cover" />
              ) : (
                <div
                  className="absolute inset-0 flex flex-col justify-between p-4 md:p-5"
                  style={{
                    background:
                      i === 3
                        ? `linear-gradient(160deg, ${study.theme.soft}, ${study.theme.accent})`
                        : `linear-gradient(170deg, #ffffff, ${study.theme.bg} 55%, color-mix(in srgb, ${study.theme.soft} 35%, ${study.theme.bg}))`,
                  }}
                >
                  <span className={`text-[9px] uppercase tracking-[0.25em] ${i === 3 ? "text-white/80" : "text-(--cs-muted)"}`}>
                    {c.kicker}
                  </span>
                  <p className={`font-serif text-xl leading-[1.05] md:text-2xl ${i === 3 ? "text-white" : "text-(--cs-accent)"}`}>
                    {c.title}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`h-px w-10 ${i === 3 ? "bg-white/60" : "bg-(--cs-soft)"}`} />
                    <span className={`font-mono text-[10px] ${i === 3 ? "text-white/70" : "text-(--cs-muted)"}`}>{c.format}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      );

    case "website":
      return (
        <div className={`overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.4)] ${card}`}>
          <div className="flex items-center gap-3 border-b border-(--cs-line) px-4 py-3">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-(--cs-soft)" />
              <span className="h-2.5 w-2.5 rounded-full bg-(--cs-line)" />
              <span className="h-2.5 w-2.5 rounded-full bg-(--cs-line)" />
            </span>
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-(--cs-tint) px-3 py-1 font-mono text-[11px] text-(--cs-muted)">
              <Lock className="h-3 w-3" />
              {visual.url}
            </span>
          </div>
          <div className="space-y-4 p-5">
            <div className="relative overflow-hidden rounded-2xl bg-(--cs-accent) p-5">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-(--cs-soft) opacity-50 blur-2xl" />
              <span className="block h-2 w-16 rounded-full bg-white/40" />
              <span className="mt-4 block h-4 w-3/4 rounded-full bg-white/85" />
              <span className="mt-2 block h-4 w-1/2 rounded-full bg-white/85" />
              <span className="mt-5 inline-block h-7 w-24 rounded-full bg-(--cs-bg)" />
            </div>
            <ul className="divide-y divide-(--cs-line)">
              {visual.sections.map((s) => (
                <li key={s} className="flex items-center justify-between py-2.5 text-sm">
                  <span>{s}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-(--cs-accent)">
                    <Check className="h-3.5 w-3.5" />
                    Copy drafted
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "channels":
      return (
        <div className={`p-7 md:p-8 ${card}`}>
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-(--cs-accent) font-serif text-xl text-(--cs-bg) ring-4 ring-(--cs-tint)">
              {study.client
                .replace("Dr. ", "")
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
            <div>
              <p className="font-medium">{study.client}</p>
              <p className="text-sm text-(--cs-muted)">{study.role}</p>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <span className="block h-2 w-full rounded-full bg-(--cs-line)" />
            <span className="block h-2 w-4/5 rounded-full bg-(--cs-line)" />
            <span className="block h-2 w-2/3 rounded-full bg-(--cs-line)" />
          </div>
          <div className="mt-7 grid grid-cols-3 gap-2">
            {visual.channels.map((ch) => (
              <div
                key={ch}
                className="rounded-2xl bg-(--cs-tint) px-3 py-4 text-center transition-colors duration-300 hover:bg-(--cs-accent) hover:text-(--cs-bg)"
              >
                <p className="text-sm font-medium">{ch}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] opacity-70">Profile copy</p>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
