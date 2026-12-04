import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY } from "@/lib/company-facts";
import { ArrowRight, Camera, Check, Clapperboard, Cpu, PlayCircle, Sparkles, Video } from "lucide-react";
import styles from "./elearning.module.css";
import ConsultationForm from "./ConsultationForm";
import SampleVideo from "./SampleVideo";
import {
  behindTheScenesPhotos,
  behindTheScenesVideos,
  behindTheScenesWide,
  capabilityVideos,
  heroBackground,
  isSelfHosted,
  processClips,
  processClipSrc,
  showreel,
  toEmbedUrl,
  type PhotoSlot,
  type VideoSlot,
} from "./media";
import itcLogo from "@/assests/ITC.webp";
import tescoLogo from "@/assests/Tesco-logo-trimmed.webp";
import tataSteelLogo from "@/assests/Tata Steel.webp";
import mspSteelLogo from "@/assests/MSP Steel.webp";
import canonLogo from "@/assests/Canon.webp";

import { withShareTags } from "@/lib/share-metadata";
// Brand fonts for this page: Montserrat for headings, Poppins for body text.
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

const PAGE_PATH = "/enterprise/elearning-content-development";
const PAGE_URL = `${COMPANY.url}${PAGE_PATH}`;
const TITLE = "Custom E-Learning Development Services | Ivy Pro School";
const DESCRIPTION =
  "Custom e-learning development services from Ivy: expert-led videos, 3D animation, interactive SCORM content and digital learning for your workforce.";

export const metadata: Metadata = withShareTags({
  title: TITLE,
  description: DESCRIPTION,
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

// Empty media slots show as labelled placeholders only in `npm run dev`; the live site hides them.
const SHOW_EMPTY_SLOTS = process.env.NODE_ENV !== "production";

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

// `short` is the hero point that links down to this sample (#sample-<id>).
const portfolio = [
  {
    id: "expert-led",
    short: "Expert-led real footage",
    title: "Expert-led real footage videos",
    text: "Bring real subject matter expertise to your workforce through instructional videos and demonstrations.",
    idealFor: "Technical training, equipment operation, leadership and product training.",
  },
  {
    id: "animated-safety",
    short: "Animated safety videos",
    title: "Animated learning & safety videos",
    text: "Simplify complex processes and critical safety instructions through visual storytelling and animation.",
    idealFor: "Safety, compliance, SOPs, policies and awareness.",
  },
  {
    id: "ai-3d-explainer",
    short: "AI-assisted 3D explainers",
    title: "AI-assisted 3D explainer videos",
    text: "Combine generative AI, 3D visualization and instructional storytelling to explain complex concepts.",
    idealFor: "Engineering, equipment mechanisms and product demonstrations.",
  },
  {
    id: "scorm",
    short: "Interactive SCORM packages",
    title: "Interactive SCORM-compliant packages",
    text: "Go beyond passive video consumption with structured courses, knowledge checks and assessments.",
    idealFor: "Compliance, onboarding and competency development.",
  },
  {
    id: "3d-character",
    short: "3D character-based learning",
    title: "Immersive 3D character-based learning",
    text: "Transform workplace scenarios into engaging stories through 3D characters and digital environments.",
    idealFor: "Onboarding, behavioral training, customer service and operational learning.",
  },
  {
    id: "prepai",
    short: "Delivery and assessment on PrepAI",
    title: "Digital learning delivery with PrepAI",
    text: "Explore technology-enabled delivery, assessment and management aligned with workforce development needs.",
    idealFor: "Structured learning and assessments.",
  },
];

// The engagement steps, each explained with the matching stage of our development framework.
const processSteps = [
  ["Discovery consultation", "We understand your business objectives, workforce profiles, competency requirements and learning needs."],
  ["Learning solution design", "We define learning objectives, instructional strategy, curriculum, formats and assessments."],
  ["Agreed pilot or prototype", "An agreed pilot validates the learning format and quality before the full programme is built."],
  ["Content development", "We turn your knowledge into expert-led videos, animations, 3D explainers and interactive modules, with SME validation and client approval."],
  ["Deployment and learning management", "Content is packaged for your LMS or delivered through PrepAI, with participation, completion and assessments tracked."],
] as const;

// What lets us produce faster. Plain description only: no tool brand names and no speed figures.
const productionStack = [
  {
    icon: Sparkles,
    title: "Paid professional AI tools",
    text: "Licensed AI tools for scripting, visualization and 3D work, with every output reviewed by our team.",
  },
  {
    icon: Cpu,
    title: "Our own AI platforms",
    text: "Proprietary platforms, including PrepAI for delivery, assessments and progress tracking.",
  },
  {
    icon: Clapperboard,
    title: "In-house studio",
    text: "Recording and editing in our own studio, so production does not wait on outside vendors.",
  },
  {
    icon: Video,
    title: "Our own filming equipment",
    text: "Our crew brings its own camera equipment to your plant or office for on-site shoots.",
  },
];

// Production figures (hours of video, topics, industries). Kept empty until marketing approves the
// numbers; the block stays hidden while this list is empty. Never type an unapproved figure here.
const productionMetrics: { value: string; label: string }[] = [];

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
  "AI-assisted scripting and visualization, with human-led quality validation.",
  "SCORM packaging for your LMS, or delivery and assessment through PrepAI.",
];

const faqs = [
  ["What is customized e-learning content development?", "Digital learning designed around an organization's business objectives, workforce, policies and capability requirements. Ivy turns your training material and expert knowledge into videos, animations, 3D explainers and interactive SCORM modules."],
  ["Can you convert our existing training materials?", "Yes. Presentations, manuals, SOPs, policies, videos and SME knowledge can be used as development inputs."],
  ["What formats do you develop?", "Expert-led footage, 3D characters, animated videos, AI-assisted explainers and interactive SCORM modules."],
  ["Which industries do you develop content for?", "Manufacturing and engineering, FMCG and consumer products, retail and distribution, corporate and professional services, and logistics and supply chain."],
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

// Enterprise case studies, linked in the body copy (internal linking).
const GURUKUL_CASE_STUDY =
  "/casestudies/establishing-gurukul-a-centralized-learning-and-development-department-for-workforce-transformation";
const ENTERPRISE_TRAINING_CASE_STUDY = "/casestudies/enterprise-wide-training-in-data-analytics-data-science-and-ai";
const AI_LEADERS_CASE_STUDY =
  "/casestudies/ai-for-leaders-enabling-cxos-and-senior-executives-to-drive-enterprise-transformation";

// Other enterprise pages, linked from the bottom of this page (internal linking).
const relatedLinks = [
  { href: "/enterprise", title: "Enterprise training and upskilling", text: "AI, GenAI, data and leadership programmes for teams." },
  { href: "/enterprise/ai-for-leaders-and-cxos", title: "AI for leaders and CXOs", text: "Turn AI awareness into responsible, measurable action." },
  { href: "/enterprise/ai-for-hr-team", title: "AI for HR teams", text: "People-first HR workflows with AI." },
  { href: "/enterprise/ai-for-finance-team", title: "AI for finance teams", text: "AI for analysis, reporting, controls and finance workflows." },
  { href: "/enterprise/ai-for-sales", title: "AI for sales teams", text: "AI across prospecting, account planning and sales execution." },
  { href: "/casestudies", title: "Enterprise case studies", text: "How organizations built capability with Ivy." },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Custom e-learning content development",
      serviceType: "Corporate e-learning content development",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${COMPANY.url}/#organization` },
      areaServed: "IN",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "E-learning content formats",
        itemListElement: portfolio.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item.title, description: item.text },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: COMPANY.url },
        { "@type": "ListItem", position: 2, name: "Enterprise", item: `${COMPANY.url}/enterprise` },
        { "@type": "ListItem", position: 3, name: "E-Learning Content Development", item: PAGE_URL },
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

// Shows the video when a link is set in media.ts. Nothing autoplays or preloads: self-hosted files
// are click-to-play, and Drive/YouTube players load only after a click. Empty slots render nothing on the live site.
function VideoFrame({ video, large = false }: { video: VideoSlot; large?: boolean }) {
  const selfHosted = isSelfHosted(video.url);
  const embed = selfHosted ? null : toEmbedUrl(video.url);
  if (!embed && !selfHosted && !SHOW_EMPTY_SLOTS) return null;
  return (
    <div className={`${styles.video} ${large ? styles.videoLarge : ""}`}>
      {selfHosted ? (
        // Click to play: no autoplay, and preload="none" so no video data loads until the visitor presses play.
        <video
          src={video.url!}
          poster={video.poster}
          title={video.title}
          aria-label={video.title}
          playsInline
          controls
          preload="none"
        />
      ) : embed ? (
        <SampleVideo title={video.title} embedUrl={embed} poster={video.poster} />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={`${video.title}: video slot`}>
          <PlayCircle size={40} strokeWidth={1.4} />
          <span>Video slot: {video.title}</span>
        </div>
      )}
    </div>
  );
}

function Photo({ photo, featured = false }: { photo: PhotoSlot; featured?: boolean }) {
  return (
    <figure className={`${styles.photo} ${featured ? styles.photoFeatured : ""}`}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt ?? photo.label}
          fill
          sizes={featured ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={`${photo.label}: photo slot`}>
          <Camera size={30} strokeWidth={1.4} />
          <span>Photo slot: {photo.label}</span>
        </div>
      )}
    </figure>
  );
}

export default function ElearningLandingPage() {
  const heroVideo: VideoSlot = showreel.url
    ? showreel
    : Object.values(capabilityVideos).find((v) => v.url) ?? showreel;
  const photos = behindTheScenesPhotos.filter((p) => p.src || SHOW_EMPTY_SLOTS);
  const makingOf = behindTheScenesVideos.filter((v) => v.url || SHOW_EMPTY_SLOTS);
  const widePhotos = behindTheScenesWide.filter((p) => p.src);
  const showBehindTheScenes = photos.length > 0 || widePhotos.length > 0 || makingOf.length > 0;

  return (
    <div className={`${styles.page} ${montserrat.variable} ${poppins.variable}`}>
      <Navbar />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />

        {/* 1. Hero: what we do, for whom, one action */}
        <section className={styles.hero} id="top">
          <Image
            className={styles.heroBg}
            src={heroBackground.src}
            alt={heroBackground.alt}
            fill
            priority
            sizes="100vw"
          />
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link> <span>/</span> <Link href="/enterprise">Enterprise</Link> <span>/</span>{" "}
                <span aria-current="page">E-Learning Content Development</span>
              </nav>
              <p className={styles.eyebrow}>For L&amp;D, HR and plant training teams</p>
              <h1>Custom e-learning content development for enterprise training</h1>
              <p className={styles.heroLead}>
                We turn your SOPs, manuals, presentations and expert knowledge into expert-led videos, animated safety
                videos, 3D explainers and interactive SCORM packages, built for your workforce and your LMS. It is part of
                our{" "}
                <Link className={styles.textLink} href="/enterprise">
                  enterprise training and upskilling services
                </Link>
                .
              </p>
              {/* Each point jumps to its sample in the portfolio section below. */}
              <ul className={styles.heroPoints}>
                {portfolio.map((item) => (
                  <li key={item.id}>
                    <Check size={16} aria-hidden="true" />
                    <a href={`#sample-${item.id}`}>{item.short}</a>
                  </li>
                ))}
              </ul>
              <p className={styles.heroNote}>Every project starts with an agreed pilot, with SME validation and your approval.</p>
              <div className={styles.actions}>
                <a className={styles.buttonLight} href="#consultation">
                  Book a free consultation <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a className={styles.textButton} href="#portfolio">
                  Watch sample videos
                </a>
              </div>
              <p className={styles.trustLine}>
                Ivy Professional School: training enterprises since {COMPANY.foundingYear} · {COMPANY.trainersLabel} trainers ·{" "}
                {COMPANY.recognition}
              </p>
            </div>
            <div>
              <VideoFrame video={heroVideo} large />
              <p className={styles.heroCaption}>
                Sample: an expert-led plant training video from the{" "}
                <Link className={styles.textLink} href={GURUKUL_CASE_STUDY}>
                  Gurukul learning and development programme
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Proof: client logos */}
        <section className={styles.logoSection} aria-labelledby="clients-heading">
          <div className={styles.shell}>
            <h2 id="clients-heading" className={styles.logoHeading}>
              Enterprise teams we have worked with
            </h2>
            <ul className={styles.logoGrid}>
              {clientLogos.map((client) => (
                <li key={client.name}>
                  <Image src={client.src} alt={`${client.name} logo`} sizes="140px" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Problem and short answer (also the summary AI answer engines quote) */}
        <section className={styles.section} aria-labelledby="what-heading">
          <div className={`${styles.shell} ${styles.twoCol}`}>
            <div>
              <h2 id="what-heading">What is custom e-learning content development?</h2>
              <p className={styles.answer}>
                Custom e-learning content development is digital learning built around your organization&apos;s business
                objectives, workforce, policies and processes. Ivy turns your existing training material and in-house
                expertise into videos, animations, 3D explainers and interactive SCORM modules that can be delivered and
                tracked at scale.
              </p>
              <p className={styles.leadCopy}>
                Your presentations, training manuals, policies, SOPs and institutional knowledge already hold what your
                people need to learn. We convert them into structured, accessible digital learning designed around your
                workforce.
              </p>
              <p className={styles.leadCopy}>
                E-learning often sits alongside live training. Read how we ran{" "}
                <Link className={styles.textLink} href={ENTERPRISE_TRAINING_CASE_STUDY}>
                  enterprise-wide training in data analytics, data science and AI
                </Link>{" "}
                and how we helped{" "}
                <Link className={styles.textLink} href={AI_LEADERS_CASE_STUDY}>
                  CXOs and senior executives drive AI transformation
                </Link>
                .
              </p>
            </div>
            <div className={styles.problemCard}>
              <h3>Sound familiar?</h3>
              <ul className={styles.challengeList}>
                {challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
              <a className={styles.inlineLink} href="#consultation">
                Talk to us about your training challenge <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 4. Portfolio: real work first */}
        <section className={`${styles.section} ${styles.paper}`} id="portfolio" aria-labelledby="portfolio-heading">
          <div className={`${styles.shell} ${styles.shellWide}`}>
            <div className={styles.heading}>
              <h2 id="portfolio-heading">Sample work: e-learning formats we develop</h2>
              <p>
                Different learning objectives need different formats. Watch a sample of each, then tell us what your teams
                need to learn. To see these formats working together in one programme, read the{" "}
                <Link className={styles.textLink} href={GURUKUL_CASE_STUDY}>
                  Gurukul case study
                </Link>
                .
              </p>
            </div>
            <div className={styles.portfolioGrid}>
              {portfolio.map((item) => (
                <article key={item.id} id={`sample-${item.id}`} className={styles.portfolioCard}>
                  <VideoFrame video={capabilityVideos[item.id]} />
                  <div className={styles.portfolioBody}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <p className={styles.idealFor}>
                      <b>Ideal for:</b> {item.idealFor}
                    </p>
                    {item.id === "prepai" && (
                      <a className={styles.inlineLink} href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">
                        About PrepAI <ArrowRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.inlineCta}>
              <a className={styles.button} href="#consultation">
                Request a portfolio walkthrough for your use case <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Behind the scenes: photos and making-of videos from media.ts */}
        {showBehindTheScenes && (
          <section className={styles.section} id="behind-the-scenes" aria-labelledby="bts-heading">
            <div className={styles.shell}>
              <div className={styles.heading}>
                <h2 id="bts-heading">Behind the scenes: how we make your training content</h2>
                <p>
                  From filming with subject matter experts to scripts, storyboards, 3D work and quality review. Every module
                  is validated by your subject matter experts and approved by your team. Browse our{" "}
                  <Link className={styles.textLink} href="/casestudies">
                    enterprise case studies
                  </Link>{" "}
                  to see the results.
                </p>
              </div>
              {photos.length > 0 && (
                <div className={styles.photoGrid}>
                  {photos.map((photo, i) => (
                    <Photo key={photo.label} photo={photo} featured={i === 0} />
                  ))}
                </div>
              )}
              {widePhotos.length > 0 && (
                <div className={styles.makingOfGrid}>
                  {widePhotos.map((photo) => (
                    <figure key={photo.label} className={styles.widePhoto}>
                      <div className={styles.widePhotoFrame}>
                        <Image src={photo.src!} alt={photo.alt ?? photo.label} fill sizes="(max-width: 600px) 100vw, 50vw" />
                      </div>
                      <figcaption className={styles.caption}>{photo.label}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {makingOf.length > 0 && (
                <div className={styles.makingOfGrid}>
                  {makingOf.map((video) => (
                    <div key={video.title}>
                      <VideoFrame video={video} />
                      <p className={styles.caption}>{video.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 5b. During the shoot: short click-to-play clips from client sites */}
        {processClips.length > 0 && (
          <section className={`${styles.section} ${styles.paper}`} id="during-the-shoot" aria-labelledby="shoot-heading">
            <div className={`${styles.shell} ${styles.shellWide}`}>
              <div className={styles.heading}>
                <h2 id="shoot-heading">During the shoot: footage from the plant floor</h2>
                <p>
                  Short clips our crew filmed on client sites: melt shops, rolling mills, casting, inspection and finishing
                  lines. This is the raw footage that becomes an expert-led training video, like the ones we produced for
                  the{" "}
                  <Link className={styles.textLink} href={GURUKUL_CASE_STUDY}>
                    Gurukul plant training programme
                  </Link>
                  .
                </p>
              </div>
              <div className={styles.clipGrid}>
                {processClips.map((clip) => {
                  const { src, poster } = processClipSrc(clip.name);
                  return (
                    <figure key={clip.name} className={styles.clip}>
                      <div className={styles.clipFrame}>
                        {/* Click to play: preload="none" so no video data loads until the visitor presses play. */}
                        <video src={src} poster={poster} aria-label={clip.caption} controls playsInline preload="none" />
                      </div>
                      <figcaption>{clip.caption}</figcaption>
                    </figure>
                  );
                })}
              </div>
              <div className={styles.inlineCta}>
                <a className={styles.button} href="#consultation">
                  Plan a shoot at your site <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* 6. How it works */}
        <section className={styles.section} aria-labelledby="process-heading">
          <div className={styles.shell}>
            <div className={styles.heading}>
              <h2 id="process-heading">How an e-learning project works with Ivy</h2>
              <p>Five steps from the first conversation to content your teams use. You approve each stage.</p>
            </div>
            <ol className={styles.steps}>
              {processSteps.map(([name, text], i) => (
                <li key={name}>
                  <span className={styles.stepNo}>{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <div className={styles.lmsGrid}>
              <article>
                <h3>Already have an LMS?</h3>
                <p>We package content as SCORM and check compatibility with your existing environment during scoping.</p>
              </article>
              <article>
                <h3>No LMS yet?</h3>
                <p>
                  Delivery, assessments and progress tracking can be set up through{" "}
                  <a href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">
                    PrepAI
                  </a>
                  .
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 6b. Why we can produce faster: our own tools, platforms, studio and equipment */}
        <section className={`${styles.section} ${styles.paper}`} id="production" aria-labelledby="production-heading">
          <div className={styles.shell}>
            <div className={styles.heading}>
              <h2 id="production-heading">Our own tools, platforms and studio</h2>
              <p>
                We produce with paid professional AI tools, our own AI platforms, an in-house studio and our own filming
                equipment. Because these are ours, we can move from script to finished video faster.
              </p>
            </div>
            {productionMetrics.length > 0 && (
              <ul className={styles.metricGrid}>
                {productionMetrics.map((m) => (
                  <li key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.stackGrid}>
              {productionStack.map(({ icon: Icon, title, text }) => (
                <article key={title}>
                  <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Use cases and industries */}
        <section className={styles.section} aria-labelledby="usecases-heading">
          <div className={styles.shell}>
            <div className={styles.heading}>
              <h2 id="usecases-heading">Where companies use our e-learning content</h2>
              <p>Designed around real business and workforce requirements.</p>
            </div>
            <div className={styles.applicationGrid}>
              {applications.map(([name, text]) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <h3 className={styles.subHeading}>Industries we work with</h3>
            <ul className={styles.industryChips}>
              {industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Proof: case study, why Ivy, outcomes */}
        <section className={styles.proof} aria-labelledby="proof-heading">
          <div className={`${styles.shell} ${styles.twoCol}`}>
            <div className={styles.caseCard}>
              <p className={styles.eyebrow}>Case study</p>
              <h2 id="proof-heading">Gurukul: an integrated learning ecosystem for workforce transformation</h2>
              <ul className={styles.checkList}>
                <li>
                  <Check size={16} aria-hidden="true" /> Centralized learning and development and structured workforce capability development.
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Business-aligned technical, functional and behavioral learning interventions.
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Digital content creation, delivery, governance and continuous improvement.
                </li>
              </ul>
              <Link className={styles.button} href={GURUKUL_CASE_STUDY}>
                Read the Gurukul case study <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h2 className={styles.h2Small}>Why teams choose Ivy</h2>
              <ul className={styles.whyList}>
                {whyIvy.map((point) => (
                  <li key={point}>
                    <Check size={16} aria-hidden="true" /> {point}
                  </li>
                ))}
              </ul>
              <h3 className={styles.subHeading}>What your organization gets</h3>
              <ul className={styles.outcomeChips}>
                {outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. Lead form */}
        <section className={`${styles.section} ${styles.formSection}`} id="consultation" aria-labelledby="form-heading">
          <div className={`${styles.shell} ${styles.formLayout}`}>
            <div>
              <p className={styles.eyebrow}>Free consultation</p>
              <h2 id="form-heading">Tell us what your teams need to learn</h2>
              <p className={styles.leadCopy}>
                Share your training requirement. Our enterprise learning team will contact you to schedule a consultation.
              </p>
              <ol className={styles.nextSteps}>
                <li>
                  <b>We call you</b> to understand your workforce, existing material and learning goals.
                </li>
                <li>
                  <b>We suggest formats</b> and show relevant samples from our portfolio.
                </li>
                <li>
                  <b>We propose a pilot</b> so you can judge format and quality before scaling.
                </li>
              </ol>
              <p className={styles.noObligation}>No obligation. Just a conversation about your learning priorities.</p>
            </div>
            <ConsultationForm />
          </div>
        </section>

        {/* 10. FAQ */}
        <section className={`${styles.section} ${styles.paper}`} aria-labelledby="faq-heading">
          <div className={styles.shell}>
            <div className={styles.faqHead}>
              <h2 id="faq-heading">E-learning content development: frequently asked questions</h2>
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

        {/* 11. Internal links to the rest of the enterprise section */}
        <section className={styles.section} aria-labelledby="related-heading">
          <div className={styles.shell}>
            <h2 id="related-heading" className={styles.h2Small}>
              More from Ivy for enterprise teams
            </h2>
            <ul className={styles.relatedGrid}>
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <strong>{link.title}</strong>
                    <span>{link.text}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final call to action */}
        <section className={styles.cta}>
          <div className={styles.shell}>
            <h2>Have training material that should be e-learning?</h2>
            <p>Send us your requirement. We will suggest the right format and a pilot to start with.</p>
            <a className={styles.buttonLight} href="#consultation">
              Book a free consultation <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* Mobile: the main action stays one tap away */}
      <div className={styles.stickyCta}>
        <a className={styles.button} href="#consultation">
          Book a free consultation
        </a>
      </div>
      <Footer />
    </div>
  );
}
