import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/chatgpt-vs-claude-vs-gemini-for-business-owners";
const title = "ChatGPT vs Claude vs Gemini for Business | Ivy Pro School";
const headline = "ChatGPT vs Claude vs Gemini: Which AI Should a Business Owner Use?";
const description =
  "ChatGPT vs Claude vs Gemini for business owners: task-by-task comparison for writing, Excel, PDFs, images, research and privacy, plus a 30-minute test.";
const keywords = [
  "chatgpt vs claude vs gemini for business",
  "best ai for small business",
  "chatgpt vs gemini",
  "claude vs chatgpt",
  "grok for business",
  "microsoft copilot for small business",
  "ai data privacy settings",
];

// Keep in step with the visible FAQ section in article-markup.ts.
const faqs = [
  [
    "Is ChatGPT, Claude or Gemini better for a small business?",
    "None wins everything. In our experience, ChatGPT is the strongest all-rounder, especially for images. Claude is often best for long documents, careful writing and spreadsheet work. Gemini fits businesses that run on Gmail and Google Workspace. Most owners do best with two tools, chosen by testing them on five of their own tasks.",
  ],
  [
    "Can Claude generate images like ChatGPT and Gemini?",
    "Not photographic images, at the time of writing. Claude can create charts, diagrams, one-page layouts and designs built from code, and Anthropic offers Claude Design for visual work such as slides and prototypes. For product photos and lifestyle images, ChatGPT and Gemini are the better choices.",
  ],
  [
    "Do ChatGPT, Claude and Gemini use my business data for training?",
    "On personal plans, chats may be used to improve models unless you switch off the relevant setting. On business and enterprise plans, the providers state that business data is not used for training by default. Check the current privacy page and settings for the exact plan you use.",
  ],
  [
    "Is Grok good for business use?",
    "Grok is useful for tracking real-time conversation and trends on X, such as what customers say about a product or a sale. For document work, spreadsheets and team use, most businesses are better served by ChatGPT, Claude, Gemini or Copilot. Check its data and team controls before using it with business data.",
  ],
  [
    "Should I pay for Microsoft Copilot if I already use ChatGPT?",
    "Only if your team spends most of its day in Outlook, Word, Excel and Teams with work accounts. Copilot's value is working inside those files with enterprise data protection. If your business runs on Google Workspace or mostly on WhatsApp and Excel files, a second general assistant may serve you better.",
  ],
] as const;

const organization = {
  "@type": "EducationalOrganization",
  name: "Ivy Professional School",
  url: "https://ivyproschool.com",
};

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
      about: ["ChatGPT", "Claude", "Gemini", "Grok", "Microsoft Copilot"],
      mentions: [
        {
          "@type": "Course",
          name: "AI for Entrepreneurs",
          url: "https://ivyproschool.com/courses/ai-for-entrepreneurs-course",
          provider: organization,
        },
      ],
      author: [
        {
          "@type": "Person",
          name: "Prateek Agrawal",
          jobTitle: "Founder, Ivy Professional School",
          sameAs: "https://www.linkedin.com/in/prateekagrawal",
        },
        {
          "@type": "Person",
          name: "Eeshani Agrawal",
          jobTitle: "Co-founder, Ivy Professional School",
          sameAs: "https://www.linkedin.com/in/eeshani-agrawal-b674045",
        },
      ],
      publisher: organization,
      citation: [
        "https://openai.com/chatgpt",
        "https://openai.com/enterprise-privacy/",
        "https://www.anthropic.com/claude",
        "https://privacy.claude.com/",
        "https://gemini.google.com",
        "https://support.google.com/gemini/answer/13594961",
        "https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub",
        "https://x.ai",
        "https://www.microsoft.com/en-in/microsoft-365/copilot",
        "https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI for Entrepreneurs",
          item: "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs",
        },
        { "@type": "ListItem", position: 3, name: "ChatGPT vs Claude vs Gemini for Business" },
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

export default function ChatGPTvsClaudevsGeminiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
