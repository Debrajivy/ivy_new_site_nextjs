import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/no-code-ai-automation-for-small-business";
const title = "No-Code AI Automation for Small Business | Ivy Pro School";
const headline = "No-Code AI Automation for Small Businesses: Workflows to Build This Week";
const description =
  "No-code AI automation for small business: trigger, AI step, action pattern, 10 workflows for Indian SMEs, tools compared, costs and where humans approve.";
const keywords = [
  "no code ai automation small business",
  "ai workflow automation india",
  "zapier vs make vs n8n",
  "power automate small business",
  "ai lead qualification",
  "invoice data extraction ai",
  "whatsapp automation sme",
  "google sheets ai"
];

const faqs = [
  [
    "Can a small business automate work with AI without knowing how to code?",
    "Yes. Zapier, Make and Power Automate let you build workflows by picking a trigger, an AI step and an action from menus. You still need a clear prompt and a clear business rule. When you hit a limit, ChatGPT or Claude can write a short Google Apps Script for you."
  ],
  [
    "Which is better for a small business, Zapier or Make?",
    "Zapier is easier for first workflows and connects to more apps. Make is better when a flow has several branches or loops through line items, such as products on an invoice. Many owners start on Zapier and move complex flows to Make later. Compare how each bills your monthly volume."
  ],
  [
    "Does my ChatGPT or Claude subscription cover AI automation?",
    "No. ChatGPT Plus or Claude Pro covers your own use of the chat app. An automation in Zapier, Make or n8n calls a model either through the platform's built-in AI credits or through an API key from OpenAI, Anthropic or Google, billed separately by usage. Set a monthly spending limit on any API key you create."
  ],
  [
    "Can AI extract data from invoices into Tally?",
    "AI can read a PDF invoice and extract supplier, GSTIN, invoice number, date, taxable value, tax amounts and total into a spreadsheet laid out for import. Have an accountant review the rows before importing, and add a check that taxable value plus taxes equals the total, so extraction errors are caught early."
  ],
  [
    "What tasks should a small business not automate with AI?",
    "Avoid automating pricing and discount decisions, statutory filings, payments, deletions and replies to your most important customers. AI can prepare drafts and working sheets for these, but a person approves. Skip tasks that happen fewer than about ten times a month; a good prompt used by hand is cheaper."
  ],
  [
    "How long does it take to set up a no-code AI automation?",
    "A simple flow such as enquiry email to Google Sheet with an AI scoring step can be built in an afternoon. Plan another week or two of draft-only running to catch errors before it acts on its own. Most of the time goes into agreeing the business rule, not into the tool."
  ]
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
  "@type": "Article",
  "@id": `${canonicalUrl}#article`,
  "headline": headline,
  "description": description,
  "inLanguage": "en-IN",
  "datePublished": "2026-12-23",
  "dateModified": "2026-12-23",
  "mainEntityOfPage": canonicalUrl,
  "articleSection": "AI for Entrepreneurs",
  "keywords": keywords.join(", "),
  "about": ["No-code automation","AI workflow automation for small businesses"],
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
    "https://help.zapier.com/hc/en-us/articles/8496181725453-Zapier-glossary",
    "https://help.make.com/scenarios",
    "https://docs.n8n.io/deploy/host-n8n",
    "https://learn.microsoft.com/en-us/power-automate/getting-started",
    "https://developers.google.com/apps-script/overview",
    "https://support.google.com/docs/answer/15877199",
    "https://support.microsoft.com/en-us/excel/functions/copilot-function",
    "https://www.meity.gov.in/data-protection-framework"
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
      "name": "No-Code AI Automation for Small Business"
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
    publishedTime: "2026-12-23T00:00:00+05:30",
    modifiedTime: "2026-12-23T00:00:00+05:30",
    authors: ["Prateek Agrawal", "Eeshani Agrawal"],
  },
  twitter: { card: "summary_large_image", title: headline, description, site: "@IvyProSchool" },
});

export default function NoCodeAIAutomationForSmallBusinessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
