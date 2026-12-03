import type { Status } from "@/content/portfolio";

type Tone = "dark" | "case" | "inverse";

const STYLES: Record<Tone, Record<Status, string>> = {
  inverse: {
    Completed: "bg-(--cs-bg) text-(--cs-accent) border-(--cs-bg)",
    "In progress": "bg-white/15 text-white border-white/40",
    Drafted: "border-white/30 text-white/75",
  },
  dark: {
    Completed: "bg-brand text-white border-brand",
    "In progress": "bg-brand-light/15 text-brand-light border-brand-light/40",
    Drafted: "border-white/25 text-white/70",
  },
  case: {
    Completed: "bg-(--cs-accent) text-(--cs-bg) border-(--cs-accent)",
    "In progress": "bg-(--cs-tint) text-(--cs-accent) border-(--cs-soft)",
    Drafted: "border-(--cs-line) text-(--cs-muted)",
  },
};

export default function StatusPill({ status, tone = "case" }: { status: Status; tone?: Tone }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] ${STYLES[tone][status]}`}
    >
      {status === "In progress" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {status === "Completed" && <span aria-hidden>✓</span>}
      {status}
    </span>
  );
}
