import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/ai-marketing-for-small-business";
const title = "AI Marketing for Small Business in India | Ivy Pro School";
const headline = "AI Marketing for Small Businesses: Photos, Reels, Ads and AI Search";
const description =
  "AI marketing for small business: turn phone shots into product photos, script reels, write Meta and Google ads, and get found on Google Maps and AI search.";
const keywords = [
  "ai marketing for small business",
  "ai product photos",
  "ai reels script",
  "ai ad copy",
  "google business profile",
  "local seo",
  "generative engine optimisation",
  "asci ai labelling"
];

const faqs = [
  [
    "Can I use AI-generated product photos on Amazon, Flipkart or Instagram?",
    "Generally yes, if the product in the image is your real product, unaltered. Marketplaces have their own image rules, such as white backgrounds for main images, so check each seller policy. Never use AI to change colour, size or features, and never show a product you do not yet sell as available."
  ],
  [
    "Which AI tool is best for small business marketing?",
    "For most owners, one general assistant (ChatGPT, Gemini or Claude) plus one design tool covers photos, captions, reels and ads. Gemini fits well if you live in Google Workspace; ChatGPT is a strong all-rounder for images and copy. Test two tools on your own tasks for a week before paying for either."
  ],
  [
    "How do I get my business recommended by ChatGPT or Google AI Overviews?",
    "Keep your business name, address, phone and category identical everywhere, publish a clear FAQ page, collect and reply to reviews, and earn mentions on trusted sites such as trade directories and local news. Google says no special AI file or schema is needed. Pages must be indexed, helpful and accurate."
  ],
  [
    "Do I need to label AI-generated ads in India?",
    "Under ASCI's September 2026 guidelines, which apply from late December 2026, labels are needed where synthetic content could mislead buyers, such as AI presenters, recreated likenesses or demos of products that do not exist. AI-written copy and routine photo edits do not need labels. Fake testimonials and unconsented likenesses are banned even with a label."
  ],
  [
    "Will AI replace my marketing agency or designer?",
    "It can replace much of the routine posting and copywriting a small agency does, and it lets you check an agency's work properly. It should not replace a designer for your logo, packaging or identity, or a specialist for regulated claims. Many owners keep the designer and run daily content themselves."
  ]
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
  "@type": "Article",
  "@id": `${canonicalUrl}#article`,
  "headline": "AI Marketing for Small Businesses: Photos, Reels, Ads and AI Search",
  "description": "AI marketing for small business: turn phone shots into product photos, script reels, write Meta and Google ads, and get found on Google Maps and AI search.",
  "inLanguage": "en-IN",
  "datePublished": "2026-11-08",
  "dateModified": "2026-11-08",
  "mainEntityOfPage": canonicalUrl,
  "articleSection": "AI for Entrepreneurs",
  "keywords": "ai marketing for small business, ai product photos, ai reels script, ai ad copy, google business profile, local seo, generative engine optimisation, asci ai labelling",
  "about": [
    "AI marketing",
    "Small business marketing",
    "Generative engine optimisation"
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
    "https://developers.google.com/search/docs/appearance/ai-features",
    "https://support.google.com/business/answer/7091?hl=en",
    "https://support.google.com/google-ads/answer/7684791",
    "https://www.facebook.com/ads/library/",
    "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
    "https://foxmandal.in/news/asci-issues-guidelines-for-labelling-of-ai-content-in-advertising/",
    "https://www.ascionline.in/",
    "https://schema.org/LocalBusiness"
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
      "name": "AI Marketing for Small Business"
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

export default function AIMarketingForSmallBusinessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
