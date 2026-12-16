import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/genai-llm/what-is-hugging-face";
const title = "What Is Hugging Face? A Beginner's Guide | Ivy Pro School";
const headline = "What Is Hugging Face? A Beginner's Guide";
const description =
  "What Hugging Face is, what the Hub holds, how to read a model card, what it costs, who owns it after the Nvidia deal, and what to check before downloading.";
const keywords = [
  "what is hugging face",
  "hugging face hub",
  "hugging face model card",
  "is hugging face free",
  "who owns hugging face",
  "hugging face transformers library",
  "safetensors vs pickle",
  "hugging face for beginners",
];

const faqs = [
  ["What is Hugging Face used for?", "It is used to find and download AI models someone else has already trained, along with datasets to test them against and small demo apps that show what a model does. Developers use it to avoid training a model from scratch, which is slower and far more expensive."],
  ["Is Hugging Face free to use?", "Downloading public models and datasets is free, and hosting your own public repositories is free. You pay for private repositories beyond a limited allowance, for faster hardware behind a Space, and for running models on Hugging Face's own infrastructure."],
  ["Is Hugging Face safe?", "The platform runs malware, pickle and secrets scanning, and publishes third-party scanner results on model pages. The risk is that anyone can upload: model weights saved in the pickle format can execute code when loaded, so prefer models published as safetensors and uploaders you can identify."],
  ["Who owns Hugging Face?", "NVIDIA entered into a definitive agreement to acquire Hugging Face on 2 September 2026, announced publicly the next day at $12,930,300,000. NVIDIA stated that Hugging Face will remain an open platform and that NVIDIA compute will not be required to use it. Check the current completion status before relying on this."],
  ["What is the difference between Hugging Face and GitHub?", "GitHub stores source code that runs when you execute it. Hugging Face stores trained model weights (the numeric output of training), plus datasets and demos. Both are version-controlled repositories that anyone can publish to, which is why the same caution about unknown authors applies to each."],
  ["Do I need to know Python to use Hugging Face?", "Not to explore it. You can browse model cards and try Spaces in a browser with no code at all. To load a model into your own application you will need Python, because that is what the libraries are written for."],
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
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      mainEntityOfPage: canonicalUrl,
      articleSection: "GenAI / LLM",
      keywords: keywords.join(", "),
      about: ["Hugging Face", "Hugging Face Hub", "Open-source AI models"],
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
        "https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026",
        "https://huggingface.co/docs/hub/en/security",
        "https://huggingface.co/docs/hub/en/security-pickle",
        "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/",
        "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000078/nvda-20260902.htm",
        "https://arxiv.org/abs/2508.15987",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Help Center", item: "https://ivyproschool.com/aihelpcenter" },
        { "@type": "ListItem", position: 2, name: "GenAI / LLM", item: "https://ivyproschool.com/aihelpcenter/genai-llm" },
        { "@type": "ListItem", position: 3, name: "What Is Hugging Face?" },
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
    publishedTime: "2026-12-15T00:00:00+05:30",
    modifiedTime: "2026-12-15T00:00:00+05:30",
    authors: ["Prateek Agrawal", "Eeshani Agrawal"],
  },
  twitter: { card: "summary_large_image", title: headline, description, site: "@IvyProSchool" },
});

export default function WhatIsHuggingFacePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
