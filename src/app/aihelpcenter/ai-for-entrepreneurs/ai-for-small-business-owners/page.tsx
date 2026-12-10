import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/ai-for-small-business-owners";
const title = "AI for Entrepreneurs & Business Owners | Ivy Pro School";
const headline = "AI for Entrepreneurs and Small Business Owners in India";
const description =
  "AI for entrepreneurs and business owners in India: where AI pays back first, a rupee-budget tool stack, a 90-day plan, and how to learn AI without coding.";
const keywords = [
  "ai for entrepreneurs",
  "ai for business owners india",
  "ai course for entrepreneurs",
  "learn ai for business without coding",
  "ai training for small business owners",
  "ai for small business india",
  "ai for sme",
  "whatsapp ai customer support",
  "ai quotation generator",
  "no-code ai automation",
  "ai tools for business owners",
];

const faqs = [
  ["How can a small business in India start using AI without a technical team?", "Start with one general assistant such as ChatGPT, Claude or Gemini and two repetitive tasks, usually WhatsApp enquiries and quotations. Write prompts that use your real price list, keep a person approving every customer message, and time the work before and after. No coding is needed for the first 60 days."],
  ["Is it safe to put customer data into ChatGPT or Claude?", "It depends on the plan and settings. Free personal accounts are the wrong place for customer lists, pricing or margins. Use a business or team plan with clear data terms, turn off training on your data where possible, and remember that customer contact details are personal data under the DPDP Act, 2023."],
  ["Can AI file my GST returns?", "No. AI can reconcile your purchase register with GSTR-2B, list mismatches and draft reminders to suppliers, which saves hours. It should not decide tax rates or input tax credit eligibility, and it cannot file on the GST portal for you. Your accountant or CA should review and file."],
  ["How much does AI cost for a small business in India?", "You can start free. Most small businesses then pay for one or two business-plan seats of an AI assistant, and later a modest automation subscription and usage-based WhatsApp Business Platform charges. Prices change often, so compare current plans, and measure staff hours saved against the total monthly bill."],
  ["Which AI tool is best for a small business owner?", "There is no single best tool. ChatGPT, Claude and Gemini all handle drafting, summaries and spreadsheet analysis well. If your business runs on Google Workspace, Gemini fits naturally; if it runs on Microsoft 365, Copilot does. Choose one, learn it for 30 days, then decide."],
  ["Will AI replace my staff?", "In most small businesses, no. AI removes drafting and data-copying work, which frees staff for calls, follow-ups and customer visits that bring revenue. The businesses that benefit most redeploy the saved hours to selling and service rather than cutting posts."],
  ["Which is the best AI course for entrepreneurs in India?", "The best course is the one that teaches you to apply AI to your own business without coding. Look for live sessions, tools you build on your own data, coverage of ChatGPT, Claude and Gemini, doubt clearing and an implementation plan. Ivy Professional School's AI for Entrepreneurs course is built that way; compare any course you shortlist against those criteria."],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline,
      description,
      inLanguage: "en-IN",
      datePublished: "2026-11-08",
      dateModified: "2026-11-08",
      mainEntityOfPage: canonicalUrl,
      articleSection: "AI for Entrepreneurs",
      keywords: keywords.join(", "),
      about: ["Generative AI for small and medium businesses"],
      mentions: [
        {
          "@type": "Course",
          name: "AI for Entrepreneurs",
          url: "https://ivyproschool.com/courses/ai-for-entrepreneurs-course",
          description:
            "20-hour live, no-code AI program for business owners: build an AI Sales Analyzer & Predictor, AI Marketing Studio, AI Business Agent, Pitch & Proposal Generator and Customer Voice Agent, and leave with a 90-day AI action roadmap.",
          provider: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
        },
      ],
      author: [
        { "@type": "Person", name: "Prateek Agrawal", jobTitle: "Founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/prateekagrawal" },
        { "@type": "Person", name: "Eeshani Agrawal", jobTitle: "Co-founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/eeshani-agrawal-b674045" },
      ],
      publisher: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
      citation: [
        "https://www.bcg.com/publications/2024/wheres-value-in-ai",
        "https://developers.facebook.com/docs/whatsapp",
        "https://www.gst.gov.in",
        "https://www.meity.gov.in/data-protection-framework",
        "https://genai.owasp.org/llm-top-10/",
        "https://www.anthropic.com/engineering/building-effective-agents",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        { "@type": "ListItem", position: 2, name: "AI for Entrepreneurs", item: "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs" },
        { "@type": "ListItem", position: 3, name: "AI for Small Business Owners" },
      ],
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

export default function AIForSmallBusinessOwnersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
