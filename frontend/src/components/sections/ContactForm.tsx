"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { useSite } from "@/components/fx/SiteProvider";

const API = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api").replace(/\/$/, "");

type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "form", string>>;

const field =
  "w-full border-b border-white/15 bg-transparent py-3 text-lg text-white outline-none transition-colors placeholder:text-white/25 focus:border-brand-light aria-[invalid=true]:border-red-400";
const label = "text-[11px] font-medium uppercase tracking-[0.25em] text-white/45";

function Chips({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="mt-3 flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(active ? "" : o.value)}
            className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
              active
                ? "border-brand bg-brand text-white shadow-[0_0_24px_rgba(142,45,226,0.45)]"
                : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export default function ContactForm() {
  const { serviceOptions, budgetOptions, contact } = useSite();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [sentName, setSentName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setErrors({});
    setState("sending");
    try {
      const res = await fetch(`${API}/enquiries/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service, budget, source: window.location.pathname }),
      });
      if (res.status === 201) {
        setSentName(data.name.split(" ")[0]);
        setState("sent");
        form.reset();
        setService("");
        setBudget("");
        return;
      }
      if (res.status === 400) {
        const body = (await res.json()) as Record<string, string[]>;
        setErrors(Object.fromEntries(Object.entries(body).map(([k, v]) => [k, v[0]])) as Errors);
      } else if (res.status === 429) {
        setErrors({ form: "You've sent a few messages already. Please try again later, or message us on WhatsApp." });
      } else {
        throw new Error(String(res.status));
      }
    } catch {
      setErrors({ form: `We couldn't send your message right now. Please email ${contact.email} or message us on WhatsApp.` });
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div className="flex min-h-[520px] flex-col items-start justify-center rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur md:p-12">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand shadow-[0_0_50px_rgba(142,45,226,0.6)]">
          <Check className="h-8 w-8" />
        </span>
        <p className="mt-8 text-4xl font-medium tracking-[-0.03em] md:text-5xl">
          Thanks{sentName ? `, ${sentName}` : ""}!
        </p>
        <p className="mt-4 max-w-sm text-lg leading-relaxed text-white/60">
          Your message is with our team. We&rsquo;ll get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="link-underline mt-10 text-sm text-white/70 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`err-${k}`} className="mt-2 text-sm text-red-300">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur md:p-10"
    >
      <p className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">Tell us about your project</p>
      <p className="mt-2 text-white/50">A few details help us come back with the right ideas.</p>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Your name *
          </label>
          <input id="cf-name" name="name" required autoComplete="name" className={field}
            aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "err-name" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            Email *
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={field}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "err-email" : undefined} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            Phone / WhatsApp
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field}
            aria-invalid={Boolean(errors.phone)} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>
            Company / brand
          </label>
          <input id="cf-company" name="company" autoComplete="organization" className={field} />
        </div>
      </div>

      {serviceOptions.length > 0 && (
        <div className="mt-8">
          <span className={label}>I&rsquo;m interested in</span>
          <Chips
            name="Service"
            options={[...serviceOptions.map((s) => ({ value: s, label: s })), { value: "Something else", label: "Something else" }]}
            value={service}
            onChange={setService}
          />
        </div>
      )}

      <div className="mt-8">
        <span className={label}>Budget</span>
        <Chips name="Budget" options={budgetOptions} value={budget} onChange={setBudget} />
      </div>

      <div className="mt-8">
        <label htmlFor="cf-message" className={label}>
          Message *
        </label>
        <textarea id="cf-message" name="message" required rows={4} placeholder="Goals, timelines, anything useful…"
          className={`${field} resize-none`} aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined} />
        {err("message")}
      </div>

      {/* Hidden from people; bots tend to fill it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {errors.form && <p className="mt-6 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">{errors.form}</p>}

      <button
        type="submit"
        disabled={state === "sending"}
        className="group mt-10 flex w-full items-center justify-between rounded-full bg-brand py-2 pl-7 pr-2 text-base font-medium transition-colors duration-300 hover:bg-white hover:text-ink disabled:opacity-70 md:w-auto md:gap-10"
      >
        {state === "sending" ? "Sending…" : "Send enquiry"}
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-white">
          {state === "sending" ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <ArrowUpRight className="h-5 w-5" />}
        </span>
      </button>
    </form>
  );
}
