import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-strategy-pm/ai-for-finance-teams";
const title = "AI for Finance Teams: Use Cases & Controls";
const headline = "AI for Finance Teams: Use Cases, Controls and a 30-Day Plan";
const description =
  "AI for finance teams in India: use cases across R2R, P2P, O2C, GST/TDS and audit, with maker-checker controls, ready prompts and a 30-day rollout plan.";
const keywords = [
  "ai for finance",
  "ai for finance teams",
  "ai training for finance team india",
  "ai in accounting india",
  "copilot for finance",
  "bank reconciliation ai",
  "gst reconciliation ai",
  "maker-checker controls",
  "finance automation",
];

const faqs = [
  ["Will AI replace accountants in India?", "No. AI is taking over first-pass work such as matching, data entry and draft commentary, but someone still has to judge, approve and sign. Accountants who can review AI output, design controls and explain numbers to management are becoming more valuable, while roles built only on manual matching are shrinking."],
  ["Is it safe to upload financial data to ChatGPT or Claude?", "Only on an enterprise plan your company has approved, with data-use terms that exclude training on your inputs. Avoid personal accounts for company data. Even on approved tools, mask bank account numbers, PAN and personal details where you can, and share only the columns the task needs."],
  ["Can Microsoft Copilot do a bank reconciliation in Excel?", "Copilot in Excel can help clean statement exports, write matching formulas and explain unmatched items, but it should not be the matching engine for thousands of rows on its own. Use formulas or a Python script for exact matches, then use Copilot or another assistant to propose and explain matches for the remainder."],
  ["Can AI file GST returns or decide input tax credit?", "No. AI can match GSTR-2B with your purchase register, list mismatches and draft emails to suppliers, but the decision to claim input tax credit and the filing itself must stay with your tax team or consultant. Treat AI output as a working paper that a qualified person reviews."],
  ["What is maker-checker in an AI workflow?", "It means the AI output is treated as the maker's draft and a separate, named person reviews and approves it before anything is posted, paid or filed. The reviewer should check source references such as invoice numbers or UTRs, and the prompt, output and sign-off should be saved as audit evidence."],
  ["How do we train our finance team to use AI?", "Train on your own workflows, not generic demos. Good finance AI training uses sanitised copies of your bank, ledger and GST files, covers only the tools IT has approved, builds read-only and maker-checker rules into every exercise, and ends with a 30-day plan for two or three named workflows. Ivy's AI for Finance workshop follows this format in one 8-hour applied day."],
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
      articleSection: "AI Strategy (PM)",
      keywords: keywords.join(", "),
      about: ["AI in corporate finance", "Finance automation"],
      author: [
        { "@type": "Person", name: "Prateek Agrawal", jobTitle: "Founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/prateekagrawal" },
        { "@type": "Person", name: "Eeshani Agrawal", jobTitle: "Co-founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/eeshani-agrawal-b674045" },
      ],
      publisher: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
      citation: [
        "https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy",
        "https://support.microsoft.com/en-us/excel/copilot/get-started-with-copilot-in-excel",
        "https://learn.microsoft.com/en-us/microsoft-copilot-studio/",
        "https://www.nist.gov/itl/ai-risk-management-framework",
        "https://www.meity.gov.in/data-protection-framework",
        "https://www.incometaxindia.gov.in/w/income-tax-act-2025-comes-into-force-from-1st-april-2026",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        { "@type": "ListItem", position: 2, name: "AI Strategy (PM)", item: "https://ivyproschool.com/aihelpcenter/ai-strategy-pm" },
        { "@type": "ListItem", position: 3, name: "AI for Finance Teams" },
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

export default function AIForFinanceTeamsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
