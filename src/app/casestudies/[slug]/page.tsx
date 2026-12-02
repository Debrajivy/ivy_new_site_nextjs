import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudiesPage from "../page";

import { withShareTags } from "@/lib/share-metadata";
type Params = { slug: string };
type AsyncPageProps = { params: Promise<Params> };

const caseStudySlugs = [
  "enterprise-wide-training-in-data-analytics-data-science-and-ai",
  "establishing-gurukul-a-centralized-learning-and-development-department-for-workforce-transformation",
  "ai-for-leaders-enabling-cxos-and-senior-executives-to-drive-enterprise-transformation",
  "department-payroll",
  "skeleton-crew",
  "rank-and-file",
  "performance-trends",
  "merchandising",
  "cohort-analysis",
  "inventory-vs-sales-demand-alignment",
  "web-event-analysis",
  "advertisement-analysis",
  "department-wise-salary-ranking",
  "vehicle-capacity-allocation",
  "quarter-wise-salesman-bonus-analysis",
  "daily-employee-salary-calculation",
  "yearly-product-sales-report",
  "batch-wise-order-packaging-allocation",
  "ropeway-station-route-analysis",
  "student-screening-and-failed-subject-analysis",
  "retail-sales-revenue-analysis",
  "employee-performance-analysis",
  "student-performance-and-scholarship-analysis",
  "customer-profitability-and-loyalty-analysis",
  "bank-loan-risk-analysis",
  "hospital-patient-visit-analysis",
  "food-delivery-performance-analysis",
  "website-traffic-quality-analysis",
  "insurance-claim-severity-analysis",
  "hotel-booking-cancellation-analysis",
  "customer-churn-prediction-strategy",
  "subscription-pricing-a-b-test-analysis",
];

// Shorter names for case studies whose full title would be over 60 characters (SEO-027).
const shortCaseStudyNames: Record<string, string> = {
  "ai-for-leaders-enabling-cxos-and-senior-executives-to-drive-enterprise-transformation": "AI for Leaders and CXOs",
  "enterprise-wide-training-in-data-analytics-data-science-and-ai": "Enterprise Data and AI Training",
  "establishing-gurukul-a-centralized-learning-and-development-department-for-workforce-transformation": "Gurukul L&D Department",
  "customer-profitability-and-loyalty-analysis": "Customer Profitability Analysis",
  "student-performance-and-scholarship-analysis": "Student Scholarship Analysis",
  "student-screening-and-failed-subject-analysis": "Student Screening Analysis",
  "subscription-pricing-a-b-test-analysis": "Subscription Pricing A/B Test",
  "batch-wise-order-packaging-allocation": "Order Packaging Allocation",
  "quarter-wise-salesman-bonus-analysis": "Salesman Bonus Analysis",
  "inventory-vs-sales-demand-alignment": "Inventory vs Sales Demand",
  "customer-churn-prediction-strategy": "Customer Churn Prediction",
  "daily-employee-salary-calculation": "Daily Salary Calculation",
  "food-delivery-performance-analysis": "Food Delivery Performance",
  "hotel-booking-cancellation-analysis": "Hotel Booking Cancellations",
  "insurance-claim-severity-analysis": "Insurance Claim Severity",
};

const SMALL_WORDS = new Set(["and", "vs", "of", "in", "for", "to", "with", "a"]);

const caseStudyPageTitle = (slug: string, readableTitle: string) => {
  const full = `${readableTitle} | Case Study | Ivy Professional School`;
  if (full.length <= 60) return full;
  const name =
    shortCaseStudyNames[slug] ??
    slug.split("-").map((w, i) => (i && SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
  return `${name} Case Study | Ivy Pro School`;
};

const titleFromSlug = (slug: string) => {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
};

const normalizeSlug = (slug: string) =>
  titleFromSlug(slug)
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: AsyncPageProps): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = normalizeSlug(slug);
  const readableTitle = normalizedSlug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
  const pageTitle = caseStudyPageTitle(normalizedSlug, readableTitle);

  return withShareTags({
    title: pageTitle,
    description: `Read the ${readableTitle} case study from Ivy Professional School.`,
    alternates: {
      canonical: `https://ivyproschool.com/casestudies/${normalizedSlug}`,
    },
    openGraph: {
      title: pageTitle,
      description: `Read the ${readableTitle} case study from Ivy Professional School.`,
      url: `https://ivyproschool.com/casestudies/${normalizedSlug}`,
      type: "article",
    },
  });
}

export default async function CaseStudyDetailPage({ params }: AsyncPageProps) {
  const { slug } = await params;
  const normalizedSlug = normalizeSlug(slug);

  if (!caseStudySlugs.includes(normalizedSlug)) {
    notFound();
  }

  // Article JSON-LD (with dates) is output by the detail view in ../page.tsx.
  return <CaseStudiesPage initialSlug={normalizedSlug} />;
}
