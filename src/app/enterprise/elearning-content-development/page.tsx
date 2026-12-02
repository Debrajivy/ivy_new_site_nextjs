import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY } from "@/lib/company-facts";
import { ArrowRight, Check, PlayCircle } from "lucide-react";
import styles from "./elearning.module.css";
import ConsultationForm from "./ConsultationForm";
import { capabilityVideos, showreel, toEmbedUrl, type VideoSlot } from "./media";
import itcLogo from "@/assests/ITC.png";
import tescoLogo from "@/assests/Tescotra.webp";
import tataSteelLogo from "@/assests/Tata Steel.png";
import mspSteelLogo from "@/assests/MSP Steel.png";
import canonLogo from "@/assests/Canon.png";

import { withShareTags } from "@/lib/share-metadata";
// Brand fonts for this page: Montserrat for headings, Poppins for body text.
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

const PAGE_PATH ="/enterprise/elearning-content-development";
const PAGE_URL = `${COMPANY.url}${PAGE_PATH}`;
const TITLE = "Custom E-Learning Development Services | Ivy Pro School";
const DESCRIPTION =
  "Transform workforce learning with Ivy's customized e-learning services, expert-led videos, 3D animation, interactive SCORM content and digital learning solutions.";

export const metadata: Metadata = withShareTags({
  title: TITLE,
  description: "Custom e-learning development services from Ivy: expert-led videos, 3D animation, interactive SCORM content and digital learning for your workforce.",
  keywords: [
    "corporate e-learning content development services",
    "custom e-learning development India",
    "SCORM content development",
    "industrial safety training videos",
    "corporate training video production",
    "3D training videos",
    "LMS content development",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
});

// Client logos the brief approves for this page. LEL and Crescent are added when their logo files arrive.
const clientLogos: { src: StaticImageData; name: string }[] = [
  { src: itcLogo, name: "ITC" },
  { src: tescoLogo, name: "Tesco" },
  { src: tataSteelLogo, name: "Tata Steel" },
  { src: mspSteelLogo, name: "MSP" },
  { src: canonLogo, name: "Canon" },
];

const challenges = [
  "High dependency on repetitive classroom training.",
  "Inconsistent learning across plants, branches and business units.",
  "Complex technical manuals, policies and SOPs.",
  "Limited visibility into learning progress and effectiveness.",
  "Lengthy employee onboarding and low engagement with static content.",
];

const pillars = [
  ["Create", "Develop customized, engaging and business-relevant digital learning content across multiple formats."],
  ["Deliver", "Make learning accessible through scalable digital learning platforms and structured learning journeys."],
  ["Manage", "Monitor participation, assessments, progress and effectiveness to support continuous workforce development."],
] as const;

const framework = [
  ["Discover & Diagnose", "Understand business objectives, workforce profiles, competency requirements and learning needs."],
  ["Design & Structure", "Define learning objectives, instructional strategies, curriculum and assessments."],
  ["Develop & Create", "Transform knowledge into expert-led videos, animations, 3D explainers and interactive modules."],
  ["Digitize & Integrate", "Package content into appropriate digital formats and compatible learning platforms."],
  ["Deliver & Deploy", "Enable structured, accessible learning across functions and locations."],
  ["Manage & Monitor", "Track participation, completion, assessments and progress."],
  ["Measure & Optimize", "Evaluate effectiveness, gather feedback and improve interventions."],
] as const;

const portfolio = [
  {
    id: "expert-led",
    title: "Expert-led real footage videos",
    text: "Bring real subject matter expertise to your workforce through instructional videos and demonstrations.",
    idealFor: "Technical training, equipment operation, leadership and product training.",
  },
  {
    id: "3d-character",
    title: "Immersive 3D character-based learning",
    text: "Transform workplace scenarios into engaging stories through 3D characters and digital environments.",
    idealFor: "Onboarding, behavioral training, customer service and operational learning.",
  },
  {
    id: "animated-safety",
    title: "Animated learning & safety videos",
    text: "Simplify complex processes and critical safety instructions through visual storytelling and animation.",
    idealFor: "Safety, compliance, SOPs, policies and awareness.",
  },
  {
    id: "ai-3d-explainer",
    title: "AI-assisted 3D explainer videos",
    text: "Combine generative AI, 3D visualization and instructional storytelling to explain complex concepts.",
    idealFor: "Engineering, equipment mechanisms and product demonstrations.",
  },
  {
    id: "scorm",
    title: "Interactive SCORM-compliant packages",
    text: "Go beyond passive video consumption with structured courses, knowledge checks and assessments.",
    idealFor: "Compliance, onboarding and competency development.",
  },
  {
    id: "prepai",
    title: "Digital learning delivery with PrepAI",
    text: "Explore technology-enabled delivery, assessment and management aligned with workforce development needs.",
    idealFor: "Structured learning and assessments.",
  },
];

const applications = [
  ["Manufacturing and operations", "Machine operations, production, quality and operational excellence."],
  ["Safety and compliance", "EHS awareness, statutory compliance and risk prevention."],
  ["Technical and process training", "Maintenance, engineering fundamentals and SOPs."],
  ["Employee onboarding", "Induction, culture, policies and role-based orientation."],
  ["Leadership and behavioral development", "Managerial effectiveness, communication and collaboration."],
  ["Sales and customer service", "Product knowledge and customer interactions."],
  ["Digital skills and assessments", "Technology adoption, data analytics and competency validation."],
] as const;

const industries = [
  "Manufacturing & engineering",
  "FMCG & consumer products",
  "Retail & distribution",
  "Corporate & professional services",
  "Logistics & supply chain",
];

const outcomes = [
  "Faster workforce readiness",
  "Consistent knowledge transfer",
  "Reduced repetitive training dependency",
  "Improved engagement",
  "Institutional knowledge preservation",
  "Better learning visibility",
  "Scalable delivery",
  "Business-aligned capability development",
];

const whyIvy = [
  "End-to-end learning expertise and business-aligned instructional design.",
  "Multi-format content development and industry-relevant learning solutions.",
  "AI-enabled innovation and technology-enabled delivery.",
  "Customized enterprise solutions and human-led quality assurance.",
];

const engagementSteps = [
  "Discovery consultation",
  "Learning solution design",
  "Agreed pilot or prototype",
  "Content development",
  "Deployment and learning management",
];

const faqs = [
  ["What is customized e-learning content development?", "Digital learning designed around an organization's business objectives, workforce, policies and capability requirements."],
  ["Can you convert our existing training materials?", "Yes. Presentations, manuals, SOPs, policies, videos and SME knowledge can be used as development inputs."],
  ["What formats do you develop?", "Expert-led footage, 3D characters, animated videos, AI-assisted explainers and interactive SCORM modules."],
  ["Can you develop technical and safety training?", "Yes, subject to appropriate subject matter validation."],
  ["Can content integrate with our LMS?", "SCORM packages can be developed for supported LMS environments; compatibility is assessed during scoping."],
  ["Can you develop multilingual content?", "Multilingual options can be explored based on scope and quality requirements."],
  ["Do you use AI?", "AI-assisted scripting, visualization and development can be combined with human oversight."],
  ["How much does development cost?", "Pricing depends on duration, format, complexity, language, interactivity and scope."],
  ["How long does development take?", "Timelines depend on complexity, source content and approval cycles."],
  ["Can we start with a pilot?", "An agreed pilot can validate the learning format and quality before scaling."],
  ["How do you ensure quality?", "Instructional design reviews, SME validation, quality checks and client approval."],
  ["Do you provide end-to-end solutions?", "Learning needs analysis, content, delivery and management can be scoped as an integrated solution."],
] as const;

const GURUKUL_CASE_STUDY =
  "/casestudies/establishing-gurukul-a-centralized-learning-and-development-department-for-workforce-transformation";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Enterprise E-Learning Solutions",
      serviceType: "Corporate e-learning content development",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${COMPANY.url}/#organization` },
      areaServed: "IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: COMPANY.url },
        { "@type": "ListItem", position: 2, name: "Enterprise", item: `${COMPANY.url}/enterprise` },
        { "@type": "ListItem", position: 3, name: "Enterprise E-Learning Solutions", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

// Plays the video when a link is set in media.ts, otherwise shows a placeholder of the same size.
function VideoFrame({ video, large = false }: { video: VideoSlot; large?: boolean }) {
  const embed = toEmbedUrl(video.url);
  return (
    <div className={`${styles.video} ${large ? styles.videoLarge : ""}`}>
      {embed ? (
        <iframe
          src={embed}
          title={video.title}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <div className={styles.videoPlaceholder} role="img" aria-label={`${video.title}: coming soon`}>
          <PlayCircle size={large ? 64 : 44} strokeWidth={1.4} />
          <span>Demo video coming soon</span>
        </div>
      )}
    </div>
  );
}

export default function ElearningLandingPage() {
  return (
    <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`}>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

        {/* Hero and showreel */}
        <section className={styles.hero} id="top">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link> <span>/</span> <Link href="/enterprise">Enterprise</Link> <span>/</span>{" "}
                <span aria-current="page">E-Learning Solutions</span>
              </nav>
              <p className={styles.eyebrow}>ENTERPRISE E-LEARNING SOLUTIONS</p>
              <h1>
                Transform the Way Your <span>Organization Learns</span>
              </h1>
              <p className={styles.tagline}>Create. Deliver. Manage. Transform.</p>
              <p className={styles.heroLead}>
                Custom e-learning content, immersive 3D experiences, expert-led videos, interactive SCORM packages and
                intelligent learning platforms, designed to build a future-ready workforce.
              </p>
              <ul className={styles.heroPoints}>
                {["Build workforce capability", "Standardize knowledge", "Simplify complex learning", "Support measurable business performance"].map((point) => (
                  <li key={point}>
                    <Check size={15} /> {point}
                  </li>
                ))}
              </ul>
              <div className={styles.actions}>
                <a className={styles.button} href="#consultation">
                  Book a Free Consultation <ArrowRight size={17} />
                </a>
                <a className={styles.ghostButton} href="#portfolio">
                  Explore Our Portfolio
                </a>
              </div>
            </div>
            <VideoFrame video={showreel} large />
          </div>
        </section>

        {/* Client logos */}
        <section className={styles.logoSection} aria-labelledby="clients-heading">
          <div className={styles.shell}>
            <div className={styles.logoHead}>
              <div>
                <p className={styles.eyebrow}>TRUSTED BY LEADING ORGANIZATIONS</p>
                <h2 id="clients-heading">Partnering with enterprises across industries</h2>
              </div>
              <p>
                Every organization has a unique learning ecosystem, workforce profile and business challenge. We bring together
                instructional design, domain expertise, digital content development and learning technology to create
                solutions aligned with organizational priorities.
              </p>
            </div>
          </div>
          <div className={styles.logoCarousel}>
            <div className={styles.logoTrack}>
              {[...clientLogos, ...clientLogos].map((client, i) => (
                <div className={styles.logoItem} key={`${client.name}-${i}`} aria-hidden={i >= clientLogos.length}>
                  <Image src={client.src} alt={i < clientLogos.length ? `${client.name} logo` : ""} sizes="180px" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Business challenges */}
        <section className={styles.section}>
          <div className={`${styles.shell} ${styles.twoCol}`}>
            <div>
              <p className={styles.eyebrow}>THE CHALLENGE</p>
              <h2>Is your organization&apos;s learning ecosystem keeping pace with your business?</h2>
              <p className={styles.leadCopy}>
                Organizations need learning solutions that are accessible, engaging, consistent, scalable and aligned with
                business outcomes. Traditional training approaches alone may not address the requirements of a diverse and
                distributed workforce.
              </p>
            </div>
            <div>
              <ul className={styles.challengeList}>
                {challenges.map((challenge, i) => (
                  <li key={challenge}>
                    <b>0{i + 1}</b>
                    {challenge}
                  </li>
                ))}
              </ul>
              <p className={styles.challengeAnswer}>
                Ivy helps transform traditional training material, institutional knowledge and business processes into
                engaging digital learning experiences that can be delivered and managed at scale.
              </p>
            </div>
          </div>
        </section>

        {/* Create / Deliver / Manage */}
        <section className={styles.dark}>
          <div className={`${styles.shell} ${styles.section}`}>
            <div className={styles.heading}>
              <div>
                <p className={styles.eyebrow}>MORE THAN E-LEARNING CONTENT</p>
                <h2>A complete learning transformation ecosystem.</h2>
              </div>
              <p>
                Effective enterprise learning goes beyond creating videos or digitizing training presentations. It connects
                business objectives, workforce capability, instructional design, content development, technology-enabled
                delivery and continuous improvement.
              </p>
            </div>
            <div className={styles.pillars}>
              {pillars.map(([name, text], i) => (
                <article key={name}>
                  <span>0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <p className={styles.pillarNote}>One partner. Multiple learning capabilities. An integrated approach.</p>
          </div>
        </section>

        {/* Portfolio */}
        <section className={styles.section} id="portfolio">
          <div className={styles.shell}>
            <div className={styles.heading}>
              <div>
                <p className={styles.eyebrow}>PORTFOLIO SHOWCASE</p>
                <h2>Learning content for every workforce and every business challenge.</h2>
              </div>
              <p>
                Different learning objectives require different formats. Our multimedia approach combines instructional
                design, creativity, technology and subject matter expertise.
              </p>
            </div>
            <div className={styles.portfolioGrid}>
              {portfolio.map((item) => (
                <article key={item.id} className={styles.portfolioCard}>
                  <VideoFrame video={capabilityVideos[item.id]} />
                  <div className={styles.portfolioBody}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <p className={styles.idealFor}>
                      <b>Ideal for:</b> {item.idealFor}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.inlineCta}>
              <a className={styles.button} href="#consultation">
                Request a Personalized E-Learning Portfolio Demonstration <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* Learning development framework */}
        <section className={styles.paper}>
          <div className={`${styles.shell} ${styles.section}`}>
            <div className={styles.heading}>
              <div>
                <p className={styles.eyebrow}>OUR APPROACH</p>
                <h2>From business requirements to workforce transformation</h2>
              </div>
              <p>
                Our structured learning development approach connects organizational requirements with meaningful learning
                experiences, ensuring every intervention serves a defined business purpose.
              </p>
            </div>
            <ol className={styles.framework}>
              {framework.map(([name, text], i) => (
                <li key={name}>
                  <b>0{i + 1}</b>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Applications and industries */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <div className={styles.heading}>
              <div>
                <p className={styles.eyebrow}>APPLICATIONS</p>
                <h2>Your organization already has the knowledge. We transform it into learning experiences.</h2>
              </div>
              <p>
                Your presentations, training manuals, policies, SOPs and institutional knowledge contain valuable information.
                We help convert these resources into structured, accessible digital learning content designed around your
                workforce.
              </p>
            </div>
            <div className={styles.transform}>
              <article>
                <span>EXISTING RESOURCES</span>
                <p>Presentations, manuals, SOPs, policies, recordings, subject matter expertise and operational knowledge.</p>
              </article>
              <ArrowRight className={styles.transformArrow} size={28} aria-hidden="true" />
              <article>
                <span>DIGITAL LEARNING ASSETS</span>
                <p>Expert-led videos, 3D experiences, animated explainers, interactive SCORM courses, assessments and structured learning journeys.</p>
              </article>
            </div>
            <h3 className={styles.subHeading}>Designed around real business and workforce requirements</h3>
            <div className={styles.applicationGrid}>
              {applications.map(([name, text]) => (
                <article key={name}>
                  <h4>{name}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <h3 className={styles.subHeading}>Customized solutions across industries</h3>
            <ul className={styles.industryChips}>
              {industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
            <div className={styles.inlineCta}>
              <a className={styles.button} href="#consultation">
                Discuss Your Organization&apos;s Learning Requirements <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* AI innovation and delivery */}
        <section className={styles.economics}>
          <div className={`${styles.shell} ${styles.twoColWide}`}>
            <div>
              <p className={styles.eyebrow}>HUMAN EXPERTISE. AI-POWERED INNOVATION.</p>
              <h2>AI is an enabler, not a replacement for learning expertise.</h2>
              <p className={styles.leadCopy}>
                At Ivy Professional School, we combine human instructional design expertise, subject matter knowledge and
                emerging AI technologies to reimagine how learning content can be created.
              </p>
              <ul className={styles.darkList}>
                <li>Accelerated development opportunities and advanced visual experiences.</li>
                <li>Multilingual learning possibilities and easier content updates.</li>
                <li>Multiple formats supported by human-led quality validation.</li>
              </ul>
            </div>
            <div>
              <h3 className={styles.darkHeading}>From content creation to learning delivery and management</h3>
              <p className={styles.leadCopy}>
                Developing high-quality content is only one part of enterprise learning. Organizations also need structured
                learning journeys, accessible delivery, progress monitoring and assessments. Through SCORM packages and PrepAI
                capabilities, we help explore integrated delivery and management solutions.
              </p>
              <div className={styles.lmsGrid}>
                <article>
                  <strong>Already have an LMS?</strong>
                  <span>We can discuss packaging and compatibility with your existing environment.</span>
                </article>
                <article>
                  <strong>Looking to establish a digital learning ecosystem?</strong>
                  <span>We can explore solutions aligned with your requirements.</span>
                </article>
              </div>
              <a className={styles.button} href="#consultation">
                Request a Learning Platform Demonstration <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <div className={styles.heading}>
              <div>
                <p className={styles.eyebrow}>BUSINESS OUTCOMES</p>
                <h2>Learning that goes beyond completion rates</h2>
              </div>
              <p>
                Our focus is not simply on creating learning content. It is on creating learning experiences that serve a
                business purpose.
              </p>
            </div>
            <ul className={styles.outcomeGrid}>
              {outcomes.map((outcome) => (
                <li key={outcome}>
                  <Check size={16} /> {outcome}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Gurukul case study */}
        <section className={styles.caseStudy}>
          <div className={`${styles.shell} ${styles.twoCol}`}>
            <div>
              <p className={styles.eyebrow}>CASE STUDY</p>
              <h2>Gurukul: building an integrated learning ecosystem for workforce transformation</h2>
            </div>
            <div>
              <p className={styles.leadCopy}>
                Building a future-ready workforce requires more than individual training interventions. The Gurukul
                initiative illustrates an integrated approach to establishing learning and development capabilities aligned
                with business requirements.
              </p>
              <ul className={styles.checkList}>
                <li>
                  <Check size={16} /> Centralized learning and development and structured workforce capability development.
                </li>
                <li>
                  <Check size={16} /> Business-aligned technical, functional and behavioral learning interventions.
                </li>
                <li>
                  <Check size={16} /> Digital content creation, delivery, governance and continuous improvement.
                </li>
              </ul>
              <Link className={styles.button} href={GURUKUL_CASE_STUDY}>
                Explore the Gurukul Case Study <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Ivy and engagement steps */}
        <section className={styles.roadmap}>
          <div className={styles.shell}>
            <div className={styles.twoCol}>
              <div>
                <p className={styles.eyebrow}>WHY IVY PROFESSIONAL SCHOOL?</p>
                <h2>One partner from content to capability.</h2>
              </div>
              <ul className={styles.darkList}>
                {whyIvy.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <h3 className={styles.stepsHeading}>Your enterprise learning transformation starts with a conversation</h3>
            <ol className={styles.steps}>
              {engagementSteps.map((step, i) => (
                <li key={step}>
                  <span>0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className={styles.stepsNote}>
              Whether you are exploring your first digital learning initiative or transforming an existing ecosystem, we can
              help identify an appropriate approach.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className={styles.faqSection} aria-labelledby="faq-heading">
          <div className={styles.shell}>
            <div className={styles.faqHead}>
              <p className={styles.eyebrow}>FREQUENTLY ASKED QUESTIONS</p>
              <h2 id="faq-heading">Enterprise e-learning, answered.</h2>
            </div>
            <div className={styles.faqList}>
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation form */}
        <section className={styles.section} id="consultation">
          <div className={`${styles.shell} ${styles.formLayout}`}>
            <div>
              <p className={styles.eyebrow}>REQUEST A FREE CONSULTATION</p>
              <h2>Let&apos;s build the future of learning for your organization.</h2>
              <p className={styles.leadCopy}>
                Tell us about your workforce learning requirements. Our enterprise learning team will connect with you to
                explore how customized digital learning solutions can support your organizational priorities.
              </p>
              <div className={styles.expect}>
                <h3>What can you expect?</h3>
                <p>
                  A discussion with our enterprise learning team to understand your organizational challenges, explore suitable
                  content formats, assess technology requirements and identify potential learning solutions.
                </p>
                <p>
                  <b>No obligation.</b> Just a meaningful conversation about your organization&apos;s learning priorities.
                </p>
              </div>
            </div>
            <ConsultationForm />
          </div>
        </section>

        {/* Final banner */}
        <section className={styles.cta}>
          <div className={styles.shell}>
            <p className={styles.eyebrow}>IVY PROFESSIONAL SCHOOL | CREATE. DELIVER. MANAGE. TRANSFORM.</p>
            <h2>
              Your Knowledge. Our Expertise.
              <br />
              Your Workforce&apos;s Future.
            </h2>
            <p>
              Transform your organization&apos;s knowledge into engaging learning experiences. Build capability at scale. Create
              a future-ready workforce.
            </p>
            <a className={styles.button} href="#consultation">
              Schedule a Free Consultation <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
