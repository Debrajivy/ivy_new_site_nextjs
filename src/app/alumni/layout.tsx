import type { Metadata } from "next";
import { COMPANY } from "@/lib/company-facts";

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  title: "Alumni Success Stories in Data Science & AI | Ivy Pro School",
  description:
    `Success stories from Ivy Pro School's ${COMPANY.alumniLabel} alumni: see how learners moved into data science, analytics and AI roles, and the path each one took.`,
  openGraph: {
    title: "Alumni Success Stories in Data Science & AI | Ivy Pro School",
    description:
      "37,500+ alumni placed at Amazon, Google, IBM, Deloitte, PwC and 500+ firms. Read real career transformation stories from Ivy Pro School graduates.",
    url: "https://ivyproschool.com/alumni",
    type: "website",
    siteName: "Ivy Professional School",
    images: ["https://ivyproschool.com/assets/logo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alumni Success Stories | Ivy Pro School",
    description:
      "Real placement stories from 37,500+ alumni at Amazon, Google, IBM, Deloitte and more. See Data Science & AI career transformations.",
    site: "@IvyProSchool",
    images: ["https://ivyproschool.com/assets/logo.webp"],
  },
  alternates: { canonical: "https://ivyproschool.com/alumni" },
});

export default function AlumniLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
