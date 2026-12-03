import { cacheLife, cacheTag } from "next/cache";
import * as fallback from "@/content/home";
import type { ServiceIcon, SocialIcon } from "@/content/home";
import { caseStudies as fallbackCaseStudies, type CaseStudy } from "@/content/portfolio";
import { presetGradient } from "./presets";

// Content comes from the Django admin. Every fetch is cached under the "cms" tag, which the
// backend clears on save (see app/api/revalidate). If the backend is unreachable, the built-in
// content is served and retried within a minute.

const API = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api").replace(/\/$/, "");

export type Contact = {
  email: string;
  phone: string;
  phoneHref: string;
  mapLabel: string;
  mapUrl: string;
  whatsappUrl: string;
};
export type Social = { label: string; href: string; icon: SocialIcon };
export type SiteData = {
  contact: Contact;
  socials: Social[];
  serviceOptions: string[];
  budgetOptions: { value: string; label: string }[];
};
export type Service = { title: string; blurb: string; tags: string[]; icon: ServiceIcon };
export type Project = {
  client: string;
  title: string;
  tags: string[];
  year: string;
  mark: string;
  gradient: string;
  image?: string | null;
  link?: string;
};
export type Stat = { value: number; suffix: string; label: string };
export type ProcessStep = { title: string; time: string; copy: string; points: string[] };
export type Testimonial = { quote: string; name: string; role: string; company: string };
export type PostSummary = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  read: string;
  date: string;
  publishedAt: string;
  gradient: string;
  image?: string | null;
};
export type Post = PostSummary & { body: string };
export type HomeData = {
  manifesto: string;
  marqueeWords: string[];
  stats: Stat[];
  services: Service[];
  projects: Project[];
  processSteps: ProcessStep[];
  testimonials: Testimonial[];
  posts: PostSummary[];
};

type ApiPost = Omit<PostSummary, "gradient"> & { color: string };
type ApiProject = Omit<Project, "gradient"> & { color: string };

const toPost = ({ color, ...p }: ApiPost): PostSummary => ({ ...p, gradient: presetGradient(color) });

async function getJSON<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`CMS ${path} responded ${res.status}`);
  return res.json() as Promise<T>;
}

const FALLBACK_SITE: SiteData = {
  contact: fallback.contact,
  socials: fallback.socials,
  serviceOptions: fallback.services.map((s) => s.title),
  budgetOptions: [
    { value: "under_50k", label: "Under ₹50,000" },
    { value: "50k_150k", label: "₹50,000 – ₹1.5 lakh" },
    { value: "150k_500k", label: "₹1.5 – 5 lakh" },
    { value: "over_500k", label: "₹5 lakh +" },
    { value: "unsure", label: "Not sure yet" },
  ],
};

const FALLBACK_HOME: HomeData = {
  manifesto: fallback.manifesto,
  marqueeWords: fallback.marqueeWords,
  stats: fallback.stats,
  services: fallback.services,
  projects: fallback.projects,
  processSteps: fallback.processSteps,
  testimonials: fallback.testimonials,
  posts: [],
};

export async function getSite(): Promise<SiteData> {
  "use cache";
  cacheTag("cms");
  try {
    const site = await getJSON<SiteData>("/site/");
    cacheLife("hours");
    return site;
  } catch {
    cacheLife("minutes");
    return FALLBACK_SITE;
  }
}

export async function getHome(): Promise<HomeData> {
  "use cache";
  cacheTag("cms");
  try {
    const data = await getJSON<Omit<HomeData, "projects" | "posts"> & { projects: ApiProject[]; posts: ApiPost[] }>(
      "/home/"
    );
    cacheLife("hours");
    return {
      ...data,
      projects: data.projects.map(({ color, ...p }) => ({ ...p, gradient: presetGradient(color) })),
      posts: data.posts.map(toPost),
    };
  } catch {
    cacheLife("minutes");
    return FALLBACK_HOME;
  }
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  "use cache";
  cacheTag("cms");
  try {
    const studies = await getJSON<CaseStudy[]>("/case-studies/");
    cacheLife("hours");
    return studies;
  } catch {
    cacheLife("minutes");
    return fallbackCaseStudies;
  }
}

export async function getPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheTag("cms");
  try {
    const posts = await getJSON<ApiPost[]>("/posts/");
    cacheLife("hours");
    return posts.map(toPost);
  } catch {
    cacheLife("minutes");
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag("cms");
  try {
    const post = await getJSON<ApiPost & { body: string }>(`/posts/${encodeURIComponent(slug)}/`);
    cacheLife("hours");
    return { ...toPost(post), body: post.body };
  } catch {
    cacheLife("minutes");
    return null;
  }
}
