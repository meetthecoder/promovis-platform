"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import Eyebrow from "@/components/fx/Eyebrow";
import Lines from "@/components/fx/Lines";
import Magnetic from "@/components/fx/Magnetic";
import { SocialLinks } from "@/components/fx/SocialIcons";
import { contact } from "@/content/home";
import { delay } from "@/lib/scroll";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);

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

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden rounded-t-[40px] bg-ink px-5 -mt-10 py-28 md:-mt-16 md:rounded-t-[64px] md:px-10 md:py-44"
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
        <h2 className="mt-8 text-[17vw] font-medium leading-[0.88] tracking-[-0.055em] md:text-[10.5vw]">
          <Lines
            lines={[
              "Got an idea?",
              <>
                Let&rsquo;s make it <em className="font-serif font-normal italic text-brand-light">loud.</em>
              </>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[auto_1fr] md:items-center md:gap-20">
          <div data-reveal="zoom">
            <Magnetic strength={0.45}>
              <a
                href={`mailto:${contact.email}`}
                className="grid h-44 w-44 place-items-center rounded-full bg-brand text-center text-base font-medium shadow-[0_0_80px_rgba(142,45,226,0.55)] transition-colors duration-300 hover:bg-white hover:text-ink md:h-56 md:w-56 md:text-lg"
              >
                <span className="flex flex-col items-center gap-2">
                  Start a project
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </a>
            </Magnetic>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <div data-reveal="up" style={delay(100)} className="md:col-span-2">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-white/40">Email us</p>
              <a href={`mailto:${contact.email}`} className="link-underline text-[5.6vw] md:text-4xl">
                {contact.email}
              </a>
            </div>
            <div data-reveal="up" style={delay(200)}>
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-white/40">Call us</p>
              <a href={contact.phoneHref} className="link-underline text-2xl md:text-3xl">
                {contact.phone}
              </a>
            </div>
            <div data-reveal="up" style={delay(300)}>
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-white/40">Visit us</p>
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-2xl md:text-3xl"
              >
                <MapPin className="h-6 w-6 text-brand-light" />
                <span className="link-underline">Google Maps</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </div>
            <div data-reveal="up" style={delay(400)} className="md:col-span-2">
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-white/40">Follow us</p>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
