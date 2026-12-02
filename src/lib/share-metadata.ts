// src/lib/share-metadata.ts (import as "@/lib/share-metadata")
// Open Graph and Twitter tags for every page (SEO-029), built from the page's own
// title, description and canonical URL, so link previews match the page.
// Next.js layouts cannot see a child page's title or URL, so each metadata export is wrapped:
//   export const metadata: Metadata = withShareTags({ title, description, alternates: { canonical } });
// og:type is "article" for help center articles and case studies, "website" otherwise.
// og:image is always the default share image: the page images found so far were stock photos,
// the logo file, or banners with claims, which are not used for sharing.

import type { Metadata } from "next";

export const SITE_URL = "https://ivyproschool.com";
export const SITE_NAME = "Ivy Professional School";

/** public/og-default.png: Ivy logo on white with the name in a Deep Blue band. No figures or claims. */
export const DEFAULT_SHARE_IMAGE = {
  url: `${SITE_URL}/og-default.png`,
  width: 1200,
  height: 630,
  alt: "Ivy Professional School",
};

const textOf = (t: unknown): string | undefined => {
  if (typeof t === "string") return t;
  if (t && typeof t === "object") {
    const o = t as { absolute?: string; default?: string };
    return o.absolute ?? o.default;
  }
  return undefined;
};

const urlOf = (c: unknown): string | undefined => {
  if (typeof c === "string") return new URL(c, SITE_URL).toString();
  if (c instanceof URL) return c.toString();
  if (c && typeof c === "object" && "url" in c) return urlOf((c as { url: unknown }).url);
  return undefined;
};

const isArticlePath = (path: string) =>
  /^\/aihelpcenter\/[^/]+\/[^/]+\/?$/.test(path) || /^\/casestudies\/[^/]+\/?$/.test(path);

export function withShareTags(meta: Metadata): Metadata {
  const url = urlOf(meta.alternates?.canonical);
  const title = textOf(meta.title) ?? textOf(meta.openGraph?.title);
  const description = meta.description ?? meta.openGraph?.description ?? undefined;
  const type = url && isArticlePath(new URL(url).pathname) ? "article" : "website";

  // Keep the page's other Open Graph / Twitter fields (dates, authors, @handle); replace images.
  const { images: _ogImages, ...ogRest } = (meta.openGraph ?? {}) as Record<string, unknown>;
  const { images: _twImages, ...twRest } = (meta.twitter ?? {}) as Record<string, unknown>;
  if (type === "website") {
    delete ogRest.publishedTime;
    delete ogRest.modifiedTime;
    delete ogRest.authors;
  }

  return {
    ...meta,
    openGraph: {
      ...ogRest,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(url ? { url } : {}),
      siteName: SITE_NAME,
      type,
      images: [DEFAULT_SHARE_IMAGE],
    } as Metadata["openGraph"],
    twitter: {
      ...twRest,
      card: "summary_large_image",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [DEFAULT_SHARE_IMAGE],
    } as Metadata["twitter"],
  };
}
