"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import { useSite } from "@/components/fx/SiteProvider";
import { SocialLinks } from "@/components/fx/SocialIcons";
import { navLinks } from "@/content/home";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Navbar() {
  const { contact } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden ? "-translate-y-full" : ""
        } ${scrolled ? "bg-ink/70 backdrop-blur-xl" : ""}`}
      >
        <div
          className={`relative mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-[height] duration-500 md:px-10 ${
            scrolled ? "h-16" : "h-28 md:h-36"
          }`}
        >
          <a
            href="#contact"
            className="group hidden items-center gap-2.5 rounded-full border border-white/15 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-white/50 hover:text-white sm:flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-light opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-light" />
            </span>
            Available for projects
          </a>
          <span className="w-10 sm:hidden" />

          <Link
            href="/#top"
            aria-label="Promovis Marketing — home"
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[height,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scrolled ? "h-11 w-11" : "h-[92px] w-[95px] md:h-[118px] md:w-[122px]"
            }`}
          >
            <Image
              src="/logo-light.png"
              alt="Promovis Marketing"
              fill
              sizes="122px"
              loading="eager"
              className={`object-contain transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src="/logo-mark-light.png"
              alt=""
              fill
              sizes="44px"
              className={`object-contain transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
            />
          </Link>

          <button
            onClick={() => setOpen(true)}
            className="group flex items-center gap-3 rounded-full border border-white/15 py-1.5 pl-4 pr-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-white/50 hover:text-white"
            aria-label="Open menu"
          >
            Menu
            <span className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] rounded-full bg-white">
              <span className="h-[1.5px] w-3.5 bg-ink transition-all duration-300 group-hover:w-2" />
              <span className="h-[1.5px] w-2 bg-ink transition-all duration-300 group-hover:w-3.5" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-ink"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="pointer-events-none absolute -right-[20vmax] -top-[20vmax] h-[60vmax] w-[60vmax] rounded-full bg-brand/25 blur-[140px]" />

            <div className="relative mx-auto flex h-24 w-full max-w-[1440px] shrink-0 items-center justify-between px-5 md:px-10">
              <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">Menu</span>
              <span className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2">
                <Image src="/logo-mark-light.png" alt="" fill sizes="48px" className="object-contain" />
              </span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-500 hover:rotate-90 hover:border-white"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 gap-12 px-5 pb-10 pt-6 md:grid-cols-[1.5fr_1fr] md:items-end md:px-10 md:pb-14">
              <nav>
                <ul>
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      className="overflow-hidden"
                      initial={{ y: 90, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline gap-4 py-1 md:gap-6"
                      >
                        <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                        <span className="text-[12vw] font-medium leading-[1] tracking-[-0.045em] text-white/80 transition-all duration-500 group-hover:translate-x-3 group-hover:text-white md:text-[5.6vw]">
                          {link.label}
                        </span>
                        <ArrowUpRight className="h-6 w-6 -translate-x-3 text-brand-light opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:h-10 md:w-10" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="space-y-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <div>
                  <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-white/40">Get in touch</p>
                  <a href={`mailto:${contact.email}`} className="link-underline text-xl md:text-3xl">
                    {contact.email}
                  </a>
                  <a href={contact.phoneHref} className="link-underline mt-2 block w-fit text-white/60 hover:text-white">
                    {contact.phone}
                  </a>
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex w-fit items-center gap-2 text-white/60 hover:text-white"
                  >
                    <MapPin className="h-4 w-4 text-brand-light" />
                    <span className="link-underline">{contact.mapLabel}</span>
                  </a>
                </div>
                <div>
                  <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-white/40">Follow</p>
                  <SocialLinks labels />

                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
