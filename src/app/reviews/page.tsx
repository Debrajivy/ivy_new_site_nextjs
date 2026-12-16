"use client";

import { COMPANY } from "@/lib/company-facts";
import { sortByEmployer, hikePercent } from "@/lib/company-tiers";
import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Star, Play, ChevronDown, ChevronUp, ArrowRight, Quote, CheckCircle, Briefcase, TrendingUp, Users, Award, ExternalLink } from "lucide-react";

// ─── Alumni images (subset for reviews page) ───────────────────────────────
import AmazonLogo from "@/assests/amazon.webp";
import DeloitteLogo from "@/assests/deloitte.webp";
import PwCLogo from "@/assests/placement/PWC.webp";
import IBMLogo from "@/assests/placement/IBM_MAIN.webp";
import AccentureLogo from "@/assests/placement/accenture.webp";

import PritiJha from "@/assests/alumni/PritiJha.webp";
import AbhinavSinha from "@/assests/alumni/AbhinavSinha.webp";
import AnishBanerjee from "@/assests/alumni/AnishBanerjee.webp";
import PranabKumarPaul from "@/assests/alumni/PranabKumarPaul.webp";
import SarveshLunia from "@/assests/alumni/SarveshLunia.webp";
import MrinalDhar from "@/assests/alumni/MrinalDhar.webp";
import AnkitaPaul from "@/assests/alumni/AnkitaPaul.webp";
import DebapriyaGhosh from "@/assests/alumni/DebapriyaGhosh.webp";
import SatyajitPramanik from "@/assests/alumni/SatyajitPramanik.webp";
import SnehaBaid from "@/assests/alumni/SnehaBaid.webp";
import SankhadiptyaPaul from "@/assests/alumni/SankhadiptyaPaul.webp";
import SunandaKumari from "@/assests/alumni/SunandaKumari.webp";
import BalkrishnaAgarwal from "@/assests/alumni/BalkrishnaAgarwal.webp";
import UdayJaiswal from "@/assests/alumni/UdayJaiswal.webp";
import SayantaniChoudhury from "@/assests/alumni/SayantaniChoudhury.webp";
import SayanNayak from "@/assests/alumni/SayanNayak.webp";
import AninditaMaity from "@/assests/alumni/AninditaMaity.webp";
import PathikritGanguly from "@/assests/alumni/PathikritGanguly.webp";
import ShrutiBanerjee from "@/assests/alumni/ShrutiBanerjee.webp";
import NaiwritaBoral from "@/assests/alumni/NaiwritaBoral.webp";
import ManasKumar from "@/assests/alumni/Manas_Kumar_Profile_Picture.jpg";
import SrinjanaDatta from "@/assests/alumni/Srinjana_Datta_Profile_Picture.png";
import DaipayanChatterjee from "@/assests/alumni/Daipayan_Chatterjee_Profile_Picture.jpg";
import NabanitaMandal from "@/assests/alumni/Nabanita_Mandal_Profile_Picture.jpg";
import ArnabChakraborty from "@/assests/alumni/Arnab_Chakraborty_Profile_Picture.jpg";
import SwarnavaMitra from "@/assests/alumni/Swarnava_Mitra_Profile_Picture.jpg";
import type { StaticImageData } from "next/image";

// ─── Types ───────────────────────────────────────────────────────────────────
interface VideoReview {
  id: string;
  name: string;
  role: string;
  company: string;
  course: string;
  courseSlug: string;
  hikeLabel: string;
  image: StaticImageData;
  videoId: string | null; // null = placeholder shown
  quote: string;
  category: string;
  linkedin?: string;
}

interface WrittenReview {
  id: string;
  name: string;
  role: string;
  company: string;
  course: string;
  courseSlug: string;
  image: StaticImageData;
  rating: number;
  review: string;
  location: string;
  category: string;
  linkedin?: string;
}

interface FeaturedLinkedInReview {
  name: string;
  role: string;
  company?: string;
  review: string;
  linkedin: string;
  linkedinHandle: string;
  image?: StaticImageData;
}

// ─── VIDEO REVIEW DATA ────────────────────────────────────────────────────────
// videoId: null = placeholder (video not yet linked); add YouTube ID when available
const videoReviewData: VideoReview[] = [
  {
    id: "v1",
    name: "Priti Jha",
    role: " Business Intelligence Engineer",
    company: "Amazon",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    hikeLabel: "200% Salary Hike",
    image: PritiJha,
    videoId: null,
    quote:
      "I started with zero coding background. Ivy Pro School’s structured program and live mentorship gave me the confidence to crack my first analytics interview. Today, I work at Amazon—something I never imagined possible..",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/priti-jha/",
  },
  {
    id: "v2",
    name: "Abhinav Sinha",
    role: "Strategic Insights Analyst",
    company: "LinkedIn",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    hikeLabel: "400% Salary Hike",
    image: AbhinavSinha,
    videoId: null,
    quote:
      "From a non-tech background to Amazon in just 8 months—Ivy Pro School made it possible. The IIT Guwahati certification added real credibility to my resume, and the placement team supported me every step of the way.",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/abhinavsinhalinkedin/",
  },
  {
    id: "v3",
    name: "Anish Banerjee",
    role: " Senior Analyst",
    company: "Deloitte",
    course: "Data Analytics and Generative AI",
    courseSlug: "data-analytics-course",
    hikeLabel: "3× Salary Growth",
    image: AnishBanerjee,
    videoId: null,
    quote:
      "The Analytics + GenAI curriculum is exactly what the market demands today. The mock interviews at Ivy were even tougher than the real one.",
    category: "Data Analytics",
    linkedin: "https://linkedin.com/in/anish-banerjee-07a218134/",
  },
  {
    id: "v4",
    name: "Pranab Kumar Paul",
    role: "AWS Data Engineer",
    company: "Tata Consultancy Services",
    course: "Generative AI Course",
    courseSlug: "generative-ai-course",
    hikeLabel: "Top Performer",
    image: PranabKumarPaul,
    videoId: null,
    quote:
      "The Generative AI course at Ivy Pro is one of the most practical programs I’ve come across in India. We built real GenAI tools from scratch, not just learned from slides. PwC hired me specifically for the projects I worked on during the course.",
    category: "Generative AI",
    linkedin: "https://linkedin.com/in/pranabkumarpaul/",
  },
  {
    id: "v5",
    name: "Sarvesh Lunia",
    role: "Business Coordinator",
    company: "Uniper",
    course: "Cloud Data Engineering",
    courseSlug: "cloud-data-engineering-course",
    hikeLabel: "60% Hike",
    image: SarveshLunia,
    videoId: null,
    quote:
      "The Cloud Data Engineering programme with IIT Guwahati equipped me with in-demand skills in Azure and Spark—exactly what Uniper was looking for. The real-world capstone project played a key role in securing my interview.",
    category: "Data Engineering",
    linkedin: "https://linkedin.com/in/sarvesh-lunia/",
  },
  {
    id: "v6",
    name: "Mrinal Dhar",
    role: "Data Scientis",
    company: "Cognizant ",
    course: "Data Engineering Course",
    courseSlug: "data-engineering-course",
    hikeLabel: "55% Hike",
    image: MrinalDhar,
    videoId: null,
    quote:
      "With two years of experience, I felt stuck in my career. After completing Ivy Pro’s Data Engineering programme, I was able to move up two levels. The faculty are industry practitioners, not just theorists.",
    category: "Data Engineering",
    linkedin: "https://linkedin.com/in/mrinal-dhar-387800164/",
  },
];

// ─── WRITTEN REVIEW DATA ──────────────────────────────────────────────────────
const writtenReviewData: WrittenReview[] = [
  // ---- Latest placements (Nov 2026) ----
  {
    id: "w-manas",
    name: "Manas Kumar Chatterjee",
    role: "MIS",
    company: "Sita Fashion Pvt. Ltd.",
    course: "Data Visualization and Reporting",
    courseSlug: "data-visualization-course",
    image: ManasKumar,
    rating: 5,
    review:
      "Prateek sir and Eeshani mam taught me Excel, SQL, Power BI and VBA, and the Ivy team shared valuable job opportunities. The skills and projects I developed played a key role in my application.",
    location: "Kolkata",
    category: "Data Analytics",
    linkedin: "https://www.linkedin.com/in/manas-kumar-5aaab1261/",
  },
  {
    id: "w-srinjana",
    name: "Srinjana Datta",
    role: "MIS Executive Intern",
    company: "Coalsale",
    course: "Data Analysis and Visualization (Power BI)",
    courseSlug: "data-analytics-visualization-course",
    image: SrinjanaDatta,
    rating: 5,
    review:
      "The Data Analytics course at Ivy Professional School helped me build strong practical knowledge and improve my confidence in working with data and industry-related tools.",
    location: "Burdwan",
    category: "Data Analytics",
    linkedin: "https://www.linkedin.com/in/srinjana-datta-77b507220/",
  },
  {
    id: "w-daipayan",
    name: "Daipayan Chatterjee",
    role: "AI & Automation Generalist",
    company: "Skipper",
    course: "Data Science with Machine Learning & AI",
    courseSlug: "data-science-course",
    image: DaipayanChatterjee,
    rating: 5,
    review:
      "Ivy Professional School played a defining role in my career journey. The project-based learning pushed me to build a genuine portfolio of analytics and AI work, and that portfolio is what carried me through interviews and into this role.",
    location: "Kolkata",
    category: "Data Science",
    linkedin: "https://www.linkedin.com/in/daipayan-chatterjee-b2b083424/",
  },
  {
    id: "w-nabanita",
    name: "Nabanita Mandal",
    role: "AI Generalist",
    company: "Vision Sponge Iron Pvt. Ltd.",
    course: "Data Analytics",
    courseSlug: "data-analytics-course",
    image: NabanitaMandal,
    rating: 5,
    review:
      "Completing my training at Ivy Professional School has been a pivotal stepping stone in my career journey. The hands-on curriculum, practical exposure, and continuous mentorship helped build a solid foundation for my professional growth.",
    location: "Kolkata",
    category: "Data Analytics",
    linkedin: "https://www.linkedin.com/in/nabanita-mandal-652050219/",
  },
  // ---- End latest placements ----
  {
    id: "w1",
    name: "Ankita Paul",
    role: "Senior Analyst",
    company: "HSBC",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    image: AnkitaPaul,
    rating: 5,
    review:
      "Moving from HR to Data Science felt difficult at first, but Ivy Pro made the transition possible. The course was structured for career switchers and did not require prior coding experience. Within 5 months of enrolling, I joined my first company.",
    location: "Kolkata",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/ankita-paul-872713105/",
  },
  {
    id: "w2",
    name: "Debapriya Ghosh",
    role: "Senior Associate",
    company: "Clinton Health Access Initiative",
    course: "Data Analytics and Generative AI",
    courseSlug: "data-analytics-course",
    image: DebapriyaGhosh,
    rating: 5,
    review:
      "The blended learning format worked perfectly for me as a working professional. Live classes, recorded sessions, and mentor calls made it easy to stay consistent while managing a full-time job.",
    location: "Bangalore",
    category: "Data Analytics",
    linkedin: "https://linkedin.com/in/debapriya-ghosh/",
  },
  {
    id: "w3",
    name: "Satyajit Pramanik",
    role: "Associate Manager",
    company: "EY",
    course: "Generative AI Course",
    courseSlug: "generative-ai-course",
    image: SatyajitPramanik,
    rating: 5,
    review:
      "Coming from a civil engineering background, I was initially unsure if AI was the right field for me. Ivy Pro’s instructors made the concepts simple, practical, and easy to follow. The IIT Guwahati certification added strong credibility to my profile, and it played an important role in helping me get noticed by Google.",
    location: "Hyderabad",
    category: "Generative AI",
    linkedin: "https://linkedin.com/in/satyajitpramanik/",
  },
  {
    id: "w4",
    name: "Sneha Baid",
    role: "Senior Risk Analytics Consultan",
    company: "Wells Fargo",
    course: "Data Analytics with Visualization",
    courseSlug: "data-analytics-visualization-course",
    image: SnehaBaid,
    rating: 5,
    review:
      "The Tableau and Power BI modules at Ivy Pro were extremely hands-on. By the third week, I was already building real dashboards and understanding how to present insights clearly. During my Accenture interview, the panel appreciated my portfolio projects, and Ivy Pro played a major role in helping me build them.",
    location: "Mumbai",
    category: "Data Analytics",
    linkedin: "https://linkedin.com/in/baidsneha/",
  },
  {
    id: "w5",
    name: "Sankhadiptya Paul",
    role: "Assistant Director",
    company: "HSBC",
    course: "Data Engineering Course",
    courseSlug: "data-engineering-course",
    image: SankhadiptyaPaul,
    rating: 5,
    review:
      "Moved from manual testing to data engineering in 6 months. The live project on building ETL pipelines was the highlight — I literally described that project in my Cognizant interview and got hired.",
    location: "Chennai",
    category: "Data Engineering",
    linkedin: "https://linkedin.com/in/sankhadiptya-paul-381658146/",
  },
  {
    id: "w6",
    name: "Sunanda Kumari",
    role: "Lead Associate",
    company: "INDECOMM",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    image: SunandaKumari,
    rating: 5,
    review:
      "As a fresher with no work experience, I was unsure about my chances. Ivy Pro’s placement support made a real difference. From resume building and LinkedIn optimisation to mock GDs and interview preparation, everything was covered. I got hired soon after completing the course.",
    location: "Kolkata",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/sunanda-kumari-07b9971a7/",
  },
  {
    id: "w7",
    name: "Balkrishna Agarwal",
    role: " Senior Analyst",
    company: "WNS Global Services",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    image: BalkrishnaAgarwal,
    rating: 5,
    review:
      " Coming from a finance background, I knew Data Science was a good career move, but I needed proof of practical skills. The IIT Guwahati certificate and 10+ hands-on projects from Ivy Pro helped me build that credibility. I was placed through campus placement.",
    location: "Mumbai",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/balkrishnaagarwal/",
  },
  {
    id: "w8",
    name: "Uday Jaiswal",
    role: " Associate Director",
    company: "Standard Chartered",
    course: "Generative AI Course",
    courseSlug: "generative-ai-course",
    image: UdayJaiswal,
    rating: 5,
    review:
      "I had no technical background and was working as a content writer before joining Ivy Pro. The GenAI course helped me understand how AI tools are used professionally, from prompt engineering and LLM APIs to building practical bots. The NASSCOM co-branded certificate gave my profile an extra edge.",
    location: "Delhi",
    category: "Generative AI",
    linkedin: "https://linkedin.com/in/uday-prakash-jaiswal-877501b7/",
  },
  {
    id: "w9",
    name: "Sayantani Choudhury",
    role: "Stress testing Manager",
    company: "HSBC",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    image: SayantaniChoudhury,
    rating: 5,
    review:
      "I moved from manual testing to data engineering within 6 months of joining Ivy Pro. The live project on building ETL pipelines was the biggest highlight for me. I explained the same project during my Cognizant interview, and it helped me prove that I had practical, job-ready skills.",
    location: "Kolkata",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/sayantanichoudhury97/",
  },
  {
    id: "w10",
    name: "Sayan Nayak",
    role: "Senior Analyst",
    company: "HSBC",
    course: "Data Analytics and Generative AI",
    courseSlug: "data-analytics-course",
    image: SayanNayak,
    rating: 5,
    review:
      "The Power BI dashboard I built during the course became the strongest part of my interview portfolio. HDFC Bank’s analytics team appreciated the project and fast-tracked my selection. In just 5 months, Ivy Pro helped me make a real career shift.",
    location: "Kolkata",
    category: "Data Analytics",
    linkedin: "https://linkedin.com/in/sayan-nayak-68b529135/",
  },
  {
    id: "w11",
    name: "Anindita Maity",
    role: "Associate Consultant",
    company: "IQVIA",
    course: "Data Science with ML & AI",
    courseSlug: "data-science-course",
    image: AninditaMaity,
    rating: 5,
    review:
      "6. After teaching mathematics for 7 years, I had the conceptual foundation but needed industry-ready skills. Ivy Pro helped me bridge that gap with practical training and projects. I got hired by TCS for their AI team, and I am extremely happy with the outcome.",
    location: "Kolkata",
    category: "Data Science",
    linkedin: "https://linkedin.com/in/anindita-maity-191758175/",
  },
  {
    id: "w12",
    name: "Pathikrit Ganguly",
    role: "Senior Associate",
    company: "PWC",
    course: "Data Analytics and Generative AI",
    courseSlug: "data-analytics-course",
    image: PathikritGanguly,
    rating: 5,
    review:
      "What stood out for me at Ivy Pro was the quality of faculty. My Python instructor was a working data scientist at a Big 4 firm, so the learning was always connected to real industry expectations. That practical exposure helped me confidently prepare for interviews and eventually get placed at KPMG.",
    location: "Bangalore",
    category: "Data Analytics",
    linkedin: "https://linkedin.com/in/pathikrit-ganguly-kol/",
  },
  {
    id: "w13",
    name: "Shruti Banerjee",
    role: "Software Developer ",
    company: "Cognizant",
    course: "Cloud Data Engineering",
    courseSlug: "cloud-data-engineering-course",
    image: ShrutiBanerjee,
    rating: 5,
    review:
      "I was already working in Java development, but I wanted to move into cloud data engineering. Ivy Pro’s Azure and Databricks modules gave me the exact skills I needed to make that shift. The learning was practical, industry-relevant, and helped me earn an internal promotion at Infosys.",
    location: "Pune",
    category: "Data Engineering",
    linkedin: "https://linkedin.com/in/shruti-banerjee06/",
  },
  {
    id: "w14",
    name: "Naiwritа Boral",
    role: "Associate",
    company: "JPMorganChase",
    course: "Data Analytics with Visualization",
    courseSlug: "data-analytics-visualization-course",
    image: NaiwritaBoral,
    rating: 5,
    review:
      "The Power BI dashboard I built during the course became my interview portfolio piece. HDFC Bank's analytics team was impressed enough to fast-track my selection. Career changed in 5 months.",
    location: "Kolkata",
    category: "Data Analytics",
    linkedin: "https://linkedin.com/in/naiwrita-boral/",
  },
];

const featuredLinkedInReviewData: FeaturedLinkedInReview[] = [
  // ---- Latest placements (Nov 2026) ----
  {
    name: "Manas Kumar Chatterjee",
    role: "MIS",
    company: "Sita Fashion Pvt. Ltd.",
    review: "Prateek sir and Eeshani mam taught me Excel, SQL, Power BI and VBA, and the Ivy team shared valuable job opportunities. The skills and projects I developed played a key role in my application.",
    linkedin: "https://www.linkedin.com/in/manas-kumar-5aaab1261/",
    linkedinHandle: "manas-kumar-5aaab1261",
    image: ManasKumar,
  },
  {
    name: "Srinjana Datta",
    role: "MIS Executive Intern",
    company: "Coalsale",
    review: "The Data Analytics course at Ivy Professional School helped me build strong practical knowledge and improve my confidence in working with data and industry-related tools.",
    linkedin: "https://www.linkedin.com/in/srinjana-datta-77b507220/",
    linkedinHandle: "srinjana-datta-77b507220",
    image: SrinjanaDatta,
  },
  {
    name: "Daipayan Chatterjee",
    role: "AI & Automation Generalist",
    company: "Skipper",
    review: "Ivy Professional School played a defining role in my career journey. The project-based learning pushed me to build a genuine portfolio of analytics and AI work, and that portfolio is what carried me through interviews and into this role.",
    linkedin: "https://www.linkedin.com/in/daipayan-chatterjee-b2b083424/",
    linkedinHandle: "daipayan-chatterjee-b2b083424",
    image: DaipayanChatterjee,
  },
  {
    name: "Nabanita Mandal",
    role: "AI Generalist",
    company: "Vision Sponge Iron Pvt. Ltd.",
    review: "Completing my training at Ivy Professional School has been a pivotal stepping stone in my career journey. The hands-on curriculum, practical exposure, and continuous mentorship helped build a solid foundation for my professional growth.",
    linkedin: "https://www.linkedin.com/in/nabanita-mandal-652050219/",
    linkedinHandle: "nabanita-mandal-652050219",
    image: NabanitaMandal,
  },
  {
    name: "Debjani Saha",
    role: "MIS Intern",
    company: "Style Baazar Pvt. Ltd.",
    review: "I would like to sincerely thank Eashani Ma'am and Prateek Sir for their excellent teaching, guidance, and constant support throughout my learning journey. Their support helped me build confidence and strengthen my skills.",
    linkedin: "https://www.linkedin.com/in/debjani-saha-145334351/",
    linkedinHandle: "debjani-saha-145334351",
  },
  {
    name: "Arnab Chakraborty",
    role: "AI Generalist and MIS",
    company: "Dynamic Engineers",
    review: "Thanks to Ivy Proschool's guidance, I secured my role as an AI Generalist and MIS Specialist! Special thanks to Prateek Sir and Eeshani Ma'am, for their constant support from learning to placement.",
    linkedin: "https://www.linkedin.com/in/arnabchakraborty99/",
    linkedinHandle: "arnabchakraborty99",
    image: ArnabChakraborty,
  },
  // ---- End latest placements ----
  {
    name: "Menakshi Naskar",
    role: "Analyst",
    company: "Genpact",
    review: "The course is well-structured, practical, and easy to follow, making complex concepts simple to understand. Throughout my learning journey, the mentors and teaching assistants were incredibly supportive, providing valuable guidance during projects and helping me build confidence in applying my skills.",
    linkedin: "https://www.linkedin.com/in/menakshi-naskar/",
    linkedinHandle: "menakshi-naskar",
  },
  {
    name: "Swarnava Mitra",
    role: "Data Analyst",
    company: "WriteX LLC",
    review: "Ivy Professional School played a key role in shaping my technical expertise and industry readiness, giving me the practical skills and confidence to grow into a leadership role in data analytics.",
    linkedin: "https://www.linkedin.com/in/swarnava-mitra-3b7244221/",
    linkedinHandle: "swarnava-mitra-3b7244221",
    image: SwarnavaMitra,
  },
  {
    name: "Siddhartha Das",
    role: "Results-Driven Business Analyst",
    review: "The Data Visualization & Reporting program at Ivy Professional School, Kolkata, covering Advanced Excel, Power BI, SQL, VBA, and Tableau, has significantly strengthened my analytical and reporting skills. The practical, industry-oriented training has enabled me to automate reports, create interactive dashboards, analyze business data, and deliver actionable insights with confidence in my day-to-day work.",
    linkedin: "https://www.linkedin.com/in/siddhartha4das/",
    linkedinHandle: "siddhartha4das",
  },
  {
    name: "Pallavi Roy",
    role: "Data Analyst",
    review: "Ivy’s structured classroom program and real-time assistance from teachers and mentors helped me develop a fundamental knowledge of analytics. From assignments to hands-on industry-driven projects, the Data Analytics with Visualization program has helped me strengthen my professional portfolio with an extra edge.",
    linkedin: "https://www.linkedin.com/in/pallavi-roy93/",
    linkedinHandle: "pallavi-roy93",
  },
  {
    name: "Sanjana Gupta",
    role: "Data Analyst",
    review: "I am grateful to Ivy Professional School for providing me with a strong foundation in Data Science and Analytics. The well-structured curriculum, hands-on projects, and practical training in Advanced Excel, SQL, Python, Power BI, and Tableau helped me build both technical skills and confidence.",
    linkedin: "https://www.linkedin.com/in/sanjana-gupta-027614307/",
    linkedinHandle: "sanjana-gupta-027614307",
  },
];

// ─── PLACEMENT PARTNERS LOGOS (Illustrative) ────────────────────────────────
// Video reviews: highest salary hike first, ties by employer tier. Others carry no hike data, so they
// follow employer tier only (src/lib/company-tiers.ts). No review is removed.
const videoReviews = sortByEmployer(videoReviewData, (r) => r.company, (r) => hikePercent(r.hikeLabel)).sort(
  (a, b) => hikePercent(b.hikeLabel) - hikePercent(a.hikeLabel)
);
const writtenReviews = sortByEmployer(writtenReviewData, (r) => r.company);
const featuredLinkedInReviews = sortByEmployer(featuredLinkedInReviewData, (r) => r.company);

const placementPartners = [
  { name: "Amazon", logo: "https://logo.clearbit.com/amazon.com" },
  { name: "Google", logo: "https://logo.clearbit.com/google.com" },
  { name: "Microsoft", logo: "https://logo.clearbit.com/microsoft.com" },
  { name: "Deloitte", logo: "https://logo.clearbit.com/deloitte.com" },
  { name: "PwC", logo: "https://logo.clearbit.com/pwc.com" },
  { name: "EY", logo: "https://logo.clearbit.com/ey.com" },
  { name: "KPMG", logo: "https://logo.clearbit.com/kpmg.com" },
  { name: "Accenture", logo: "https://logo.clearbit.com/accenture.com" },
  { name: "IBM", logo: "https://logo.clearbit.com/ibm.com" },
  { name: "TCS", logo: "https://logo.clearbit.com/tcs.com" },
  { name: "Flipkart", logo: "https://logo.clearbit.com/flipkart.com" },
  { name: "HSBC", logo: "https://logo.clearbit.com/hsbc.com" },
];

// ─── FAQ DATA (AEO / Featured Snippets optimised) ────────────────────────────
const FAQ_DATA = [
  {
    question: "Is Ivy Professional School legitimate and trustworthy?",
    answer:
      "**Yes.** Ivy Professional School has been operating since **2008** with **37,500+ alumni** now placed at companies like **Amazon, Google, IBM, Deloitte, PwC, and LinkedIn**. The institute is rated **4.8/5** across 1,300+ verified student reviews. Courses are co-certified with **IIT Guwahati** and endorsed by **NASSCOM and IBM**.",
  },
  {
    question: "What is the average salary hike after completing an Ivy Pro School course?",
    answer:
      "Ivy alumni report an **average salary hike of " + COMPANY.avgSalaryHikeLabel + "** after completing an Ivy Pro School course. Top performers transitioning from non-tech backgrounds into Data Science roles have reported hikes of **200%–400%**. For example, Priti Jha achieved a **200% hike** and Abhinav Sinha achieved a **400% hike** after placement at HSBC and Amazon respectively.",
  },
  {
    question: "Are the reviews on Ivy Professional School's website verified?",
    answer:
      "The success stories and reviews featured on this page are based on **real students who completed courses at Ivy Pro School** and are currently working at the mentioned companies. Many students have LinkedIn profiles linked from their alumni profiles. Video testimonials capture students speaking in their own words about their experience and career outcomes.",
  },
  {
    question: "How long does it take to get placed after an Ivy Pro School course?",
    answer:
      "The typical placement timeline is **3–6 months** after completing the course. Students who are actively engaged with the placement support cell — attending mock interviews, completing LinkedIn optimisation, and applying to recommended job openings — are placed fastest. Some students are placed even before course completion.",
  },
  {
    question: "Does Ivy Pro School work for students from non-technical backgrounds?",
    answer:
      "**Yes — the majority of Ivy Pro's success stories come from non-tech backgrounds.** Alumni who were previously homemakers, pharmacists, school teachers, BPO executives, content writers, and civil engineers have successfully transitioned to Data Science and AI roles at top firms. The curriculum is designed to start from fundamentals with no prior coding required.",
  },
  {
    question: "What makes Ivy Professional School different from other data science institutes in India?",
    answer:
      "Key differentiators include: (1) **IIT Guwahati co-certification** — a government institution's stamp on your resume; (2) **Pay After Placement** option for eligible students; (3) **Industry mentors** who are active practitioners at top firms; (4) **37,500+ alumni network** for peer mentorship and referrals; (5) **Lifetime placement support** — not just 6 months.",
  },
  {
    question: "Can I watch video reviews of Ivy Professional School students?",
    answer:
      "Yes. Ivy Professional School has a **YouTube channel** with video testimonials from alumni. Featured students like **Priti Jha, Abhinav Sinha, Anish Banerjee, and Pranab Kumar Paul** have shared their complete career transformation stories on video. You can also visit our **Alumni page** to read detailed profiles and connect with graduates on LinkedIn.",
  },
];

const FILTER_CATEGORIES = ["All", "Data Science", "Data Analytics", "Generative AI", "Data Engineering"];

const STARS_OVERALL = 4.8;
const TOTAL_REVIEWS = COMPANY.googleReviewsCount;

// ─── Component ────────────────────────────────────────────────────────────────
export default function ReviewsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredVideoReviews = useMemo(
    () =>
      activeFilter === "All"
        ? videoReviews
        : videoReviews.filter((v) => v.category === activeFilter),
    [activeFilter]
  );

  const filteredWrittenReviews = useMemo(
    () =>
      activeFilter === "All"
        ? writtenReviews
        : writtenReviews.filter((w) => w.category === activeFilter),
    [activeFilter]
  );

  const renderBold = (text: string) =>
    text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="font-bold text-[#013a81]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        part
      )
    );

  // Enhanced Schema data for better SEO/AEO
  const schemaData = [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Ivy Professional School",
      url: "https://ivyproschool.com",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: STARS_OVERALL,
        bestRating: "5",
        worstRating: "1",
        ratingCount: TOTAL_REVIEWS,
        reviewCount: TOTAL_REVIEWS,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_DATA.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer.replace(/\*\*/g, ""),
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Ivy Professional School Student Reviews",
      description:
        "Verified reviews from students who completed Data Science, AI and Analytics courses at Ivy Professional School.",
      itemListElement: writtenReviews.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Review",
          author: { "@type": "Person", name: r.name },
          reviewRating: {
            "@type": "Rating",
            ratingValue: r.rating,
            bestRating: 5,
          },
          reviewBody: r.review,
          itemReviewed: {
            "@type": "EducationalOrganization",
            name: "Ivy Professional School",
          },
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-white to-gray-50/50">

        {/* ── HERO SECTION with Dynamic Gradient ─────────────────────────────── */}
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 bg-gradient-to-br from-[#009fda]/5 via-transparent to-[#f7af34]/5"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#f7af34]/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#009fda]/20 rounded-full blur-3xl -z-10"></div>

          <div className="max-w-7xl mx-auto px-4 pt-12 pb-16 relative">
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
              <Link href="/" className="hover:text-[#009fda] transition-colors">Home</Link>
              <span className="text-gray-300">/</span>
              <span className="text-[#009fda] font-semibold">Success Stories & Reviews</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f7af34]/10 to-[#009fda]/10 text-[#013a81] text-sm font-bold px-4 py-2 rounded-full mb-6 border border-[#f7af34]/30">
                  <Award className="w-4 h-4 text-[#f7af34]" /> A Community of 37,500+ Alumni
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-4 leading-[1.2]">
                  Turn Potential into               <span className="bg-gradient-to-r from-[#009fda] to-[#013a81] bg-clip-text text-transparent"> Proven Careers    </span>
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Explore stories from Ivy Professional School&apos;s <strong className="text-[#009fda]">37,500+ alumni community</strong>, including learner journeys, career transformations, and video testimonials in
                  <strong className="text-[#013a81]"> Data Science, Generative AI, and Analytics.</strong>
                </p>
                <div className="flex flex-wrap gap-4 mb-8 items-center">
                  {/* Read Reviews Button */}
                  <Link
                    href="#written-reviews"
                    className="w-64 h-14 border-2 border-[#009fda] text-[#009fda] hover:bg-[#009fda]/5 font-bold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    Read Reviews <Star className="w-4 h-4 fill-[#f7af34] text-[#f7af34]" />
                  </Link>

                  {/* Watch Journey Button */}
                  <a
                    href="#watch-journey"
                    className="w-64 h-14 inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#009fda] to-[#013a81] text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    Watch Their Journey
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                    <TrendingUp className="w-4 h-4 text-[#009fda]" />
                    <span>400% Top Hike</span>
                  </div>
                  <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                    <Users className="w-4 h-4 text-[#009fda]" />
                    <span>500+ Hiring Partners</span>
                  </div>
                </div>
              </div>

              {/* Hero Right - Rating Card */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 relative">
                <div className="absolute -top-3 -right-3 bg-[#f7af34] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">#1 Rated</div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl font-extrabold text-[#013a81]">{STARS_OVERALL}</div>
                  <div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-[#f7af34] text-[#f7af34]" />)}
                    </div>
                    <p className="text-sm text-gray-500">{COMPANY.googleReviewsLabel} Google Reviews</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Placement Rate", value: COMPANY.placementPctLabel, color: "#009fda" },
                    { label: "Average Starting Package", value: "₹8.5 LPA", color: "#013a81" },
                    { label: "Alumni Network", value: COMPANY.alumniLabel, color: "#f7af34" }
                  ].map(stat => (
                    <div key={stat.label} className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">{stat.label}</span>
                      <span className="font-bold text-gray-900">{stat.value}</span>
                      <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: stat.value === COMPANY.placementPctLabel ? COMPANY.placementPctLabel : stat.value === "₹8.5 LPA" ? "85%" : "100%", backgroundColor: stat.color }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PLACEMENT PARTNERS SECTION ────────────────────────────────────── */}
        <section className="py-16 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-center text-xs md:text-sm uppercase tracking-[0.2em] text-gray-500 font-bold mb-12">
              Our Alumni Are Placed At
            </p>

            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
              {[
                { name: "Amazon", logo: AmazonLogo },
                { name: "Deloitte", logo: DeloitteLogo },
                { name: "PwC", logo: PwCLogo },
                { name: "IBM", logo: IBMLogo },
                { name: "Accenture", logo: AccentureLogo },
              ].map((partner) => (
                <div
                  key={partner.name}
                  className="flex justify-center transition-transform duration-300 hover:scale-105"
                >
                  <div className={`relative ${partner.name === "Accenture"
                    ? "w-48 h-20 md:w-60 md:h-24" // Extra large for Accenture
                    : "w-32 h-14 md:w-40 md:h-16" // Standard size for others
                    }`}>
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ─── FILTER TABS with Enhanced Design ──────────────────────────────── */}
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
              <span className="text-xs font-bold text-gray-400 mr-2 shrink-0">Filter by:</span>
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeFilter === cat
                    ? "bg-[#009fda] text-white shadow-md"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#009fda] border border-gray-200"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── VIDEO REVIEWS with Modern Card Design ──────────────────────────── */}
        <section id="watch-journey" className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Watch Their <span className="bg-gradient-to-r from-[#009fda] to-[#013a81] bg-clip-text text-transparent">Journey</span>
              </h2>
              <p className="text-gray-500 mt-2">Video testimonials from alumni now at top global companies</p>
            </div>
            <Link href="/alumni" className="hidden md:flex items-center gap-2 text-[#009fda] font-semibold hover:gap-3 transition-all">
              View All Alumni <ExternalLink className="w-4 h-4" />
            </Link>
          </div>

          {/* Salary hike stories first (highest hike first), then the rest of the students */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredVideoReviews.map((review) => (
              <div key={review.id} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
                  <span className="absolute top-3 right-3 bg-[#f7af34] text-[#013a81] text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
                    {review.hikeLabel}
                  </span>

                <div className="p-5 flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Image src={review.image} alt={review.name} width={48} height={48} className="rounded-full object-cover border-2 border-[#009fda]/20" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-900">{review.name}</h3>
                        {review.linkedin && (
                          <a
                            href={review.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${review.name} LinkedIn profile`}
                            className="flex-shrink-0"
                          >
                            <svg className="w-4 h-4 text-[#0077B5] hover:opacity-80 transition-opacity" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-[#009fda] font-semibold">{review.role} · {review.company}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-[#f7af34] text-[#f7af34]" />)}
                  </div>
                  <blockquote className="relative">
                    <Quote className="w-5 h-5 text-[#009fda]/20 absolute -top-1 -left-1" />
                    <p className="text-gray-600 text-sm leading-relaxed pl-4 italic">"{review.quote}"</p>
                  </blockquote>
                  {/* <Link href={`/courses/${review.courseSlug}`} className="inline-block mt-4 text-xs font-semibold text-[#009fda] hover:underline">
                    View Course →
                  </Link> */}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredLinkedInReviews.map((review) => (
              <article key={review.linkedinHandle} className="flex flex-col rounded-2xl border border-[#009fda]/15 bg-gradient-to-br from-white to-cyan-50/60 p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-[#f7af34] text-[#f7af34]" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-slate-700">
                  “{review.review}”
                </blockquote>
                <a href={review.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center gap-3 border-t border-[#009fda]/10 pt-4 group/profile">
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#009fda] to-[#013a81] text-sm font-bold text-white ring-2 ring-cyan-100">
                    {review.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                    {review.image ? (
                      <Image
                        src={review.image}
                        alt={review.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <img
                        src={`https://unavatar.io/linkedin/${review.linkedinHandle}`}
                        alt={`${review.name} LinkedIn profile`}
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => { event.currentTarget.style.display = "none"; }}
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-bold text-[#013a81] group-hover/profile:text-[#009fda]">
                      {review.name}
                      <svg className="h-4 w-4 shrink-0 text-[#0077B5]" viewBox="0 0 24 24" fill="currentColor" aria-label="LinkedIn">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </span>
                    <span className="block text-xs font-semibold text-slate-600">
                      {review.role}{review.company ? ` · ${review.company}` : ""}
                    </span>
                  </span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="written-reviews" className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                What Our <span className="text-[#009fda]">Alumni Say</span>
              </h2>
              <p className="text-gray-500 mt-2 max-w-2xl mx-auto">Verified reviews from students who transformed their careers with Ivy Pro</p>
            </div>

            {/* Parent Container */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
              {filteredWrittenReviews.map((r) => (
                <div
                  key={r.id}
                  className="inline-block w-full break-inside-avoid bg-white rounded-2xl p-6 mb-6 shadow-md hover:shadow-xl transition-all border border-gray-100"
                >
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={`w-4 h-4 ${s <= r.rating ? "fill-[#f7af34] text-[#f7af34]" : "text-gray-200"}`} />
                    ))}
                  </div>

                  <blockquote className="text-gray-700 text-sm leading-relaxed mb-5 italic">
                    "{r.review}"
                  </blockquote>

                  <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                    <Image
                      src={r.image}
                      alt={r.name}
                      width={44}
                      height={44}
                      className="rounded-full object-cover border-2 border-[#009fda]/20"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-gray-900">{r.name}</p>
                        {r.linkedin && (
                          <a
                            href={r.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${r.name} LinkedIn profile`}
                            className="flex-shrink-0"
                          >
                            <svg className="w-3.5 h-3.5 text-[#0077B5] hover:opacity-80 transition-opacity" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-[#009fda] font-semibold">{r.role} · {r.company}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <ArrowRight className="w-2.5 h-2.5 text-gray-300" />
                        {/* <span className="text-[10px] text-gray-500">{r.role}</span> */}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>


          </div>
        </section>

        {/* ── TRUST BAND with Gradient ────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#009fda] to-[#013a81] py-16 text-white">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="max-w-5xl mx-auto px-4 text-center relative">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Your Career Transformation Starts Here</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Join 37,500+ alumni who trusted Ivy Pro for their career growth. Courses co-certified with IIT Guwahati, backed by NASSCOM & IBM.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/courses/data-science-and-ml-course" className="bg-white text-[#009fda] font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
                Explore Data Science <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="courses/generative-ai-course" className="bg-transparent border-2 border-white/50 text-white font-bold px-8 py-3 rounded-full hover:bg-white/10 transition-all flex items-center gap-2">
                Explore GenAI <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── FAQ with Enhanced Styling ───────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 text-center">Frequently Asked Questions</h2>
          <p className="text-center text-gray-500 mb-10">Everything you need to know about Ivy Pro School</p>
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-lg">
            {FAQ_DATA.map((faq, idx) => (
              <div key={idx} className="transition-all">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center gap-4 px-6 py-5 text-left hover:bg-gray-50 transition-colors group"
                >
                  <span className="font-semibold text-gray-800 group-hover:text-[#009fda] transition-colors">{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#009fda] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 shrink-0 group-hover:text-[#009fda]" />
                  )}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? "max-h-96" : "max-h-0"}`}>
                  <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {renderBold(faq.answer)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FINAL CTA with Bold Design ───────────────────────────────────────── */}
        <section className="bg-white border-t border-gray-100 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Ready to Write Your Own Success Story?</h2>
              <p className="text-gray-500 mb-8">Talk to a career counselor, check your eligibility, or explore our course catalogue — all for free.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact-us" className="bg-[#009fda] hover:bg-[#013a81] text-white font-bold px-8 py-3 rounded-full transition-all shadow-md hover:shadow-xl flex items-center gap-2">
                  Talk to a Counselor <ArrowRight className="w-4 h-4" />
                </Link>
                {/* <Link href="/courses/data-science-course" className="border-2 border-[#009fda] text-[#009fda] hover:bg-[#009fda] hover:text-white font-bold px-8 py-3 rounded-full transition-all">
                  Explore All Courses
                </Link> */}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
