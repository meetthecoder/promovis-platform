"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { categoryMeta, STAGES, STAGE_ORDER } from "./meta";

export type NicheCard = { slug: string; name: string; category: string; intro: string; services: number };
export type CategoryChip = { slug: string; name: string; count: number };

function Card({ niche, index }: { niche: NicheCard; index: number }) {
  const { icon: Icon, accent } = categoryMeta(niche.category);
  return (
    <Link
      href={`/workflow/${niche.slug}`}
      data-cursor="Open"
      className="group relative flex min-h-[230px] flex-col justify-between gap-6 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.05]"
      style={{ animation: `wf-card-in .6s cubic-bezier(0.16,1,0.3,1) ${Math.min(index, 12) * 40}ms both` }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
        style={{ background: accent }}
      />
      <div className="relative flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15" style={{ color: accent }}>
          <Icon className="h-5 w-5" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
      </div>
      <div className="relative">
        <h3 className="text-2xl font-medium leading-tight tracking-[-0.02em]">{niche.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/50">{niche.intro}</p>
      </div>
      <div className="relative flex items-center justify-between text-xs text-white/45">
        <span className="flex gap-1.5" aria-hidden>
          {STAGE_ORDER.map((k, i) => (
            <span
              key={k}
              className="h-2 w-2 rounded-full bg-white/15 transition-all duration-300 group-hover:scale-125"
              style={{ transitionDelay: `${i * 60}ms`, ["--c" as string]: STAGES[k].accent }}
              data-stage-dot
            />
          ))}
        </span>
        <span>{niche.services} services</span>
      </div>
    </Link>
  );
}

export default function NichePicker({ niches, categories }: { niches: NicheCard[]; categories: CategoryChip[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return niches.filter(
      (n) =>
        (category === "all" || n.category === category) &&
        (!q || n.name.toLowerCase().includes(q) || n.intro.toLowerCase().includes(q))
    );
  }, [niches, query, category]);

  const grouped = category === "all" && !query.trim();

  return (
    <section id="industries" className="relative scroll-mt-24 bg-ink px-5 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="sticky top-3 z-30 -mx-2 rounded-[28px] border border-white/10 bg-ink/80 p-3 backdrop-blur-xl md:top-4">
          <label className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 focus-within:border-brand-light">
            <Search className="h-5 w-5 shrink-0 text-white/40" />
            <span className="sr-only">Search your industry</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your business, e.g. dental, hotel, solar…"
              className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/35"
            />
          </label>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {[{ slug: "all", name: "All industries", count: niches.length }, ...categories].map((c) => {
              const on = category === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCategory(c.slug)}
                  aria-pressed={on}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                    on ? "border-white bg-white text-ink" : "border-white/15 text-white/65 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {c.name} <span className={on ? "text-ink/50" : "text-white/35"}>{c.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-serif text-4xl italic text-brand-light">No match yet.</p>
            <p className="mt-4 text-white/55">
              Every business is different. Tell us about yours and we&rsquo;ll build its workflow.
            </p>
            <a href="#contact" className="link-underline mt-6 inline-block text-white">
              Talk to us
            </a>
          </div>
        )}

        {grouped ? (
          categories.map((c) => {
            const { icon: Icon, accent } = categoryMeta(c.slug);
            const items = filtered.filter((n) => n.category === c.slug);
            return (
              <div key={c.slug} className="mt-20 first:mt-14">
                <div className="mb-8 flex items-center gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full" style={{ background: `${accent}22`, color: accent }}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">{c.name}</h2>
                  <span className="text-sm text-white/35">{c.count}</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((n, i) => (
                    <Card key={n.slug} niche={n} index={i} />
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <div key={`${category}-${query}`} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((n, i) => (
              <Card key={n.slug} niche={n} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
