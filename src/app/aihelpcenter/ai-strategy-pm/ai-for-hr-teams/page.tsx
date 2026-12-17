import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-strategy-pm/ai-for-hr-teams";
const title = "AI for HR Teams: Hiring, Policy, Analytics | Ivy Pro School";
const headline = "AI for HR Teams: Hiring, Policies and People Analytics Without the Risk";
const description =
  "AI for HR teams in India: JDs, interview kits, policy bots, onboarding and attrition analytics, with bias controls, DPDP Act duties and a 30-day plan.";
const keywords = [
  "ai for hr",
  "ai for hr teams",
  "ai training for hr team india",
  "ai in recruitment india",
  "hr policy chatbot",
  "people analytics attrition",
  "dpdp act employee data",
  "ai resume screening bias",
  "copilot for hr",
];

const faqs = [
  [
    "Is it legal to use AI in hiring in India?",
    "Using AI to support hiring is not banned in India, but candidate data is personal data under the DPDP Act, 2023, and unfair or discriminatory outcomes can create legal and reputational risk. Use approved tools, tell candidates how their data is used, keep humans making decisions and test for bias.",
  ],
  [
    "Can ChatGPT screen resumes?",
    "It can read resumes and extract skills, experience and notice periods into a table, but it should not decide who is shortlisted. Models can reflect bias and can be misled by text inside a CV. Use an approved enterprise plan, set criteria before screening, and let recruiters make and record every shortlist decision.",
  ],
  [
    "Does the DPDP Act apply to employee data?",
    "Yes. Employee and candidate information is personal data, and the employer is the data fiduciary. Section 7(i) allows certain processing for employment purposes without consent, but employers still need clear purposes, reasonable security safeguards, breach reporting and proper contracts with vendors, including AI providers that process HR data. Most of these duties apply from 13 May 2027.",
  ],
  [
    "Can AI predict which employees will quit?",
    "Models can estimate attrition risk from patterns in HR data, but individual predictions are often unreliable and can damage trust if misused. Most companies get more value from group-level analysis by tenure, team, location and manager, followed by specific fixes such as better onboarding or manager coaching.",
  ],
  [
    "Is it safe to upload employee data to Copilot or ChatGPT?",
    "Only to tools your company has approved for that data, under enterprise terms that exclude training on your inputs. Even then, share the minimum fields needed, mask names and identifiers where possible, and never upload medical details, POSH case files or identity documents. Personal consumer accounts should never hold employee data.",
  ],
  [
    "How do we train our HR team to use AI?",
    "Train by role and by risk. Good HR AI training starts with responsible use and data rules, gives recruiters, HR business partners, payroll and L&D their own exercises on fictional or sanitised data, builds human review into every people decision, and ends with a 30-day plan. Ivy's AI for HR workshop is built this way as an 8-hour core programme.",
  ],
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
      about: ["AI in human resources", "People analytics"],
      author: [
        { "@type": "Person", name: "Prateek Agrawal", jobTitle: "Founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/prateekagrawal" },
        { "@type": "Person", name: "Eeshani Agrawal", jobTitle: "Co-founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/eeshani-agrawal-b674045" },
      ],
      publisher: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
      citation: [
        "https://www.meity.gov.in/data-protection-framework",
        "https://www.nist.gov/itl/ai-risk-management-framework",
        "https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G",
        "https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy",
        "https://learn.microsoft.com/en-us/microsoft-copilot-studio/",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        { "@type": "ListItem", position: 2, name: "AI Strategy (PM)", item: "https://ivyproschool.com/aihelpcenter/ai-strategy-pm" },
        { "@type": "ListItem", position: 3, name: "AI for HR Teams" },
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

export default function AIForHRTeamsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
