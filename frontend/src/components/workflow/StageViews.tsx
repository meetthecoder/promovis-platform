"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  Bookmark,
  Camera,
  CheckCheck,
  Clapperboard,
  Heart,
  Lock,
  Megaphone,
  MessageCircle,
  Pin,
  Send,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { BrandIcon } from "@/components/fx/SocialIcons";
import type { WorkflowService } from "@/content/workflow";

// Each view starts hidden and animates when its section gets the `is-on` class (see globals.css "Workflow").
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const PHOTO_TONES = [
  "linear-gradient(135deg, #3a2a14, #b07a3a 55%, #f5c26b)",
  "linear-gradient(160deg, #1d2433, #4a5a78 60%, #c9b28a)",
  "linear-gradient(120deg, #2a1a24, #8a4a5a 60%, #f0b08a)",
  "linear-gradient(150deg, #13241f, #3f6b5a 60%, #d8c08a)",
  "linear-gradient(140deg, #251c33, #6a4f8a 60%, #f2c07a)",
];

/* ---------- 1. Photography & Videography: viewfinder + developing prints ---------- */

export function ShootView({ services }: { services: WorkflowService[] }) {
  const corners = [
    "left-3 top-3 border-l-2 border-t-2",
    "right-3 top-3 border-r-2 border-t-2",
    "left-3 bottom-3 border-b-2 border-l-2",
    "right-3 bottom-3 border-b-2 border-r-2",
  ];
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0d0c10] p-5 pb-8 pt-14 md:p-10 md:pt-16">
      {corners.map((c) => (
        <span key={c} aria-hidden className={`pointer-events-none absolute h-8 w-8 ${c}`} style={{ borderColor: "var(--accent)" }} />
      ))}
      <div className="pointer-events-none absolute inset-x-6 top-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 md:inset-x-9">
        <span className="flex items-center gap-2">
          <span className="wf-rec h-2 w-2 rounded-full bg-red-500" /> Rec
        </span>
        <span>4K · 24 fps</span>
      </div>
      <span
        aria-hidden
        className="wf-focus pointer-events-none absolute left-1/2 top-1/2 z-10 h-24 w-32 border-2"
        style={{ borderColor: "var(--accent)" }}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((s, i) => (
          <figure
            key={s.name}
            className="wf-print rounded-md bg-[#f4f1ea] p-3 pb-4 text-ink shadow-[0_24px_40px_-20px_rgba(0,0,0,0.9)]"
            style={vars({ "--i": i, "--r": `${i % 2 ? 1.6 : -1.6}deg` })}
          >
            <div
              className="wf-print-photo relative grid aspect-[4/3] place-items-center overflow-hidden rounded-sm"
              style={vars({ "--i": i, background: PHOTO_TONES[i % PHOTO_TONES.length] })}
            >
              <Camera className="h-10 w-10 text-white/70" strokeWidth={1.2} />
              <span className="absolute bottom-2 left-2 font-mono text-[10px] tracking-widest text-white/75">
                FRAME {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <figcaption className="mt-3 px-1">
              <p className="font-serif text-xl leading-tight">{s.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{s.desc}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- 2. Social Media Marketing: posts that pop in and get liked ---------- */

function platform(name: string): { icon: ReactNode; label: string } {
  const n = name.toLowerCase();
  const brand = (k: "instagram" | "facebook" | "youtube" | "linkedin") => <BrandIcon name={k} className="h-4 w-4" />;
  if (n.includes("instagram")) return { icon: brand("instagram"), label: "Instagram" };
  if (n.includes("facebook")) return { icon: brand("facebook"), label: "Facebook" };
  if (n.includes("youtube")) return { icon: brand("youtube"), label: "YouTube" };
  if (n.includes("linkedin")) return { icon: brand("linkedin"), label: "LinkedIn" };
  if (n.includes("pinterest")) return { icon: <Pin className="h-4 w-4" />, label: "Pinterest" };
  if (n.includes("reels") || n.includes("short")) return { icon: <Clapperboard className="h-4 w-4" />, label: "Reels & Shorts" };
  if (n.includes("influencer")) return { icon: <Users className="h-4 w-4" />, label: "Creators" };
  if (n.includes("reputation")) return { icon: <ShieldCheck className="h-4 w-4" />, label: "Reviews & replies" };
  return { icon: <Megaphone className="h-4 w-4" />, label: "Social" };
}

export function SocialView({ services }: { services: WorkflowService[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {services.map((s, i) => {
        const p = platform(s.name);
        return (
          <article
            key={s.name}
            className="wf-post rounded-[22px] border border-white/10 bg-white/[0.04] p-5"
            style={vars({ "--i": i })}
          >
            <header className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full p-[2px]"
                style={{ background: "conic-gradient(from 200deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75)" }}
              >
                <span className="grid h-full w-full place-items-center rounded-full bg-ink text-white">{p.icon}</span>
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{s.name}</p>
                <p className="text-xs text-white/40">{p.label}</p>
              </div>
            </header>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{s.desc}</p>
            <footer className="mt-5 flex items-center gap-4 text-white/55">
              <Heart className="wf-heart h-5 w-5" style={vars({ "--i": i })} />
              <MessageCircle className="h-5 w-5" />
              <Send className="h-5 w-5" />
              <Bookmark className="ml-auto h-5 w-5" />
            </footer>
          </article>
        );
      })}
    </div>
  );
}

/* ---------- 3. Performance Marketing: a live dashboard ---------- */

const BARS = [35, 55, 45, 70, 90];
const LINE = "M0 122 C 50 118, 80 100, 130 102 S 200 76, 245 78 S 320 36, 400 14";

export function PerformanceView({ services }: { services: WorkflowService[] }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0a1416]">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 text-xs text-white/55">
        <span className="flex items-center gap-2">
          <span className="wf-live h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
          Live campaigns
        </span>
        <span>Enquiries · this month</span>
      </div>
      <div className="relative h-44 px-6 pt-6 md:h-56">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.08]" />
        <svg viewBox="0 0 400 140" preserveAspectRatio="none" className="relative h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="wf-perf-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--accent)" stopOpacity="0.45" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="wf-area" d={`${LINE} L400 140 L0 140 Z`} fill="url(#wf-perf-area)" />
          <path
            className="wf-line"
            pathLength={1}
            d={LINE}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span
          className="wf-area absolute right-6 top-5 rounded-full border px-3 py-1 text-xs font-medium"
          style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
        >
          Trending up
        </span>
      </div>
      <ul className="divide-y divide-white/10 border-t border-white/10">
        {services.map((s, i) => (
          <li key={s.name} className="wf-row grid grid-cols-[1fr_auto] items-center gap-6 px-6 py-4" style={vars({ "--i": i })}>
            <div>
              <p className="font-medium">{s.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/55">{s.desc}</p>
            </div>
            <div className="flex h-9 items-end gap-[3px]" aria-hidden>
              {BARS.map((_, j) => (
                <span
                  key={j}
                  className="wf-bar w-1.5 rounded-sm"
                  style={vars({ "--i": i + j, height: `${BARS[(i + j) % BARS.length]}%`, background: "var(--accent)" })}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 4. Web & App Development: a site that builds itself ---------- */

const toTag = (name: string) =>
  name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase() + w.slice(1).replace(/[^a-zA-Z]/g, ""))
    .join("");

export function WebView({ services }: { services: WorkflowService[] }) {
  const url = "www.your-business.in";
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0b1220]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-white/70">
            <Lock className="h-3 w-3 shrink-0" />
            <span className="wf-type font-mono text-xs" style={vars({ "--n": url.length })}>
              {url}
            </span>
          </span>
        </div>
        <div className="space-y-3 p-5">
          <div className="wf-block flex items-center justify-between" style={vars({ "--i": 0 })}>
            <span className="h-4 w-24 rounded bg-white/15" />
            <span className="flex gap-2">
              {[0, 1, 2].map((k) => (
                <span key={k} className="h-3 w-10 rounded bg-white/10" />
              ))}
            </span>
          </div>
          <div
            className="wf-block grid h-28 place-items-center rounded-xl"
            style={vars({ "--i": 1, background: "linear-gradient(120deg, rgba(96,165,250,.35), rgba(96,165,250,.05))" })}
          >
            <span className="h-3 w-1/2 rounded bg-white/40" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[2, 3, 4].map((k) => (
              <div key={k} className="wf-block h-16 rounded-lg bg-white/[0.07]" style={vars({ "--i": k })} />
            ))}
          </div>
          <p className="wf-block font-mono text-xs" style={vars({ "--i": 5, color: "var(--accent)" })}>
            $ deploy --production &nbsp;✓ live
          </p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {services.map((s, i) => (
          <div key={s.name} className="wf-file rounded-2xl border border-white/10 bg-white/[0.03] p-5" style={vars({ "--i": i })}>
            <p className="font-mono text-xs" style={{ color: "var(--accent)" }}>{`<${toTag(s.name)} />`}</p>
            <p className="mt-2 font-medium">{s.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/55">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 5. Automation: a WhatsApp conversation ---------- */

function Bubble({ side, d, children }: { side: "in" | "out"; d: number; children: ReactNode }) {
  const out = side === "out";
  return (
    <div
      className={`wf-bubble max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm shadow ${
        out ? "self-end rounded-tr-sm bg-[#005c4b] text-white" : "self-start rounded-tl-sm bg-[#202c33] text-white/90"
      }`}
      style={vars({ "--d": d })}
    >
      {children}
      {out && (
        <span className="mt-1 flex justify-end">
          <CheckCheck className="wf-ticks h-3.5 w-3.5 text-white/45" style={vars({ "--d": d })} />
        </span>
      )}
    </div>
  );
}

export function AutomationView({ services }: { services: WorkflowService[] }) {
  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-[28px] border border-white/10 bg-[#0b141a]">
      <header className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3">
        <span className="grid h-9 w-9 place-items-center rounded-full font-semibold text-ink" style={{ background: "var(--accent)" }}>
          B
        </span>
        <div>
          <p className="text-sm font-medium">Your Business</p>
          <p className="text-[11px]" style={{ color: "var(--accent)" }}>
            online · replies instantly
          </p>
        </div>
        <span className="ml-auto" style={{ color: "var(--accent)" }}>
          <BrandIcon name="whatsapp" className="h-5 w-5" />
        </span>
      </header>
      <div className="wf-chat flex flex-col gap-2.5 p-4">
        <Bubble side="in" d={0.15}>
          Hi! I saw your post. Can you tell me more?
        </Bubble>
        {services.map((s, i) => (
          <Bubble key={s.name} side="out" d={0.55 + i * 0.35}>
            <p className="font-medium">{s.name}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-white/75">{s.desc}</p>
          </Bubble>
        ))}
        <div
          className="wf-bubble flex gap-1 self-start rounded-2xl rounded-tl-sm bg-[#202c33] px-4 py-3"
          style={vars({ "--d": 0.55 + services.length * 0.35 })}
          aria-hidden
        >
          {[0, 1, 2].map((k) => (
            <span key={k} className="wf-dot h-1.5 w-1.5 rounded-full bg-white/60" style={vars({ "--k": k })} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- 6. Business Growth Support: a network that connects ---------- */

export function GrowthView({ services }: { services: WorkflowService[] }) {
  const n = services.length;
  const nodes = services.map((_, i) => {
    const a = (-90 + (i * 360) / n) * (Math.PI / 180);
    return { x: 300 + 230 * Math.cos(a), y: 165 + 125 * Math.sin(a) };
  });
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#110d18] p-5 md:p-8">
      <svg viewBox="0 0 600 330" className="w-full" aria-hidden>
        <defs>
          <radialGradient id="wf-hub" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#d4b0ff" />
            <stop offset="1" stopColor="#8e2de2" />
          </radialGradient>
        </defs>
        {nodes.map((p, i) => (
          <line
            key={i}
            className="wf-spoke"
            pathLength={1}
            x1={300}
            y1={165}
            x2={p.x}
            y2={p.y}
            stroke="var(--accent)"
            strokeOpacity={0.55}
            strokeWidth={1.5}
            style={vars({ "--i": i })}
          />
        ))}
        <circle className="wf-hub" cx={300} cy={165} r={48} fill="url(#wf-hub)" />
        <text x={300} y={161} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={600}>
          Your
        </text>
        <text x={300} y={178} textAnchor="middle" fill="#fff" fontSize={13} fontWeight={600}>
          business
        </text>
        {nodes.map((p, i) => (
          <g key={i} className="wf-node" style={vars({ "--i": i })}>
            <circle cx={p.x} cy={p.y} r={22} fill="#1a1325" stroke="var(--accent)" strokeWidth={1.5} />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#fff" fontSize={14}>
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2">
        {services.map((s, i) => (
          <li key={s.name} className="wf-rise flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4" style={vars({ "--i": i })}>
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              {i + 1}
            </span>
            <div>
              <p className="font-medium">{s.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/55">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- 7. Specially for your industry: a golden spotlight ---------- */

export function SpecialView({ items, nicheName }: { items: string[]; nicheName: string }) {
  return (
    <div
      className="relative overflow-hidden rounded-[28px] border bg-[#140f05] p-6 md:p-10"
      style={{ borderColor: "rgba(251,191,36,0.3)" }}
    >
      <div aria-hidden className="wf-beam pointer-events-none absolute -top-1/2 left-1/2 h-[200%] w-[70%]" />
      <p className="relative text-[11px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
        Only for {nicheName}
      </p>
      <ul className="relative mt-6 space-y-4">
        {items.map((t, i) => (
          <li key={t} className="wf-star-item flex items-start gap-4" style={vars({ "--i": i })}>
            <span
              className="wf-twinkle grid h-9 w-9 shrink-0 place-items-center rounded-full"
              style={vars({ "--i": i, background: "rgba(251,191,36,0.15)", color: "var(--accent)" })}
            >
              <Star className="h-4 w-4 fill-current" />
            </span>
            <span className="pt-1.5 text-lg leading-snug text-white/90">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
