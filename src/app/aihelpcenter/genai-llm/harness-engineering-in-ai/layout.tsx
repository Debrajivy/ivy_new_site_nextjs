import type { Metadata } from "next";

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  alternates: { canonical: "https://ivyproschool.com/aihelpcenter/genai-llm/harness-engineering-in-ai" },
  title: "Harness Engineering in AI: A Guide to Reliable AI Agents",
  description: "Learn how AI agent harnesses combine context, tools, memory, controls and evaluation to turn capable models into reliable systems.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
