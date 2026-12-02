import { breadcrumbListNode } from "@/lib/breadcrumbs";

/**
 * BreadcrumbList JSON-LD for pages that have no @graph to add it to (SEO-028).
 * name = the page's H1. Middle levels come from the URL path (see src/lib/breadcrumbs.ts).
 */
export default function BreadcrumbJsonLd({ path, name }: { path: string; name: string }) {
  const data = { "@context": "https://schema.org", ...breadcrumbListNode(path, name) };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
