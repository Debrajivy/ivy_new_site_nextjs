// src/lib/course-facts.ts (import as "@/lib/course-facts")
// Single source for course facts on course pages (SEO-015, SEO-004, SET-05).
// The hero, "At a glance", the FAQ duration answer, the fee block, the batch banner and the
// Course JSON-LD all read from this file. Never type one of these facts directly into a page.
//
// Source: ivy-seo-autopilot/config/course_facts.csv, rows confirmed 2026-12-01 by Debraj (from live page text).
// Mode for Data Engineering (all 7 pages), Generative AI, AI and Machine Learning and AI for Beginners confirmed by Debraj on 2026-12-10.
// SET-05 (2026-12-18): same values, split into fields so every block reads the same one.
// A missing field is left out on purpose (not confirmed, or stated two different ways). Rules for a missing field:
//   fee missing      -> pages show FEE_ON_REQUEST and the schema has no offer
//   hours missing    -> no hours shown in the hero, FAQ says to contact admissions, no Course schema
//   batch date unset -> NEXT_BATCH_FALLBACK
// Never add a value here that is not in that CSV. Not included on purpose: job guarantee or refund wording, salary or LPA figures.

export type CourseFacts = {
  /** The course's own name, only where the page's internal title belongs to another course. */
  name?: string;
  /** Total teaching hours. */
  hours?: number;
  /** Calendar length, for example "6 to 11 months". */
  span?: string;
  /** Course fee in INR, shown as "₹<amount> + GST". */
  feeInr?: number;
  /** Registration fee in INR. Left out when it equals the course fee, so only one amount shows. */
  registrationFeeInr?: number;
  discountFeeInr?: number;
  discountNote?: string;
  /** What the fee includes. */
  feeIncludes?: string;
  /** Payment terms that replace the fee (Pay after Placement). */
  paymentTerms?: string;
  installments?: boolean;
  mode?: string;
  certificate?: string;
  placementSupport?: string;
  eligibility?: string;
};

export const FEE_ON_REQUEST = "Fee on request";
export const NEXT_BATCH_FALLBACK = "Next batch: contact us for dates";

/** SET-05 item 9: the one wording for Pay after Placement, used on the page, in the FAQ and in the schema. */
export const PAY_AFTER_PLACEMENT_TERMS =
  "Pay 17.5% of your monthly salary for up to 36 months after placement, capped at Rs 1,35,000 + GST.";

// ---------- Next batch ----------
// One date for every course page unless a course has its own. ISO format (YYYY-MM-DD).
// Leave empty to show NEXT_BATCH_FALLBACK. A date in the past is never shown (checked at build and again in the browser).
// 2026-12-21: set by Debraj on 2026-12-10 (commit 3875ad6).
// AI for Entrepreneurs (26 Oct 2026) and AI for Beginners (4 May 2026) had their own dates; both are past, so they are not set.
export const NEXT_BATCH_DEFAULT = "2026-12-21";
export const NEXT_BATCH_BY_SLUG: Record<string, string | null> = {
  // null = this course does not follow the default date
  "ai-for-entrepreneurs-course": null,
  "ai-for-beginners-course": null,
};

const REG_10K = 10000;
const MODE_ALL = "Classroom, live online, hybrid";
const DE_CERTIFICATE =
  "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)";
const DE_PLACEMENT = "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session";

const ds = (placementSupport: string, eligibility: string): CourseFacts => ({
  hours: 232,
  span: "6 to 11 months",
  feeInr: 56000,
  registrationFeeInr: REG_10K,
  installments: true,
  mode: MODE_ALL,
  placementSupport,
  eligibility,
});

const de: CourseFacts = {
  hours: 160,
  feeInr: 58500,
  registrationFeeInr: REG_10K,
  installments: true,
  mode: MODE_ALL,
  certificate: DE_CERTIFICATE,
  placementSupport: DE_PLACEMENT,
};

const da = (placementSupport: string, eligibility: string): CourseFacts => ({
  hours: 160,
  span: "6 to 8 months",
  feeInr: 42000,
  registrationFeeInr: REG_10K,
  installments: true,
  mode: MODE_ALL,
  certificate: "Ivy Professional School certificate",
  placementSupport,
  eligibility,
});

// Generative AI: the city pages stated two different calendar lengths (6 to 11 months on Kolkata and Delhi,
// 6 to 10 months on the other four), so only the 160 hours that every page agrees on is used.
const genai = (overrides: Partial<CourseFacts>): CourseFacts => ({
  hours: 160,
  feeInr: 69000,
  registrationFeeInr: REG_10K,
  installments: true,
  mode: MODE_ALL,
  certificate: "Ivy Professional School certificate",
  ...overrides,
});

export const COURSE_FACTS: Record<string, CourseFacts> = {
  // ---------- Data Science with ML & AI ----------
  "data-science-and-ml-course": {
    // hours and duration not confirmed (hero said 232 hours, FAQ said 225 hours over 45 weeks)
    feeInr: 56000,
    registrationFeeInr: REG_10K,
    installments: true,
    mode: "Hybrid",
    placementSupport: "Lifetime placement assistance",
    eligibility: "Graduates, final-year students, and working professionals in any field can apply.",
  },
  "data-science-course-kolkata": ds(
    "Placement assistance: resume building, mock interviews, career mentoring, and access to hiring partners",
    "This Data Science course in Kolkata is ideal for fresh graduates, working professionals, IT engineers, analysts, and career switchers who want to build a strong career in data science, machine learning, and AI."
  ),
  "data-science-course-delhi": ds(
    "Placement assistance: resume preparation, mock interviews, career guidance, and access to a network of hiring partners",
    "The Data Science course in Delhi is suitable for fresh graduates, working professionals, IT professionals, engineers, analysts, and individuals looking to transition into data science, machine learning, and AI roles."
  ),
  "data-science-course-bangalore": {
    // Fee not confirmed for Bangalore: the page shows FEE_ON_REQUEST until it is.
    ...ds(
      "Placement assistance: resume building, mock interviews, and connections with Bangalore's top tech recruiters",
      "Graduates or final-year students from Engineering, Science, Commerce, or Management backgrounds are eligible to apply."
    ),
    feeInr: undefined,
    registrationFeeInr: undefined,
    installments: undefined,
  },
  "data-science-course-mumbai": ds(
    "Placement assistance: resume reviews, mock interviews, and access to hiring partners",
    "This course is ideal for fresh graduates, working professionals, IT engineers, and career switchers in Mumbai looking to build expertise in analytics, ML, and AI."
  ),
  "data-science-course-pune": ds(
    "Placement assistance: resume building, mock interviews, career mentoring, and access to hiring partners",
    "The Data Science Course in Pune is ideal for fresh graduates, working professionals, IT engineers, analysts, and career switchers aiming to build a career in data science, machine learning, and artificial intelligence."
  ),
  "data-science-course-chennai": ds(
    "Placement assistance",
    "Graduates, IT professionals, engineers, and career switchers interested in analytics and AI can enroll in this program."
  ),
  "iit-data-science-course": {
    // Own entry so the page stops showing the DSML title, fee and FAQ.
    // Name from this page's own meta title. Mode is the default for main course pages (SET-05 FACTS).
    // Hours, duration and fee not confirmed.
    name: "Data Science Course with IIT Guwahati",
    mode: MODE_ALL,
  },
  "no-upfront-fees-data-science-and-ml-course": {
    paymentTerms: PAY_AFTER_PLACEMENT_TERMS,
    mode: "Online only (live sessions + self-paced content)",
    placementSupport: "Placement assistance: job fairs and one-on-one guidance",
    eligibility: "80% throughout 10th and 12th grade, no gap year or month, science background, no commerce, no arts",
  },

  // ---------- Data Engineering ----------
  "data-engineering-course": de,
  "data-engineering-course-kolkata": de,
  "data-engineering-course-delhi": de,
  "data-engineering-course-bangalore": de,
  "data-engineering-course-mumbai": de,
  "data-engineering-course-pune": de,
  "data-engineering-course-chennai": de,

  // ---------- Data Analytics With Visualization ----------
  "data-analytics-course": {
    // hours and duration not confirmed for the main page (hero said 160 hours, FAQ said 225 hours over 14 weeks)
    feeInr: 42000,
    registrationFeeInr: REG_10K,
    installments: true,
    mode: "Live classes with recorded sessions",
    placementSupport: "Placement assistance: job fairs and referrals",
    eligibility: "Anyone including students, recent graduates, and working professionals from any background.",
  },
  "data-analytics-course-kolkata": da(
    "Placement assistance: resume preparation, interview guidance, mock interviews, and career mentoring",
    "This course is suitable for graduates, working professionals, commerce and management students, engineers, and individuals in Kolkata looking to build practical data analytics and reporting skills."
  ),
  "data-analytics-course-delhi": da(
    "Placement assistance: resume building, mock interviews, career mentoring, and access to hiring partners",
    "This Data Analytics course in Delhi is ideal for fresh graduates, working professionals, IT engineers, analysts, and career switchers who want to build a strong foundation in data analytics, business intelligence, and data-driven decision-making."
  ),
  "data-analytics-course-bangalore": da(
    "Placement assistance",
    "This course is ideal for graduates, software professionals, startup employees, engineers, and working professionals in Bangalore aiming to build strong analytics and data-driven decision-making skills."
  ),
  "data-analytics-course-mumbai": da(
    "Placement assistance: resume optimization, interview preparation, mock interviews, and guidance on analytics career paths",
    "The program is designed for graduates, early-career professionals, domain experts from finance, operations or sales, and professionals looking to move into analytics-driven roles using data and dashboards."
  ),
  "data-analytics-course-pune": da(
    "Placement assistance",
    "This course is ideal for graduates, software professionals, startup employees, engineers, and working professionals in Pune aiming to build strong analytics and data-driven decision-making skills."
  ),
  "data-analytics-course-chennai": da(
    "Placement assistance",
    "This course is ideal for graduates, software professionals, startup employees, engineers, and working professionals in Chennai aiming to build strong analytics and data-driven decision-making skills."
  ),
  "data-visualization-course": {
    // Own entry so the page stops showing the Data Analytics and Generative AI title, fee (₹41,000) and FAQ.
    // Name from this page's own meta title. Mode is the default for main course pages (SET-05 FACTS).
    // Hours, duration and fee not confirmed.
    name: "Data Visualization Course",
    mode: MODE_ALL,
  },
  "data-analytics-and-generative-ai-course": {
    // hours and duration not confirmed (hero said 160 hours, FAQ said 225 hours over 14 weeks)
    feeInr: 41000,
    registrationFeeInr: REG_10K,
    installments: true,
    mode: "Classroom, live online",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, interview prep, and job referrals",
    eligibility: "Freshers and professionals; non-technical backgrounds eligible; no prior coding experience required",
  },

  // ---------- Generative AI ----------
  "generative-ai-course": genai({ placementSupport: "Placement support" }),
  "generative-ai-course-kolkata": genai({
    certificate: undefined,
    placementSupport: "Lifetime placement assistance: 1:1 career counseling, ATS-optimized resume building, mock interviews, and access to a network of hiring partners",
    eligibility: "The course is open to anyone with a logical mindset. Graduates from engineering, science, commerce, or management backgrounds are eligible to enroll.",
  }),
  "generative-ai-course-bangalore": genai({
    mode: "Classroom, live online",
    placementSupport: "Placement assistance: interview coaching, resume building, and direct access to our network of hiring partners in Bangalore’s AI industry",
    eligibility: "The course is suitable for individuals with a basic understanding of programming and mathematics. A background in computer science, engineering, or a related field is helpful but not mandatory.",
  }),
  "generative-ai-course-delhi": genai({
    placementSupport: "Placement assistance: resume building, mock interviews, career counseling, and direct access to our network of hiring partners",
    eligibility: "A basic understanding of programming and mathematics is recommended, but not mandatory. We start with Python programming and essential AI concepts, making it accessible even for beginners.",
  }),
  "generative-ai-course-mumbai": genai({
    placementSupport: "Placement assistance: resume reviews, mock interviews, and connections to hiring companies in Mumbai’s AI sector",
    eligibility: "The course is suitable for anyone with basic knowledge of programming and math. Graduates from engineering, computer science, or related fields can join, and it's also open to career switchers from non-technical backgrounds.",
  }),
  "generative-ai-course-pune": genai({
    placementSupport: "Placement assistance: resume building, interview prep, mock interviews, and hiring partner referrals",
    eligibility: "Graduates, working professionals, and career switchers with basic logical thinking and interest in AI are eligible. Prior technical background is helpful but not mandatory.",
  }),
  "generative-ai-course-chennai": genai({
    placementSupport: "Placement assistance: resume building, interview preparation, mock interviews, and access to hiring partners",
    eligibility: "Graduates, working professionals, and career switchers from both technical and non-technical backgrounds can enroll. Basic logical thinking and interest in AI are sufficient.",
  }),

  // ---------- Other courses ----------
  "ai-product-manager-course": {
    // hours and duration not confirmed (hero said 24 hours, FAQ said 25 to 30 hours over 6 to 8 weeks)
    feeInr: 29000,
    installments: true,
    mode: "Live classes with recorded sessions",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, interview preparation, mock interviews, and job referrals",
    eligibility: "This course is designed for product managers, product leaders, team leads, and professionals who want to integrate AI into project workflows and decision-making.",
  },
  "ai-machine-learning-course": {
    hours: 80,
    feeInr: 39000,
    registrationFeeInr: REG_10K,
    installments: true,
    mode: MODE_ALL,
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance",
    eligibility: "It is ideal for software engineers, data analysts, STEM graduates, and professionals looking to pivot into AI-specific roles.",
  },
  "ai-for-entrepreneurs-course": {
    hours: 20,
    feeInr: 34900,
    registrationFeeInr: 14950,
    feeIncludes: "Includes tuition fee, lab access and learning materials",
    mode: "Classroom, online",
    certificate: "Ivy Professional School certificate",
  },
  "ai-for-beginners-course": {
    hours: 20,
    span: "6 weeks",
    // Registration fee equals the course fee (₹10,000), so only the course fee is shown.
    feeInr: 10000,
    discountFeeInr: 8500,
    discountNote: "for students who scored above 80% in their last completed class",
    mode: MODE_ALL,
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement support",
    eligibility: "This AI course for beginners is designed for anyone who wants to understand and use AI effectively: high school students, college students, working professionals, and even business owners. No prior technical background is required.",
  },
};

export function getCourseFacts(slug: string): CourseFacts | undefined {
  return COURSE_FACTS[slug];
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The name to show for a course: its own name where set, else the page title. */
export function courseDisplayName(slug: string, title: string): string {
  return (COURSE_FACTS[slug]?.name ?? title).trim();
}

/** "232 hours, 6 to 11 months", "160 hours", or undefined when hours are not confirmed. */
export function courseDurationLabel(slug: string): string | undefined {
  const f = COURSE_FACTS[slug];
  if (!f?.hours) return undefined;
  return f.span ? `${f.hours} hours, ${f.span}` : `${f.hours} hours`;
}

/** "₹56,000 + GST", the Pay after Placement terms, or FEE_ON_REQUEST. */
export function courseFeeLabel(slug: string): string {
  const f = COURSE_FACTS[slug];
  if (f?.feeInr) return `${inr(f.feeInr)} + GST`;
  if (f?.paymentTerms) return f.paymentTerms;
  return FEE_ON_REQUEST;
}

/** Notes shown under the fee: registration fee, discount, inclusions, installments. */
export function courseFeeNotes(slug: string): string[] {
  const f = COURSE_FACTS[slug];
  if (!f) return [];
  const notes: string[] = [];
  if (f.registrationFeeInr && f.registrationFeeInr !== f.feeInr) {
    notes.push(`Registration fee ${inr(f.registrationFeeInr)} + GST, or pay full amount upfront`);
  }
  if (f.discountFeeInr) notes.push(`Discounted fee ${inr(f.discountFeeInr)} + GST ${f.discountNote ?? ""}`.trim());
  if (f.feeIncludes) notes.push(f.feeIncludes);
  if (f.installments) notes.push("Installments available");
  return notes;
}

/** The answer to "What is the duration of the course?", built from the same fields as the hero and schema. */
export function courseDurationAnswer(slug: string, title: string): string {
  const name = courseDisplayName(slug, title);
  const f = COURSE_FACTS[slug];
  if (!f?.hours) {
    return `Please contact our admissions team for the current duration and schedule of the ${name}.`;
  }
  const length = f.span ? `${f.hours} hours over ${f.span}` : `${f.hours} hours`;
  return f.mode ? `${name} runs for ${length}. Mode: ${f.mode}.` : `${name} runs for ${length}.`;
}

function isoToday(now: Date): string {
  // Dates are compared in India time, where the batches run.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

/** The next batch date (ISO) for a course, or undefined when none is set or the date has passed. */
export function nextBatchDate(slug: string, now: Date = new Date()): string | undefined {
  const own = slug in NEXT_BATCH_BY_SLUG ? NEXT_BATCH_BY_SLUG[slug] : NEXT_BATCH_DEFAULT;
  if (!own) return undefined;
  return own >= isoToday(now) ? own : undefined;
}

/** "Next batch starts 21 December 2026", or NEXT_BATCH_FALLBACK. */
export function nextBatchLabel(slug: string, now: Date = new Date()): string {
  const iso = nextBatchDate(slug, now);
  if (!iso) return NEXT_BATCH_FALLBACK;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const label = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
  return `Next batch starts ${label}`;
}
