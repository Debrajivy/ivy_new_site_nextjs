import type { Metadata } from "next";
import Index from "@/pages/Index";
import { COMPANY } from "@/lib/company-facts";


import { withShareTags } from "@/lib/share-metadata";
export default function Home() {
  return (
    <Index/>
  );
}

// Homepage only. Other pages keep their own titles; the root layout title is unchanged.
// openGraph/twitter are set here because a page-level object replaces the layout's one.
const HOME_TITLE = "India's #1 Data & AI Training Institute | Ivy Professional School";
// Figures from company-facts.
const HOME_DESCRIPTION = `Learn Data Science, GenAI and Agentic AI at Ivy Pro. ${COMPANY.alumniLabel} alumni, ${COMPANY.hiringCompaniesLabel} hiring companies, rated ${COMPANY.googleRating}/5. Industry-led training since ${COMPANY.foundingYear}.`;

export const metadata: Metadata = withShareTags({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "https://ivyproschool.com/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://ivyproschool.com/",
    type: "website",
    siteName: "Ivy Professional School",
    images: ["https://ivyproschool.com/assets/logo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    site: "@IvyProSchool",
    images: ["https://ivyproschool.com/assets/logo.webp"],
  },
});
