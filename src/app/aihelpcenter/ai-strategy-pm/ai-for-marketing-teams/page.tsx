import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-strategy-pm/ai-for-marketing-teams";
const title = "AI for Marketing Teams: Content to Agents | Ivy Pro School";
const headline = "AI for Marketing Teams: Content, Campaign Analytics and Agents";
const description =
  "AI for in-house marketing teams: brand-voice content, SEO and AI search, campaign analytics, creative testing and agents, plus ASCI and DPDP guardrails.";
const keywords = [
  "ai for marketing",
  "ai for marketing teams",
  "ai training for marketing team",
  "ai content brand voice",
  "generative engine optimization",
  "aeo geo",
  "ai campaign analytics",
  "asci influencer guidelines",
  "marketing ai agents"
];

const faqs = [
  ["Will AI replace marketing teams?", "No. AI is replacing parts of the work, especially first drafts, basic design variants and routine reporting. Strategy, positioning, customer insight, brand judgement and accountability for claims still need people. Marketers who can direct AI, edit hard and read data are becoming more valuable, while purely production roles are under pressure."],
  ["Is AI-generated content bad for SEO?", "Not by itself. Google says it rewards helpful, reliable content however it is produced, and treats content made mainly to manipulate rankings as spam, whether written by people or AI. Publishing many thin AI pages is risky. AI-assisted pages that add original data and real expertise can rank well."],
  ["What is GEO in marketing?", "GEO, or generative engine optimisation, means shaping your content so AI assistants and AI search features can understand, quote and cite it. In practice it means clear question-led headings, direct answers, original evidence, consistent company information across the web and credible third-party mentions. It builds on SEO rather than replacing it."],
  ["Do I need to disclose AI-generated content in ads in India?", "Sometimes. ASCI's guidelines on synthetic content in ads, issued in September 2026 and applying from about late December 2026, require a label where AI content could mislead, such as a virtual influencer or a demo of a product that does not exist yet. Text-only ad copy is exempt. The amended IT Rules separately require platforms to label synthetic audio and video. Take legal advice for specific campaigns."],
  ["How do I keep AI content on brand?", "Write a voice guide with examples of what you do and do not sound like, attach it with three or four approved samples to every prompt, and keep a human editor responsible for every published piece. Review the edit rate monthly; if editors rewrite most drafts, improve the inputs before adding more volume."],
  ["How do we train our marketing team to use AI?", "Train on your own brand and data rather than generic prompt tips. Good marketing AI training builds a voice guide and claims register from your best work, practises answer-first rewrites of real pages, joins ad spend with CRM-qualified leads before asking AI to explain them, and sets approval rules for agents. Ivy configures team workshops on this pattern; individuals can take its Advanced Generative AI course."],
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
      about: ["AI in marketing", "Generative engine optimisation"],
      author: [
        { "@type": "Person", name: "Prateek Agrawal", jobTitle: "Founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/prateekagrawal" },
        { "@type": "Person", name: "Eeshani Agrawal", jobTitle: "Co-founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/eeshani-agrawal-b674045" },
      ],
      publisher: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
      citation: [
        "https://developers.google.com/search/docs/appearance/ai-features",
        "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
        "https://www.ascionline.in/the-asci-code/",
        "https://www.ascionline.in/influencer-resource",
        "https://www.meity.gov.in/data-protection-framework",
        "https://foxmandal.in/news/asci-issues-guidelines-for-labelling-of-ai-content-in-advertising/",
        "https://www.businesstoday.in/technology/story/govt-tightens-rules-on-ai-generated-content-mandates-labels-and-faster-takedowns-515505-2026-02-10",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        { "@type": "ListItem", position: 2, name: "AI Strategy (PM)", item: "https://ivyproschool.com/aihelpcenter/ai-strategy-pm" },
        { "@type": "ListItem", position: 3, name: "AI for Marketing Teams" },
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

export default function AIForMarketingTeamsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
