import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Lines from "@/components/fx/Lines";
import type { CaseStudy as Study } from "@/content/portfolio";
import { delay } from "@/lib/scroll";
import Journey from "./Journey";
import StatusPill from "./StatusPill";

const label = "text-[11px] font-medium uppercase tracking-[0.28em] text-(--cs-muted)";

const rgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const alpha = (hex: string, a: number) => `rgba(${rgb(hex).join(", ")}, ${a})`;
const towardWhite = (hex: string, t: number) =>
  `rgb(${rgb(hex)
    .map((c) => Math.round(c + (255 - c) * t))
    .join(", ")})`;

export default function CaseStudy({ study, index }: { study: Study; index: number }) {
  const { bg, ink, accent, soft } = study.theme;
  const vars = {
    "--cs-bg": bg,
    "--cs-ink": ink,
    "--cs-accent": accent,
    "--cs-soft": soft,
    "--cs-muted": alpha(ink, 0.64),
    "--cs-line": alpha(ink, 0.16),
    "--cs-tint": alpha(accent, 0.12),
    "--cs-card": towardWhite(bg, 0.55),
  } as CSSProperties;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      id={study.slug}
      style={vars}
      className="relative rounded-t-[40px] bg-(--cs-bg) px-5 pb-32 pt-20 text-(--cs-ink) md:rounded-t-[64px] md:px-10 md:pb-44 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Cover */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--cs-line) pb-6">
          <span data-reveal="up" className={label}>
            Case study {num} · {study.industry}
          </span>
          <span data-reveal="up" className={label}>
            {study.location} · {study.year}
          </span>
        </div>

        <h2 className="mt-14 text-[14vw] font-medium leading-[0.9] tracking-[-0.055em] md:mt-20 md:text-[9vw]">
          <Lines lines={[study.client]} />
        </h2>
        <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-[1.3fr_1fr] md:items-end">
          <p data-reveal="up" className="font-serif text-[8vw] italic leading-[1.05] text-(--cs-accent) md:text-[3.4vw]">
            {study.title}.
          </p>
          <dl data-reveal="up" style={delay(120)} className="grid grid-cols-2 gap-x-6 gap-y-6">
            <div>
              <dt className={label}>Role</dt>
              <dd className="mt-2">{study.role}</dd>
            </div>
            <div>
              <dt className={label}>Audience</dt>
              <dd className="mt-2">{study.audience.join(", ")}</dd>
            </div>
            <div>
              <dt className={label}>Services</dt>
              <dd className="mt-2">{study.services.length} disciplines</dd>
            </div>
            <div>
              <dt className={label}>Status</dt>
              <dd className="mt-2">
                <StatusPill status={study.status} />
              </dd>
            </div>
          </dl>
        </div>

        {/* Brand DNA strip */}
        <div
          data-reveal="zoom"
          className="mt-16 flex h-40 overflow-hidden rounded-[28px] border border-(--cs-line) md:mt-24 md:h-56"
        >
          {study.palette.map((c, i) => (
            <div
              key={c.hex}
              className={`flex flex-col justify-end p-5 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:grow-[1.8] md:p-8 ${
                i === 0 ? "grow-[1.4]" : "grow"
              }`}
              style={{ background: c.hex }}
            >
              <span className={`text-sm font-medium ${i === 0 ? "text-(--cs-ink)" : "text-white"}`}>{c.name}</span>
              <span className={`font-mono text-xs ${i === 0 ? "text-(--cs-muted)" : "text-white/70"}`}>{c.hex}</span>
            </div>
          ))}
        </div>

        {/* Brief & approach */}
        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-2 md:gap-20">
          <div data-reveal="up">
            <p className={label}>The brief</p>
            <p className="mt-5 text-xl leading-relaxed md:text-2xl">{study.brief}</p>
          </div>
          <div data-reveal="up" style={delay(120)}>
            <p className={label}>Our approach</p>
            <p className="mt-5 text-xl leading-relaxed md:text-2xl">{study.approach}</p>
          </div>
        </div>

        {/* Facts */}
        <div className="mt-20 grid grid-cols-2 border-y border-(--cs-line) md:mt-28 md:grid-cols-4">
          {study.facts.map((f, i) => (
            <div
              key={f.label}
              data-reveal="up"
              style={delay(i * 90)}
              className={`py-8 md:py-10 ${i % 2 ? "pl-6" : "pr-6"} md:px-8 ${i > 0 ? "md:border-l md:border-(--cs-line)" : "md:pl-0"}`}
            >
              <p className="font-serif text-6xl leading-none text-(--cs-accent) md:text-7xl">{f.value}</p>
              <p className="mt-3 text-sm text-(--cs-muted)">{f.label}</p>
            </div>
          ))}
        </div>

        {/* Journey */}
        <div className="mt-28 md:mt-40">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <div>
              <p data-reveal="up" className={label}>
                The journey
              </p>
              <h3 className="mt-5 text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[5vw]">
                <Lines
                  lines={[
                    `${String(study.journey.length).padStart(2, "0")} steps,`,
                    <>
                      one <em className="font-serif font-normal italic text-(--cs-accent)">consistent voice.</em>
                    </>,
                  ]}
                />
              </h3>
            </div>
            <p data-reveal="up" style={delay(150)} className="max-w-md text-lg leading-relaxed text-(--cs-muted)">
              Follow the line. Each step shows what we did, what it looks like, and where it stands today.
            </p>
          </div>
          <div className="mt-10 md:mt-16">
            <Journey study={study} />
          </div>
        </div>

        {/* Topics */}
        <div className="mt-24 md:mt-36">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal="up" className={label}>
                Content map
              </p>
              <h3 className="mt-5 text-[11vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[4.4vw]">
                <Lines
                  lines={[
                    <>
                      What we <em className="font-serif font-normal italic text-(--cs-accent)">talk about.</em>
                    </>,
                  ]}
                />
              </h3>
            </div>
            <p data-reveal="up" className="max-w-sm text-(--cs-muted)">
              {study.topics.length} themes, each built around a real question patients and families ask.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {study.topics.map((t, i) => (
              <div
                key={t.group}
                data-reveal="up"
                style={delay((i % 4) * 90)}
                className="group rounded-[24px] border border-(--cs-line) bg-(--cs-card) p-6 transition-all duration-500 hover:-translate-y-1 hover:border-(--cs-soft)"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-(--cs-soft)">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-2 w-2 rounded-full bg-(--cs-soft) transition-transform duration-500 group-hover:scale-150" />
                </div>
                <p className="mt-6 font-serif text-2xl leading-tight text-(--cs-accent)">{t.group}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-(--cs-muted)">
                  {t.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="mt-24 md:mt-32">
          <p data-reveal="up" className={label}>
            Services delivered
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {study.services.map((s, i) => (
              <span
                key={s}
                data-reveal="zoom"
                style={delay(i * 60)}
                className="rounded-full border border-(--cs-line) px-5 py-2.5 text-base transition-colors duration-300 hover:border-(--cs-accent) hover:bg-(--cs-accent) hover:text-(--cs-bg) md:text-lg"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Where it stands */}
        <div className="mt-24 rounded-[32px] bg-(--cs-accent) p-8 text-(--cs-bg) md:mt-32 md:p-14">
          <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] opacity-70">Where it stands</p>
              <p className="mt-5 font-serif text-4xl leading-[1.05] md:text-5xl">
                Honest status,
                <br />
                no inflated numbers.
              </p>
              <p className="mt-6 max-w-sm opacity-75">
                We only publish results we can verify. Performance figures will be added once campaigns are live and
                measured.
              </p>
              {study.website && (
                <a
                  href={study.website.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-(--cs-bg) py-2 pl-5 pr-2 text-sm font-medium text-(--cs-accent)"
                >
                  Visit {study.website.label}
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-(--cs-accent) text-(--cs-bg) transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              )}
            </div>
            <ul className="divide-y divide-white/15 self-end">
              {study.standing.map((s) => (
                <li key={s.label} className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.25em] opacity-60">{s.label}</p>
                    <p className="mt-1 text-xl md:text-2xl">{s.value}</p>
                  </div>
                  <StatusPill status={s.status} tone="inverse" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
