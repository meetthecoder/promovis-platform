import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import Cursor from "@/components/fx/Cursor";
import { SiteProvider } from "@/components/fx/SiteProvider";
import WhatsAppButton from "@/components/fx/WhatsAppButton";
import { getSite } from "@/lib/cms";
import "./globals.css";

const sans = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Promovis Marketing — We make brands impossible to ignore",
  description:
    "Promovis is a digital marketing agency for brand strategy, performance marketing, social media, content production and web design.",
};

export const viewport: Viewport = {
  themeColor: "#0b0a0f",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await getSite();
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body className="bg-ink font-sans text-white selection:bg-brand selection:text-white">
        <SiteProvider value={site}>
          {children}
          <WhatsAppButton />
        </SiteProvider>
        <Cursor />
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[150]" />
      </body>
    </html>
  );
}
