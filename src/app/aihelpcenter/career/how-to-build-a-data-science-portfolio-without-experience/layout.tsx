import type { Metadata } from "next";

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  title: "Data Science Portfolio Without Experience | Ivy Pro School",
  description:
    "Build a data science portfolio with no work experience: choose the right projects and data, write case studies, use GitHub well and avoid common errors.",
  alternates: { canonical: "https://ivyproschool.com/aihelpcenter/career/how-to-build-a-data-science-portfolio-without-experience" },
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
