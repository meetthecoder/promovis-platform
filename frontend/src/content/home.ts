// All homepage copy lives here. Numbers, clients, testimonials and articles are
// placeholders — replace them with real ones before launch.

export const contact = {
  email: "contact@promovismarketing.com",
  phone: "+91 96642 45540",
  phoneHref: "tel:+919664245540",
  mapLabel: "Find us on Google Maps",
  mapUrl: "https://share.google/hmD5HePSRAxXZsF7r",
  whatsappUrl: `https://wa.me/919664245540?text=${encodeURIComponent(
    "Hi Promovis! I'd like to talk about a project."
  )}`,
};

export const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "#contact" },
];

export type SocialIcon = "instagram" | "facebook" | "linkedin" | "whatsapp";

export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "Instagram", href: "https://www.instagram.com/promovismarketing", icon: "instagram" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/PromoVis-Marketing/61569993772957/",
    icon: "facebook",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/promovismarketing/", icon: "linkedin" },
  { label: "WhatsApp", href: contact.whatsappUrl, icon: "whatsapp" },
];

export const marqueeWords = [
  "Brand Strategy",
  "Performance Marketing",
  "Social Media",
  "Content Production",
  "Web Design",
  "SEO",
  "Paid Ads",
  "Analytics",
];

// Words wrapped in *asterisks* are highlighted.
export const manifesto =
  "We are Promovis — a marketing studio for brands that refuse to blend in. We fuse *strategy,* *design* and *data* into campaigns people remember, and growth you can actually *measure.*";

export const stats = [
  { value: 120, suffix: "+", label: "Campaigns launched" },
  { value: 35, suffix: "+", label: "Brands partnered" },
  { value: 3, suffix: "x", label: "Average ROAS uplift" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export type ServiceIcon = "compass" | "trending" | "megaphone" | "clapperboard" | "palette";

export const services: {
  title: string;
  blurb: string;
  tags: string[];
  icon: ServiceIcon;
}[] = [
  {
    title: "Brand Strategy",
    blurb:
      "Positioning, messaging and identity systems that give your brand an unmistakable point of view.",
    tags: ["Positioning", "Messaging", "Visual identity", "Brand guidelines"],
    icon: "compass",
  },
  {
    title: "Performance Marketing",
    blurb:
      "Paid search and paid social engineered around the only number that matters: profitable growth.",
    tags: ["Meta Ads", "Google Ads", "Funnels", "CRO"],
    icon: "trending",
  },
  {
    title: "Social Media",
    blurb:
      "Always-on content and community management that turns scrollers into followers and followers into fans.",
    tags: ["Content calendar", "Short-form video", "Community", "Influencers"],
    icon: "megaphone",
  },
  {
    title: "Content Production",
    blurb:
      "Photo, video and motion crafted for the feed, the ad and the homepage, all on brand and on time.",
    tags: ["Shoots", "Video editing", "Motion graphics", "Copywriting"],
    icon: "clapperboard",
  },
  {
    title: "Web Design & Development",
    blurb:
      "Fast, beautiful websites built to convert, and measured from the very first click.",
    tags: ["UX / UI", "Next.js", "Landing pages", "Analytics"],
    icon: "palette",
  },
];

export const projects: {
  client: string;
  title: string;
  tags: string[];
  year: string;
  mark: string;
  gradient: string;
  /** Optional: path to a real image in /public, e.g. "/work/luxe.jpg". Replaces the generated poster. */
  image?: string;
}[] = [
  {
    client: "Luxe Studios",
    title: "Rebrand & launch campaign",
    tags: ["Branding", "Social"],
    year: "2026",
    mark: "Lx",
    gradient:
      "radial-gradient(70% 70% at 30% 20%, #b67cff 0%, transparent 60%), linear-gradient(135deg, #3b0f73, #120a1f)",
  },
  {
    client: "Elevate Co.",
    title: "E-commerce growth engine",
    tags: ["Performance", "Web"],
    year: "2026",
    mark: "El",
    gradient:
      "radial-gradient(60% 60% at 70% 30%, #5eead4 0%, transparent 60%), linear-gradient(135deg, #0f3d3a, #07151a)",
  },
  {
    client: "Horizon Labs",
    title: "Product launch film",
    tags: ["Content", "Video"],
    year: "2025",
    mark: "Hz",
    gradient:
      "radial-gradient(70% 70% at 50% 80%, #ff7a45 0%, transparent 60%), linear-gradient(160deg, #3a0d1f, #120709)",
  },
  {
    client: "Northwind Coffee",
    title: "Always-on social",
    tags: ["Social", "Content"],
    year: "2025",
    mark: "Nw",
    gradient:
      "radial-gradient(60% 60% at 30% 70%, #fbbf24 0%, transparent 60%), linear-gradient(135deg, #3d2a0f, #140d05)",
  },
  {
    client: "Atlas Fitness",
    title: "Lead-generation funnel",
    tags: ["Paid ads", "CRO"],
    year: "2025",
    mark: "At",
    gradient:
      "radial-gradient(60% 60% at 70% 60%, #60a5fa 0%, transparent 60%), linear-gradient(135deg, #0f1f45, #070b16)",
  },
];

export const processSteps = [
  {
    title: "Discover",
    time: "Week 1",
    copy: "We dig into your brand, market, competitors and customers until we know exactly where the opportunity is.",
    points: ["Brand & market audit", "Audience research", "Goals & KPIs"],
  },
  {
    title: "Strategize",
    time: "Week 2",
    copy: "A sharp plan: positioning, channel mix, creative direction and a budget built around results.",
    points: ["Positioning", "Channel plan", "Creative direction"],
  },
  {
    title: "Create",
    time: "Weeks 3–5",
    copy: "Designers, writers and producers bring the strategy to life across every single touchpoint.",
    points: ["Identity & design", "Content production", "Website & landing pages"],
  },
  {
    title: "Launch & Scale",
    time: "Ongoing",
    copy: "We go live, measure everything and keep optimizing so growth compounds month after month.",
    points: ["Campaign launch", "Testing & optimization", "Monthly reporting"],
  },
];

export const testimonials = [
  {
    quote:
      "Promovis transformed our online presence completely. Within one quarter our engagement had more than doubled, and it hasn't slowed down since.",
    name: "Sarah Mitchell",
    role: "CEO",
    company: "Luxe Studios",
  },
  {
    quote:
      "Working with Promovis felt like adding a senior team overnight. Their strategy is sharp and their creative is second to none.",
    name: "James Rivera",
    role: "Marketing Director",
    company: "Elevate Co.",
  },
  {
    quote:
      "From the first workshop to launch day, every step was handled with precision and real creativity. Our brand finally looks like who we are.",
    name: "Elena Chen",
    role: "Founder",
    company: "Horizon Labs",
  },
];

export const posts = [
  {
    category: "Branding",
    title: "Why your brand needs a point of view, not just a logo",
    read: "5 min read",
    date: "Nov 12, 2026",
    gradient:
      "radial-gradient(70% 70% at 25% 25%, #b67cff 0%, transparent 60%), linear-gradient(135deg, #2a0b52, #0e0816)",
  },
  {
    category: "Performance",
    title: "The creative-first approach to paid social",
    read: "7 min read",
    date: "Oct 28, 2026",
    gradient:
      "radial-gradient(70% 70% at 75% 30%, #5eead4 0%, transparent 60%), linear-gradient(135deg, #0b2e2c, #060f12)",
  },
  {
    category: "Social",
    title: "Short-form video: a playbook for small teams",
    read: "4 min read",
    date: "Oct 9, 2026",
    gradient:
      "radial-gradient(70% 70% at 50% 75%, #ff7a45 0%, transparent 60%), linear-gradient(135deg, #3a0d1f, #120709)",
  },
];
