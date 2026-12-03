import type { Metadata } from "next";
import { data } from "../../lib/data";

import { withShareTags } from "@/lib/share-metadata";

// SEO-032: list every article so Next.js builds them once at deploy time (static HTML that
// Cloudflare can cache) instead of rendering them on every request. Same data the page reads.
// Unknown slugs still render on request, exactly as before (dynamicParams stays at its default).
export function generateStaticParams() {
  return Object.entries(data.categories).flatMap(([category, categoryData]) =>
    Object.values(categoryData.subcategories ?? {}).flatMap((subcat) =>
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((subcat as any).topics ?? []).map((t: { id: string }) => ({ category, topic: t.id }))
    )
  );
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
