"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, MapPin } from "lucide-react";
import Magnetic from "@/components/fx/Magnetic";
import { BrandIcon } from "@/components/fx/SocialIcons";
import { useSite } from "@/components/fx/SiteProvider";
import { navLinks } from "@/content/home";

export default function Footer() {
  const { contact, socials } = useSite();
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative overflow-hidden bg-ink px-5 pt-20 md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-14 border-t border-white/10 pt-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="relative h-28 w-[116px]">
              <Image src="/logo-light.png" alt="Promovis Marketing" fill sizes="116px" className="object-contain object-left" />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/45">
              A digital marketing studio crafting bold brands and growth that compounds.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-white/35">Navigate</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-white/70 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-white/35">Follow</p>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-fit items-center gap-3 text-white/70 hover:text-white"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink">
                      <BrandIcon name={s.icon} className="h-4 w-4" />
                    </span>
                    <span className="link-underline">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-10">
            <div>
              <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-white/35">Contact</p>
              <a href={`mailto:${contact.email}`} className="link-underline block text-white/70 hover:text-white">
                {contact.email}
              </a>
              <a href={contact.phoneHref} className="link-underline mt-2.5 inline-block text-white/70 hover:text-white">
                {contact.phone}
              </a>
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex items-center gap-2 text-white/70 hover:text-white"
              >
                <MapPin className="h-4 w-4 text-brand-light" />
                <span className="link-underline">{contact.mapLabel}</span>
              </a>
            </div>
            <Magnetic>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group flex items-center gap-3 text-sm text-white/70 hover:text-white"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-ink">
                  <ArrowUp className="h-4 w-4" />
                </span>
                Back to top
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 text-xs text-white/35">
          <p>&copy; {year} Promovis Marketing. All rights reserved.</p>
          <p>Strategy · Design · Growth</p>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-6 select-none bg-gradient-to-b from-white/20 to-transparent bg-clip-text text-center text-[19vw] font-semibold leading-[0.78] tracking-[-0.07em] text-transparent"
      >
        PROMOVIS
      </p>
    </footer>
  );
}
