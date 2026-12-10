// src/lib/course-facts.ts (import as "@/lib/course-facts")
// Course facts for the "At a glance" block on course pages (SEO-015).
// Source: ivy-seo-autopilot/config/course_facts.csv, rows confirmed 2026-12-01 by Debraj (from live page text).
// Mode for Data Engineering (all 7 pages), Generative AI, AI and Machine Learning and AI for Beginners confirmed by Debraj on 2026-12-10.
// Only values the course page itself already states with one consistent value. A missing field is left out
// on purpose (not stated, or stated two different ways). Never add a value here that is not in that CSV.
// Not included on purpose: next batch dates, job guarantee / refund wording, salary or LPA figures.

export type CourseFacts = {
  duration?: string;
  feeInr?: number; // shown as "₹<amount> + GST"
  feeNote?: string;
  installments?: boolean;
  mode?: string;
  certificate?: string;
  placementSupport?: string;
  eligibility?: string;
};

export const COURSE_FACTS: Record<string, CourseFacts> = {
  "data-science-course-kolkata": {
    duration: "232 hours, 6 to 11 months",
    feeInr: 56000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    placementSupport: "Placement assistance: resume building, mock interviews, career mentoring, and access to hiring partners",
    eligibility: "This Data Science course in Kolkata is ideal for fresh graduates, working professionals, IT engineers, analysts, and career switchers who want to build a strong career in data science, machine learning, and AI."
  },
  "data-science-course-delhi": {
    duration: "232 hours, 6 to 11 months",
    feeInr: 56000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    placementSupport: "Placement assistance: resume preparation, mock interviews, career guidance, and access to a network of hiring partners",
    eligibility: "The Data Science course in Delhi is suitable for fresh graduates, working professionals, IT professionals, engineers, analysts, and individuals looking to transition into data science, machine learning, and AI roles."
  },
  "data-science-course-bangalore": {
    duration: "232 hours, 6 to 11 months",
    mode: "Classroom, live online, hybrid",
    placementSupport: "Placement assistance: resume building, mock interviews, and connections with Bangalore's top tech recruiters",
    eligibility: "Graduates or final-year students from Engineering, Science, Commerce, or Management backgrounds are eligible to apply."
  },
  "data-science-course-mumbai": {
    duration: "232 hours, 6 to 11 months",
    feeInr: 56000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    placementSupport: "Placement assistance: resume reviews, mock interviews, and access to hiring partners",
    eligibility: "This course is ideal for fresh graduates, working professionals, IT engineers, and career switchers in Mumbai looking to build expertise in analytics, ML, and AI."
  },
  "data-science-course-pune": {
    duration: "232 hours, 6 to 11 months",
    feeInr: 56000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    placementSupport: "Placement assistance: resume building, mock interviews, career mentoring, and access to hiring partners",
    eligibility: "The Data Science Course in Pune is ideal for fresh graduates, working professionals, IT engineers, analysts, and career switchers aiming to build a career in data science, machine learning, and artificial intelligence."
  },
  "data-science-course-chennai": {
    duration: "232 hours, 6 to 11 months",
    feeInr: 56000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    placementSupport: "Placement assistance",
    eligibility: "Graduates, IT professionals, engineers, and career switchers interested in analytics and AI can enroll in this program."
  },
  "data-engineering-course-kolkata": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-engineering-course-delhi": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-engineering-course-bangalore": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-engineering-course-mumbai": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-engineering-course-pune": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-engineering-course-chennai": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-analytics-course-kolkata": {
    duration: "160 hours, 6 to 8 months",
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume preparation, interview guidance, mock interviews, and career mentoring",
    eligibility: "This course is suitable for graduates, working professionals, commerce and management students, engineers, and individuals in Kolkata looking to build practical data analytics and reporting skills."
  },
  "data-analytics-course-delhi": {
    duration: "160 hours, 6 to 8 months",
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, mock interviews, career mentoring, and access to hiring partners",
    eligibility: "This Data Analytics course in Delhi is ideal for fresh graduates, working professionals, IT engineers, analysts, and career switchers who want to build a strong foundation in data analytics, business intelligence, and data-driven decision-making."
  },
  "data-analytics-course-bangalore": {
    duration: "160 hours, 6 to 8 months",
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance",
    eligibility: "This course is ideal for graduates, software professionals, startup employees, engineers, and working professionals in Bangalore aiming to build strong analytics and data-driven decision-making skills."
  },
  "data-analytics-course-mumbai": {
    duration: "160 hours, 6 to 8 months",
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume optimization, interview preparation, mock interviews, and guidance on analytics career paths",
    eligibility: "The program is designed for graduates, early-career professionals, domain experts from finance, operations or sales, and professionals looking to move into analytics-driven roles using data and dashboards."
  },
  "data-analytics-course-pune": {
    duration: "160 hours, 6 to 8 months",
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance",
    eligibility: "This course is ideal for graduates, software professionals, startup employees, engineers, and working professionals in Pune aiming to build strong analytics and data-driven decision-making skills."
  },
  "data-analytics-course-chennai": {
    duration: "160 hours, 6 to 8 months",
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance",
    eligibility: "This course is ideal for graduates, software professionals, startup employees, engineers, and working professionals in Chennai aiming to build strong analytics and data-driven decision-making skills."
  },
  "data-science-and-ml-course": {
    feeInr: 56000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Hybrid",
    placementSupport: "Lifetime placement assistance",
    eligibility: "Graduates, final-year students, and working professionals in any field can apply."
  },
  "data-engineering-course": {
    duration: "160 hours",
    feeInr: 58500,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate; prepares for Databricks Certified Data Engineer Associate exam (exam fee paid to Databricks)",
    placementSupport: "Lifetime placement assistance: resume and GitHub review, mock interviews, interview questions in every session"
  },
  "data-analytics-course": {
    feeInr: 42000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Live classes with recorded sessions",
    placementSupport: "Placement assistance: job fairs and referrals",
    eligibility: "Anyone including students, recent graduates, and working professionals from any background."
  },
  "data-analytics-and-generative-ai-course": {
    feeInr: 41000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, interview prep, and job referrals",
    eligibility: "Freshers and professionals; non-technical backgrounds eligible; no prior coding experience required"
  },
  "generative-ai-course": {
    duration: "160 hours",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement support"
  },
  "ai-product-manager-course": {
    feeInr: 29000,
    installments: true,
    mode: "Live classes with recorded sessions",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, interview preparation, mock interviews, and job referrals",
    eligibility: "This course is designed for product managers, product leaders, team leads, and professionals who want to integrate AI into project workflows and decision-making."
  },
  "no-upfront-fees-data-science-and-ml-course": {
    mode: "Online only (live sessions + self-paced content)",
    placementSupport: "Placement assistance: job fairs and one-on-one guidance",
    eligibility: "80% throughout 10th and 12th grade, no gap year or month, science background, no commerce, no arts"
  },
  "ai-machine-learning-course": {
    duration: "80 hours",
    feeInr: 39000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance",
    eligibility: "It is ideal for software engineers, data analysts, STEM graduates, and professionals looking to pivot into AI-specific roles."
  },
  "generative-ai-course-kolkata": {
    duration: "160 hours, 6 to 11 months",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    placementSupport: "Lifetime placement assistance: 1:1 career counseling, ATS-optimized resume building, mock interviews, and access to a network of hiring partners",
    eligibility: "The course is open to anyone with a logical mindset. Graduates from engineering, science, commerce, or management backgrounds are eligible to enroll."
  },
  "generative-ai-course-bangalore": {
    duration: "160 hours, 6 to 10 months",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: interview coaching, resume building, and direct access to our network of hiring partners in Bangalore’s AI industry",
    eligibility: "The course is suitable for individuals with a basic understanding of programming and mathematics. A background in computer science, engineering, or a related field is helpful but not mandatory."
  },
  "generative-ai-course-delhi": {
    duration: "160 hours, 6 to 11 months",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, mock interviews, career counseling, and direct access to our network of hiring partners",
    eligibility: "A basic understanding of programming and mathematics is recommended, but not mandatory. We start with Python programming and essential AI concepts, making it accessible even for beginners."
  },
  "generative-ai-course-mumbai": {
    duration: "160 hours, 6 to 10 months",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume reviews, mock interviews, and connections to hiring companies in Mumbai’s AI sector",
    eligibility: "The course is suitable for anyone with basic knowledge of programming and math. Graduates from engineering, computer science, or related fields can join, and it's also open to career switchers from non-technical backgrounds."
  },
  "generative-ai-course-pune": {
    duration: "160 hours, 6 to 10 months",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, interview prep, mock interviews, and hiring partner referrals",
    eligibility: "Graduates, working professionals, and career switchers with basic logical thinking and interest in AI are eligible. Prior technical background is helpful but not mandatory."
  },
  "generative-ai-course-chennai": {
    duration: "160 hours, 6 to 10 months",
    feeInr: 69000,
    feeNote: "Registration fee ₹10,000 + GST, or pay full amount upfront",
    installments: true,
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement assistance: resume building, interview preparation, mock interviews, and access to hiring partners",
    eligibility: "Graduates, working professionals, and career switchers from both technical and non-technical backgrounds can enroll. Basic logical thinking and interest in AI are sufficient."
  },
  "ai-for-entrepreneurs-course": {
    duration: "20 hours",
    feeInr: 34900,
    feeNote: "Registration fee ₹14,950 + GST, or pay full amount upfront; includes tuition fee, lab access and learning materials",
    mode: "Classroom, online",
    certificate: "Ivy Professional School certificate"
  },
  "ai-for-beginners-course": {
    duration: "20 hours, 6 weeks",
    feeInr: 10000,
    feeNote: "Discounted fee ₹8,500 + GST for students who scored above 80% in their last completed class",
    mode: "Classroom, live online, hybrid",
    certificate: "Ivy Professional School certificate",
    placementSupport: "Placement support",
    eligibility: "This AI course for beginners is designed for anyone who wants to understand and use AI effectively: high school students, college students, working professionals, and even business owners. No prior technical background is required."
  }
};

export function getCourseFacts(slug: string): CourseFacts | undefined {
  return COURSE_FACTS[slug];
}
