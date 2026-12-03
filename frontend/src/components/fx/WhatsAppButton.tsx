"use client";

import { BrandIcon } from "./SocialIcons";
import { useSite } from "./SiteProvider";

export default function WhatsAppButton() {
  const { contact } = useSite();
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Promovis on WhatsApp"
      className="group fixed bottom-5 right-5 z-[90] flex items-center md:bottom-7 md:right-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-ink opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" />
        <BrandIcon name="whatsapp" className="relative h-7 w-7" />
      </span>
    </a>
  );
}
