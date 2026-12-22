import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-platforms-ecosystem/what-is-vercel-ai";
const title = "What Is Vercel AI? AI SDK & AI Gateway | Ivy Pro School";
const headline = "What Is Vercel AI? The AI SDK and AI Gateway Explained, With Code";
const description =
  "Vercel AI means two tools: the free AI SDK for TypeScript and the AI Gateway for 400+ models at list price. See costs, data rules and code for both.";
const keywords = [
  "what is vercel ai",
  "vercel ai sdk",
  "vercel ai gateway",
  "vercel ai gateway pricing",
  "vercel ai gateway python",
  "vercel ai gateway vs openrouter",
  "ai sdk 7",
  "is vercel ai sdk free",
];

const faqs = [
  ["Is the Vercel AI SDK free?", "Yes. The AI SDK is open source under the Apache 2.0 licence and free to use. You pay only for the models you call, either through the Vercel AI Gateway or directly to a provider such as OpenAI or Anthropic."],
  ["Is the Vercel AI Gateway free?", "Partly. Every Vercel team gets $5 of free credit a month, which covers a subset of models with lower rate limits, after adding a valid payment method. Beyond that you buy credits, and tokens are charged at the provider's list price with no markup."],
  ["Do I need to host my app on Vercel to use the AI Gateway?", "No. An AI Gateway API key works from local development, CI or any cloud. You need a Vercel account to create the key and manage billing, but not a Vercel project or deployment."],
  ["Can I use the Vercel AI Gateway with Python?", "Yes. Use the OpenAI or Anthropic Python library and change the base URL to https://ai-gateway.vercel.sh/v1 (OpenAI) or https://ai-gateway.vercel.sh (Anthropic). Vercel's own AI SDK for Python exists but is in public beta."],
  ["Does the Vercel AI Gateway store my prompts?", "No. The gateway deletes prompt and response content once the request completes and Vercel does not train on it. The model provider has its own policy, so use per-request zero data retention when the request carries sensitive data."],
  ["What is the difference between Vercel AI Gateway and OpenRouter?", "Both give you one key and one bill for models from many companies, with automatic failover. The Vercel AI Gateway charges list price with no fee on top and is the AI SDK's default; OpenRouter adds 5.5% when you buy credits but offers free model variants for experimenting."],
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
      datePublished: "2026-12-22",
      dateModified: "2026-12-22",
      mainEntityOfPage: canonicalUrl,
      articleSection: "AI Platforms & Ecosystem",
      keywords: keywords.join(", "),
      about: ["Vercel AI SDK", "Vercel AI Gateway", "LLM gateways"],
      author: [
        { "@type": "Person", name: "Prateek Agrawal", jobTitle: "Founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/prateekagrawal" },
        { "@type": "Person", name: "Eeshani Agrawal", jobTitle: "Co-founder, Ivy Professional School", sameAs: "https://www.linkedin.com/in/eeshani-agrawal-b674045" },
      ],
      publisher: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
      mentions: {
        "@type": "Course",
        name: "Advanced Generative AI Course",
        url: "https://ivyproschool.com/courses/generative-ai-course",
        provider: { "@type": "EducationalOrganization", name: "Ivy Professional School", url: "https://ivyproschool.com" },
      },
      citation: [
        "https://vercel.com/docs/ai-gateway/pricing",
        "https://vercel.com/docs/ai-gateway/faq",
        "https://vercel.com/ai-gateway",
        "https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk",
        "https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions/advanced",
        "https://vercel.com/docs/ai-gateway/sdks-and-apis/python",
        "https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk-python",
        "https://github.com/vercel/ai",
        "https://www.npmjs.com/package/ai",
        "https://openrouter.ai/pricing",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        { "@type": "ListItem", position: 2, name: "AI Platforms & Ecosystem", item: "https://ivyproschool.com/aihelpcenter/ai-platforms-ecosystem" },
        { "@type": "ListItem", position: 3, name: "What Is Vercel AI?" },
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
  keywords: [...keywords],
  authors: [{ name: "Prateek Agrawal" }, { name: "Eeshani Agrawal" }],
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "article",
    url: canonicalUrl,
    title: headline,
    description,
    siteName: "Ivy Professional School",
    publishedTime: "2026-12-22T00:00:00+05:30",
    modifiedTime: "2026-12-22T00:00:00+05:30",
    authors: ["Prateek Agrawal", "Eeshani Agrawal"],
  },
  twitter: { card: "summary_large_image", title: headline, description, site: "@IvyProSchool" },
});

export default function WhatIsVercelAIPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
