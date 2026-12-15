import type { Metadata } from "next";
import Index from "@/pages/Index";
import { COMPANY } from "@/lib/company-facts";
import { homeFaqs } from "@/data/home-faqs";


import { withShareTags } from "@/lib/share-metadata";
// FAQPage schema for the FAQ shown on the homepage (same source as the visible FAQ).
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://ivyproschool.com/#faq",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Index/>
    </>
  );
}

// Homepage only. Other pages keep their own titles; the root layout title is unchanged.
// openGraph/twitter are set here because a page-level object replaces the layout's one.
// Keyword-led and within 60 characters. No "#1": not on the approved claims list.
const HOME_TITLE = "Data Science, GenAI & AI Courses | Ivy Professional School";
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
