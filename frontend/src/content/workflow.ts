// Services by industry, parsed from "PromoVis Marketing — Services by Industry" (workflow.json).
import data from "./workflow.json";

export type StageKey = "shoot" | "social" | "performance" | "web" | "automation" | "growth";
export type WorkflowService = { name: string; desc: string };
export type WorkflowNiche = {
  slug: string;
  name: string;
  category: string;
  intro: string;
  stages: { key: StageKey; services: WorkflowService[] }[];
  special: string[];
};
export type WorkflowCategory = { slug: string; name: string; intro: string; notes: string[]; niches: string[] };

export const workflowCategories = data.categories as WorkflowCategory[];
export const workflowNiches = data.niches as unknown as WorkflowNiche[];

export const getNiche = (slug: string) => workflowNiches.find((n) => n.slug === slug);
export const getCategory = (slug: string) => workflowCategories.find((c) => c.slug === slug);
export const serviceCount = (n: WorkflowNiche) => n.stages.reduce((sum, s) => sum + s.services.length, 0);

export const onboardingSteps = [
  { title: "Discovery call", text: "Your business, goals, customers and current marketing." },
  { title: "Audit and research", text: "Your website, social media, Google presence, competitors and market." },
  { title: "Proposal", text: "The right services, timeline and monthly plan for your business." },
  { title: "Foundation", text: "Shoots, brand assets, website fixes, tracking and campaign setup." },
  { title: "Launch and grow", text: "Content, ads and automation go live, with monthly reports and reviews." },
];
