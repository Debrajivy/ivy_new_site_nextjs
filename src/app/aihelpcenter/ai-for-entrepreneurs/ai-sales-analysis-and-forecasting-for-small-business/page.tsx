import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/ai-sales-analysis-and-forecasting-for-small-business";
const title = "AI Sales Forecasting for Small Business | Ivy Pro School";
const headline = "AI Sales Forecasting for Small Business: How to Analyse Sales Data and Forecast Demand";
const description =
  "AI sales forecasting for small business: export from Tally or Zoho, clean the data, ask ChatGPT or Claude the right questions and forecast festive demand.";
const keywords = [
  "ai sales forecasting small business",
  "ai sales analysis",
  "chatgpt sales data analysis",
  "abc analysis",
  "seasonal naive forecast",
  "moving average forecast excel",
  "tally sales register export",
  "diwali demand forecasting"
];

const faqs = [
  [
    "Can ChatGPT forecast my sales?",
    "Yes, if you upload your sales file and it uses its data analysis feature to run real calculations. Ask for a specific method, such as a 3-month moving average or seasonal naive with growth, and ask it to show the code. Always check that its totals match your accounting records before acting."
  ],
  [
    "How much sales data do I need for AI forecasting?",
    "For a seasonal business, at least 24 months of monthly data, so each month can be compared with the same month a year earlier. Three years is better. With less than a year, use a moving average and treat the result as a rough guide rather than a forecast."
  ],
  [
    "What is ABC analysis in sales?",
    "ABC analysis ranks products by revenue. A items make up roughly the first 70-80% of revenue, B items the next 15-20%, and C items the rest. It tells you which products deserve the most stock and attention, and which slow, low-value items tie up cash."
  ],
  [
    "How do I export sales data from Tally to Excel?",
    "In TallyPrime, open the Sales Register, select a month, press Alt+E and choose Current, then press C to configure: File Format Excel and Export for Pivot table Yes. The option appears only for companies that maintain inventory and covers vouchers with inventory allocated. Export credit notes too, so returns can be netted off."
  ],
  [
    "Is it safe to upload my sales data to ChatGPT or Claude?",
    "Remove customer phone numbers, emails and personal identifiers first, and replace customer names with codes. Use a business or team plan where your organisation controls data settings, and check whether conversations may be used for model training. Never upload bank statements or passwords along with sales data."
  ],
  [
    "Which forecasting method is best for a small business?",
    "For steady items, a 3-month moving average. For seasonal items, seasonal naive with growth: the same month last year times recent growth. Adjust for festivals that change date, such as Diwali. These simple methods are easy to explain and check, which matters more than small accuracy gains."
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
  "about": ["Sales forecasting","AI data analysis for small businesses"],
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
    "https://otexts.com/fpp3/toolbox.html#sec-simple-methods",
    "https://support.microsoft.com/en-us/excel/functions/forecasting-functions-reference",
    "https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis",
    "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
    "https://support.google.com/docs/answer/15877199",
    "https://help.tallysolutions.com/tally-prime/extract-share-data/extracting-data-through-pivot-table-tally/"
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
      "name": "AI Sales Analysis and Forecasting"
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

export default function AISalesAnalysisAndForecastingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
