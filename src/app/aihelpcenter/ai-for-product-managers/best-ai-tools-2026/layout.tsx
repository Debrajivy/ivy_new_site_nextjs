import type { Metadata } from "next";

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  alternates: { canonical: "https://ivyproschool.com/aihelpcenter/ai-for-product-managers/best-ai-tools-2026" },
  title: "AI Tools for Product Managers in 2026 | Ivy Pro School",
  description:
    "AI tools for product managers in 2026: ChatGPT, Gemini, Claude, Microsoft Copilot and AI agents, and how to use each one strategically in product work.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
