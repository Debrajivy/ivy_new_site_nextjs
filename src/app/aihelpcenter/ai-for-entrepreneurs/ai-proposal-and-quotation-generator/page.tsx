import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/ai-proposal-and-quotation-generator";
const title = "AI Proposal & Quotation Generator for SMEs | Ivy Pro School";
const headline = "AI Proposal Generator: How to Write Quotations and Business Proposals That Win";
const description =
  "Build an AI proposal and quotation generator: your catalogue, price rules and past wins as reference, a master prompt, GST line items and totals in a sheet.";
const keywords = [
  "ai proposal generator",
  "ai quotation generator",
  "business proposal with chatgpt",
  "quotation format with gst",
  "proposal prompt",
  "sales follow-up email prompts",
  "tender proposal ai"
];

const faqs = [
  [
    "Can ChatGPT write a business proposal?",
    "Yes. ChatGPT, Claude and Gemini all write strong proposal drafts when they have your catalogue, terms and past winning proposals to work from. Without that reference material they produce generic text and may invent details. Keep prices and totals in a spreadsheet, and have a person check every number and promise before sending."
  ],
  [
    "Is it safe to let AI calculate prices and GST in a quotation?",
    "No. Language models can produce confident but wrong figures, including tax rates. Let the AI choose item codes and quantities, then let a spreadsheet look up rates, apply discounts and compute GST and totals. Confirm GST rates for each HSN or SAC code with your CA and store them in the sheet."
  ],
  [
    "What is the best AI proposal generator for a small business?",
    "For most small businesses, a general assistant such as ChatGPT, Claude or Gemini set up with a Project or Gem, plus a spreadsheet for prices, beats specialised software. It works with your existing Word and Excel formats. Specialised proposal tools make sense when several salespeople send many proposals a week."
  ],
  [
    "Should a quotation show CGST and SGST or IGST?",
    "It depends on the place of supply. If it falls in your own state, show CGST and SGST; if it falls in another state, show IGST. For delivered goods that is usually where delivery ends. Exports are generally zero-rated. Capture the billing GSTIN and delivery address, and let your sheet choose the tax type."
  ],
  [
    "Can AI help with government tenders on GeM?",
    "Yes, mainly by reading the tender document and building a clause-by-clause compliance matrix, listing required documents and drafting technical responses. It should never decide whether you comply; a person must check every clause. A missing certificate or undertaking can disqualify a bid however well the technical response is written."
  ]
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
  "@type": "Article",
  "@id": `${canonicalUrl}#article`,
  "headline": "AI Proposal Generator: How to Write Quotations and Business Proposals That Win",
  "description": "Build an AI proposal and quotation generator: your catalogue, price rules and past wins as reference, a master prompt, GST line items and totals in a sheet.",
  "inLanguage": "en-IN",
  "datePublished": "2026-11-08",
  "dateModified": "2026-11-08",
  "mainEntityOfPage": canonicalUrl,
  "articleSection": "AI for Entrepreneurs",
  "keywords": "ai proposal generator, ai quotation generator, business proposal with chatgpt, quotation format with gst, proposal prompt, sales follow-up email prompts, tender proposal ai",
  "about": [
    "AI proposal generator",
    "Business quotations",
    "Sales proposals"
  ],
  "mentions": [
    {
      "@type": "Course",
      "name": "AI for Entrepreneurs",
      "url": "https://ivyproschool.com/courses/ai-for-entrepreneurs-course",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "Ivy Professional School",
        "url": "https://ivyproschool.com"
      }
    }
  ],
  "author": [
    {
      "@type": "Person",
      "name": "Prateek Agrawal",
      "jobTitle": "Founder, Ivy Professional School",
      "sameAs": "https://www.linkedin.com/in/prateekagrawal"
    },
    {
      "@type": "Person",
      "name": "Eeshani Agrawal",
      "jobTitle": "Co-founder, Ivy Professional School",
      "sameAs": "https://www.linkedin.com/in/eeshani-agrawal-b674045"
    }
  ],
  "publisher": {
    "@type": "EducationalOrganization",
    "name": "Ivy Professional School",
    "url": "https://ivyproschool.com"
  },
  "citation": [
    "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html",
    "https://gem.gov.in/",
    "https://eprocure.gov.in/",
    "https://iccwbo.org/business-solutions/incoterms-rules/",
    "https://arxiv.org/abs/2509.04664",
    "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
    "https://developers.openai.com/api/docs/guides/prompt-engineering"
  ]
},
    {
  "@type": "BreadcrumbList",
  "@id": `${canonicalUrl}#breadcrumb`,
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "AI Help Center",
      "item": "https://ivyproschool.com/aihelpcenter"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "AI for Entrepreneurs",
      "item": "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "AI Proposal and Quotation Generator"
    }
  ]
},
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export const metadata: Metadata = withShareTags({
  title,
  description,
  keywords,
  authors: [{ name: "Prateek Agrawal" }, { name: "Eeshani Agrawal" }],
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "article",
    url: canonicalUrl,
    title: headline,
    description,
    siteName: "Ivy Professional School",
    publishedTime: "2026-11-08T00:00:00+05:30",
    modifiedTime: "2026-11-08T00:00:00+05:30",
    authors: ["Prateek Agrawal", "Eeshani Agrawal"],
  },
  twitter: { card: "summary_large_image", title: headline, description, site: "@IvyProSchool" },
});

export default function AIProposalAndQuotationGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
