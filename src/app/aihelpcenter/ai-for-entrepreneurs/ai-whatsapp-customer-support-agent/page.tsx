import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import ArticleReviewProgress from "@/components/helpcenter/ArticleReviewProgress";
import styles from "./article.module.css";
import { articleMarkup } from "./article-markup";

import { withShareTags } from "@/lib/share-metadata";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

const canonicalUrl = "https://ivyproschool.com/aihelpcenter/ai-for-entrepreneurs/ai-whatsapp-customer-support-agent";
const title = "AI WhatsApp Customer Support Agent Setup | Ivy Pro School";
const headline = "How to Set Up an AI Customer Support Agent on WhatsApp (Without Coding)";
const description =
  "How to set up an AI customer support agent on WhatsApp without coding: Business app vs Cloud API, Meta opt-in and template rules, escalation and metrics.";
const keywords = [
  "ai customer support agent whatsapp",
  "whatsapp ai chatbot for business",
  "whatsapp business api india",
  "whatsapp cloud api",
  "whatsapp template messages",
  "whatsapp opt-in rules",
  "ai chatbot system prompt",
  "dpdp act consent",
];

// Keep in step with the visible FAQ section in article-markup.ts.
const faqs = [
  [
    "Can I add an AI chatbot to the free WhatsApp Business app?",
    "Not as a full AI agent. The free app offers quick replies, greeting and away messages, and whatever AI features Meta has enabled in your market, but no API for connecting your own AI agent or CRM. For that you need the WhatsApp Business Platform, usually through a Business Solution Provider.",
  ],
  [
    "Is WhatsApp Business API free?",
    "No. Since July 2025 Meta charges per delivered template message, by category and the customer's country. Replies inside the 24-hour window, including AI-written ones, are service messages: from October 2026 each number gets 1,000 free a month, then they are charged. Business Solution Providers add their own subscription, so check both rate cards.",
  ],
  [
    "What is the 24-hour rule on WhatsApp Business?",
    "When a customer messages you, a 24-hour customer service window opens, and you can reply with any message, including AI-written ones. Each new customer message restarts the clock. Outside the window, you can only send Meta-approved template messages to people who have opted in.",
  ],
  [
    "Is it legal to use an AI chatbot for customer support on WhatsApp?",
    "Yes. Meta's terms, in force for all businesses since 15 January 2026, bar general-purpose AI assistants where the AI itself is the product. A business using AI to support its own customers is an ancillary use and is allowed, provided it follows opt-in rules and offers clear escalation to a human. India's DPDP Act also governs chat data.",
  ],
  [
    "Can a WhatsApp AI agent reply in Hindi and other Indian languages?",
    "Yes. Current models from OpenAI, Anthropic and Google handle Hindi, Hinglish and major Indian languages reasonably well for routine support. Tell the agent to reply in the customer's language, test it with real messages in each language you serve, and have a native speaker review a sample before launch.",
  ],
  [
    "How do I stop a WhatsApp bot from giving wrong answers?",
    "Restrict it to your own knowledge base, tell it to say it will check when the answer is missing, and hand over anything about money or complaints. Run a fixed test script after every change and read a sample of real chats weekly. Most wrong answers come from knowledge-base gaps.",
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
      about: ["WhatsApp Business Platform", "AI customer support agents"],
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
        "https://developers.facebook.com/documentation/business-messaging/whatsapp/about-the-platform",
        "https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in",
        "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview",
        "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
        "https://whatsappbusiness.com/policy/",
        "https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform",
        "https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/",
        "https://www.meity.gov.in/data-protection-framework",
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
        { "@type": "ListItem", position: 3, name: "AI Customer Support Agent on WhatsApp" },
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

export default function AIWhatsAppCustomerSupportAgentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ArticleReviewProgress />
      <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`} dangerouslySetInnerHTML={{ __html: articleMarkup }} />
    </>
  );
}
