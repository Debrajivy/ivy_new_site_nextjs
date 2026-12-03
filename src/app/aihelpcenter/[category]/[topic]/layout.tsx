import type { Metadata } from "next";
import { data } from "../../lib/data";

import { withShareTags } from "@/lib/share-metadata";

// SEO-032: list every article so Next.js builds them once at deploy time (static HTML that
// Cloudflare can cache) instead of rendering them on every request. Same data the page reads.
// Unknown slugs still render on request, exactly as before (dynamicParams stays at its default).
// Only topics that have article content (content.hero) are prebuilt: a few listed topics have no
// content yet and the page cannot render them, so those keep rendering on request as today.
// The page uses the first topic with a given id in the category, so we check that same one.
export function generateStaticParams() {
  return Object.entries(data.categories).flatMap(([category, categoryData]) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const firstById = new Map<string, any>();
    for (const subcat of Object.values(categoryData.subcategories ?? {})) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const t of (subcat as any).topics ?? []) {
        if (!firstById.has(t.id)) firstById.set(t.id, t);
      }
    }
    return [...firstById.values()]
      .filter((t) => t.content?.hero?.title)
      .map((t) => ({ category, topic: t.id as string }));
  });
}

export async function generateMetadata(
  { params }: { params: Promise<{ category: string; topic: string }> }
): Promise<Metadata> {
  const { category, topic } = await params;

  const categoryData = data.categories[category as keyof typeof data.categories];
  if (!categoryData) {
    return withShareTags({ title: "AI Help Center | Ivy Pro School" });
  }

  // Search for the topic across all subcategories
  for (const subcat of Object.values(categoryData.subcategories ?? {})) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const found = (subcat as any).topics?.find((t: any) => t.id === topic);
    if (found) {
      return withShareTags({
        alternates: { canonical: `https://ivyproschool.com/aihelpcenter/${category}/${topic}` },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        title: (found as any).metaTitle ?? `${found.title} | Ivy Pro School`,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        description: (found as any).metaDescription ?? found.description,
      });
    }
  }

  return withShareTags({ title: "AI Help Center | Ivy Pro School" });
}

export default function TopicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
