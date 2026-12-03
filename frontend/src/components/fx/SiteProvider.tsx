"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteData } from "@/lib/cms";

const SiteContext = createContext<SiteData | null>(null);

export function SiteProvider({ value, children }: { value: SiteData; children: ReactNode }) {
  return <SiteContext value={value}>{children}</SiteContext>;
}

/** Contact details and social links from the admin, available on every page. */
export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside <SiteProvider>");
  return site;
}
