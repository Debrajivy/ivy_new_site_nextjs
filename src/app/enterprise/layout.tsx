import type { Metadata } from "next";

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  alternates: { canonical: "https://ivyproschool.com/enterprise" },
  title: "Corporate AI Training in India for Teams | Ivy Pro School",
  description:
    "Corporate AI and data training for teams: enterprise programmes in generative AI, data science, analytics and leadership, with custom L&D for your teams.",
});

export default function EnterpriseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
