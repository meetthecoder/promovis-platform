"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import { useSite } from "@/components/fx/SiteProvider";
import { SocialLinks } from "@/components/fx/SocialIcons";
import { delay } from "@/lib/scroll";
import ContactForm from "./ContactForm";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { contact } = useSite();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const details = [
    { icon: Mail, label: "Email us", text: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Call us", text: contact.phone, href: contact.phoneHref },
    { icon: MapPin, label: "Visit us", text: contact.mapLabel, href: contact.mapUrl, external: true },
  ].filter((d) => d.href);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative -mt-10 overflow-hidden rounded-t-[40px] bg-ink px-5 py-28 md:-mt-16 md:rounded-t-[64px] md:px-10 md:py-40"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(640px circle at var(--x, 70%) var(--y, 40%), rgba(142,45,226,0.38), transparent 60%)",
        }}
      />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="relative mx-auto max-w-[1440px]">
        <Eyebrow index="07" label="Let's talk" />
        <h2 className="mt-8 text-[17vw] font-medium leading-[0.88] tracking-[-0.055em] md:text-[9vw]">
          <Lines
            lines={[
              "Got an idea?",
              <>
                Let&rsquo;s make it <em className="font-serif font-normal italic text-brand-light">loud.</em>
              </>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="flex flex-col gap-10">
            <p data-reveal="up" className="max-w-md text-lg leading-relaxed text-white/60">
              Tell us where you want your brand to go. We&rsquo;ll reply with honest thoughts and a clear next step,
              with no pressure and no jargon.
            </p>
            <ul className="space-y-6">
              {details.map((d, i) => (
                <li key={d.label} data-reveal="up" style={delay(100 + i * 100)}>
                  <a
                    href={d.href}
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-5"
                  >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/15 text-brand-light transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.3em] text-white/40">{d.label}</span>
                      <span className="link-underline mt-1 inline-block break-all text-xl md:text-2xl">{d.text}</span>
                    </span>
                    {d.external && (
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-transform duration-500 group-hover:rotate-45" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <div data-reveal="up" style={delay(400)}>
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-white/40">Follow us</p>
              <SocialLinks />
            </div>
          </div>

          <div data-reveal="zoom" style={delay(150)}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
