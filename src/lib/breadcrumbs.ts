// src/lib/breadcrumbs.ts (import as "@/lib/breadcrumbs")
// BreadcrumbList JSON-LD built from the URL path (SEO-028): Home > section > category > current page.
// A middle level is included only if it is a real page listed below (each returns 200).
// Any other middle path is skipped, so the trail never links to a 404.
// Kept small on purpose: client components (case study view) import it, so no content JSON here.

import { COMPANY } from "@/lib/company-facts";

/** Hub pages that exist, with the name shown on the site. */
const HUBS: Record<string, string> = {
  "/aihelpcenter": "AI Help Center",
  "/courses": "Courses",
  "/casestudies": "Case Studies",
  // Help center category pages: names are the category titles in src/app/aihelpcenter/content/*.json,
  // the same names the existing article breadcrumbs use.
  "/aihelpcenter/ai-for-entrepreneurs": "AI for Entrepreneurs",
  "/aihelpcenter/ai-for-product-managers": "AI For Product Managers",
  "/aihelpcenter/ai-platforms-ecosystem": "AI Platforms & Ecosystem",
  "/aihelpcenter/ai-strategy-pm": "AI Strategy (PM)",
  "/aihelpcenter/career": "Career",
  "/aihelpcenter/copilot-m365": "Copilot & M365",
  "/aihelpcenter/data-engineering": "Data Engineering",
  "/aihelpcenter/genai-llm": "GenAI / LLM",
  "/aihelpcenter/machine-learning": "Machine Learning",
  "/aihelpcenter/python-basics": "Python Basics",
  "/aihelpcenter/sql-db": "SQL & DB",
  "/aihelpcenter/visualization": "Visualization",
};

export type BreadcrumbItem = { name: string; url: string };

type ListItem = { "@type": "ListItem"; position: number; name: string; item: string };
export type BreadcrumbListNode = {
  "@type": "BreadcrumbList";
  "@id": string;
  itemListElement: ListItem[];
};

/** Home, then every hub along the path that exists, then the current page (name = its H1). */
export function buildBreadcrumbs(path: string, currentName: string): BreadcrumbItem[] {
  const clean = path.replace(/\/+$/, "");
  const parts = clean.split("/").filter(Boolean);
  const items: BreadcrumbItem[] = [{ name: "Home", url: `${COMPANY.url}/` }];
  for (let i = 1; i < parts.length; i++) {
    const hub = "/" + parts.slice(0, i).join("/");
    if (HUBS[hub]) items.push({ name: HUBS[hub], url: `${COMPANY.url}${hub}` });
  }
  items.push({ name: currentName.replace(/\s+/g, " ").trim(), url: `${COMPANY.url}${clean}` });
  return items;
}

/** Schema.org node, for adding to a page's existing @graph. */
export function breadcrumbListNode(path: string, currentName: string): BreadcrumbListNode {
  const clean = path.replace(/\/+$/, "");
  return {
    "@type": "BreadcrumbList",
    "@id": `${COMPANY.url}${clean}#breadcrumb`,
    itemListElement: buildBreadcrumbs(clean, currentName).map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
