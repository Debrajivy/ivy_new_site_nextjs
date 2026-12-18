import { COMPANY } from "@/lib/company-facts";
import { getCourseFacts } from "@/lib/course-facts";

/**
 * Course JSON-LD for course pages (SEO-004).
 * Built only from confirmed values in src/lib/course-facts.ts (same source as the "At a glance" block).
 * Rendered only when the course has BOTH a confirmed mode and confirmed hours (the same "hours" field the hero and FAQ use),
 * because Google's Course schema needs courseMode and a workload on every course instance.
 * Courses without them output nothing until their facts are confirmed.
 * The offer (fee) is added only where a fee is confirmed. The fee is stated "+ GST", so tax is marked as not included.
 */

type CourseMode = "Onsite" | "Online" | "Blended";

type CourseInstanceNode = {
  "@type": "CourseInstance";
  courseMode: CourseMode;
  courseWorkload: string;
};

type OfferNode = {
  "@type": "Offer";
  category: "Paid";
  price: number;
  priceCurrency: "INR";
  url: string;
  priceSpecification: {
    "@type": "UnitPriceSpecification";
    price: number;
    priceCurrency: "INR";
    valueAddedTaxIncluded: false;
  };
};

type CourseNode = {
  "@context": "https://schema.org";
  "@type": "Course";
  "@id": string;
  name: string;
  description: string;
  url: string;
  inLanguage: "en-IN";
  provider: { "@type": "EducationalOrganization"; "@id": string; name: string; sameAs: string };
  hasCourseInstance: CourseInstanceNode[];
  offers?: OfferNode[];
};

// Wording used in course-facts.ts "mode" values, mapped to schema.org course modes.
const MODE_MAP: Record<string, CourseMode> = {
  classroom: "Onsite",
  "live online": "Online",
  online: "Online",
  hybrid: "Blended",
  "live classes with recorded sessions": "Online",
  "online only (live sessions + self-paced content)": "Online",
};

function parseModes(mode: string): CourseMode[] | undefined {
  const modes: CourseMode[] = [];
  for (const part of mode.split(",")) {
    const m = MODE_MAP[part.trim().toLowerCase()];
    if (!m) return undefined; // wording we do not recognise: leave the schema out rather than guess
    if (!modes.includes(m)) modes.push(m);
  }
  return modes.length ? modes : undefined;
}

// Hours -> "PT232H". A month range cannot be expressed as one workload, so only hours are used.
// (The SEO-004 hold on generative-ai-course is gone: SET-05 gave that page its own FAQ, whose duration answer
// is built from the same hours.)
export function courseSchema(slug: string, name: string, description: string): CourseNode | null {
  const facts = getCourseFacts(slug);
  if (!facts?.mode || !facts.hours) return null;
  const modes = parseModes(facts.mode);
  const workload = `PT${facts.hours}H`;
  if (!modes) return null;

  const url = `${COMPANY.url}/courses/${slug}`;
  const node: CourseNode = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: name.trim(),
    description,
    url,
    inLanguage: "en-IN",
    provider: { "@type": "EducationalOrganization", "@id": `${COMPANY.url}/#organization`, name: COMPANY.name, sameAs: COMPANY.url },
    hasCourseInstance: modes.map((courseMode) => ({ "@type": "CourseInstance", courseMode, courseWorkload: workload })),
  };
  if (facts.feeInr) {
    node.offers = [
      {
        "@type": "Offer",
        category: "Paid",
        price: facts.feeInr,
        priceCurrency: "INR",
        url,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: facts.feeInr,
          priceCurrency: "INR",
          valueAddedTaxIncluded: false,
        },
      },
    ];
  }
  return node;
}

export default function CourseJsonLd({ slug, name, description }: { slug: string; name: string; description: string }) {
  const data = courseSchema(slug, name, description);
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
