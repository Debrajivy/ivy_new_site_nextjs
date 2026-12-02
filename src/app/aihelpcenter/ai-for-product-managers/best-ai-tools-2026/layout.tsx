import type { Metadata } from "next";

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  alternates: { canonical: "https://ivyproschool.com/aihelpcenter/ai-for-product-managers/best-ai-tools-2026" },
  title: "AI Tools for Product Managers in 2026 | Ivy Pro School",
  description:
    "A complete guide to the best AI tools for 2026 — ChatGPT, Google Gemini, Claude, Microsoft Copilot, AI agents, and how to use AI strategically as a product manager.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
