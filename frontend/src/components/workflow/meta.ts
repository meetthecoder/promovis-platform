import {
  Aperture,
  Briefcase,
  Building,
  Car,
  ChartLine,
  CodeXml,
  Cpu,
  Dumbbell,
  Factory,
  Gem,
  GraduationCap,
  MessageCircle,
  Rocket,
  Share2,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import type { StageKey } from "@/content/workflow";

export type StageMeta = {
  key: StageKey | "special";
  short: string;
  title: string;
  tagline: string;
  accent: string;
  icon: typeof Aperture;
};

// Stage descriptions come from the "How to read this page" section of the services document.
export const STAGES: Record<StageKey | "special", StageMeta> = {
  shoot: {
    key: "shoot",
    short: "Shoot",
    title: "Photography & Videography",
    tagline:
      "Photos and videos made by our in-house team at your premises, on location, or in our studio. The raw material for your ads, website and social media.",
    accent: "#f5c26b",
    icon: Aperture,
  },
  social: {
    key: "social",
    short: "Social",
    title: "Social Media Marketing",
    tagline:
      "Only the platforms your customers actually use, with content planned, designed, posted and managed every month.",
    accent: "#ff5fa2",
    icon: Share2,
  },
  performance: {
    key: "performance",
    short: "Ads",
    title: "Performance Marketing",
    tagline:
      "Paid ads, SEO and lead generation built to bring enquiries, bookings and sales you can count, with clear reports on what each rupee returned.",
    accent: "#2dd4bf",
    icon: ChartLine,
  },
  web: {
    key: "web",
    short: "Web",
    title: "Web & App Development",
    tagline: "Websites, online stores, landing pages and apps designed and built in-house, then kept fast and secure.",
    accent: "#60a5fa",
    icon: CodeXml,
  },
  automation: {
    key: "automation",
    short: "Automate",
    title: "Automation & Marketing Services",
    tagline:
      "WhatsApp Business API, AI chat assistants, market research and day-to-day campaign management, so no lead goes unanswered.",
    accent: "#25d366",
    icon: MessageCircle,
  },
  growth: {
    key: "growth",
    short: "Grow",
    title: "Business Growth Support",
    tagline:
      "Help beyond marketing: consultation, scaling plans, vendor support, B2B introductions, distribution networks, and moving a business online or offline.",
    accent: "#b67cff",
    icon: Rocket,
  },
  special: {
    key: "special",
    short: "Extras",
    title: "Specially for your industry",
    tagline: "The extras this kind of business needs, beyond the six core services.",
    accent: "#fbbf24",
    icon: Sparkles,
  },
};

export const STAGE_ORDER: StageKey[] = ["shoot", "social", "performance", "web", "automation", "growth"];

export const CATEGORY_META: Record<string, { icon: typeof Aperture; accent: string }> = {
  "healthcare-medical": { icon: Stethoscope, accent: "#5eead4" },
  "real-estate-construction-interiors": { icon: Building, accent: "#fbbf24" },
  "manufacturing-logistics-exports": { icon: Factory, accent: "#94a3b8" },
  technology: { icon: Cpu, accent: "#60a5fa" },
  "education-careers": { icon: GraduationCap, accent: "#f472b6" },
  "fashion-jewellery-retail": { icon: Gem, accent: "#f9a8d4" },
  "hospitality-food-travel-events": { icon: UtensilsCrossed, accent: "#fb923c" },
  "fitness-beauty-wellness": { icon: Dumbbell, accent: "#4ade80" },
  "professional-financial-services": { icon: Briefcase, accent: "#c4b5fd" },
  automobile: { icon: Car, accent: "#f87171" },
};

export const categoryMeta = (slug: string) => CATEGORY_META[slug] ?? { icon: Sparkles, accent: "#b67cff" };
