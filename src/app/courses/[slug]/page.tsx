import { notFound } from "next/navigation"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import CourseHero from "@/components/courses/CourseHero"
import CourseOverview from "@/components/courses/CourseOverview"
import DeferredCourseCurriculum from "@/components/courses/DeferredCourseCurriculum"
import CourseProjects from "@/components/courses/CourseProjects"
import DeferredCourseAlumni from "@/components/courses/DeferredCourseAlumni"
import DeferredCourseFAQ from "@/components/courses/DeferredCourseFAQ"
import FaqJsonLd from "@/components/seo/FaqJsonLd"
import { getCoursePageFaqs } from "@/lib/course-faqs"
import { DE_BRAND, deH1, deMetaDescription, isDataEngineeringSlug } from "@/lib/data-engineering-course"
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd"
import CourseJsonLd from "@/components/seo/CourseJsonLd"
import { COURSE_META_DESCRIPTIONS } from "@/lib/course-meta-descriptions"
import { courseDisplayName } from "@/lib/course-facts"
import CourseAccreditation from "@/components/courses/CourseAccreditation"
import CourseAtAGlance from "@/components/courses/CourseAtAGlance"
import CourseEnrollCTA from "@/components/courses/CourseEnrollCTA"
import CourseJobSupport from "@/components/courses/CourseJobSupport"
import type { Metadata } from "next"
import { fetchCourseById, fetchCourses } from "@/lib/api"
// Prefer the alias to avoid fragile relatives
import CourseSubNavigation from "@/components/CourseSubNavigation"
import CourseRelatedLinks from "@/components/courses/CourseRelatedLinks"
import CourseAIAdvisorShell from "@/components/courses/CourseAIAdvisorShell"
import CourseEntrepreneurDetails from "@/components/courses/CourseEntrepreneurDetails"
import CourseEntrepreneurTestimonials from "@/components/courses/CourseEntrepreneurTestimonials"

import { withShareTags } from "@/lib/share-metadata";
// Types that match Next's generated PageProps
type Params = { slug: string }
type AsyncPageProps = { params: Promise<Params> }

// Course data is local and changes only when the application is deployed.
// Pre-render every known course (including city pages) so crawlers always
// receive the complete page in the initial HTML response.
export const dynamic = "force-static"
export const dynamicParams = false

export async function generateStaticParams(): Promise<Params[]> {
  const courses = await fetchCourses()
  return courses.map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  { params }: AsyncPageProps
): Promise<Metadata> {
  try {
    const { slug } = await params
    const course = await fetchCourseById(slug)



    if (!course) return withShareTags({ title: "Course Not Found | Ivy Professional School" })

    // Data Engineering pages: meta description from the change brief (differs from the hero subheadline)
    const metaDescription =
      COURSE_META_DESCRIPTIONS[slug] ?? (isDataEngineeringSlug(slug) ? deMetaDescription(slug) : course.description)

    return withShareTags({
      title: `${course?.metaData?.title ? course?.metaData?.title : `${course.title} | Ivy Professional School`}`,
      description: metaDescription,
      keywords: `${course.title}, ${course.category}, Ivy Professional School, Data Science, AI, Machine Learning, Course, Training`,
      openGraph: {
        title: `${course?.metaData?.title ? course?.metaData?.title : `${course.title} | Ivy Professional School`}`,
        description: metaDescription,
        images: [course.image],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: `${course?.metaData?.title ? course?.metaData?.title : `${course.title} | Ivy Professional School`}`,
        description: metaDescription,
        images: [course.image],
      },
      alternates: {
        canonical: `https://ivyproschool.com/courses/${slug}`,
      },
    })
  } catch {
    return withShareTags({ title: "Course Not Found | Ivy Professional School" })
  }
}

export default async function CoursePage({ params }: AsyncPageProps) {
  try {
    const { slug } = await params
    const course = await fetchCourseById(slug)

    if (!course) notFound()

    return (
      <>
        <Navbar />
        <main>
          <CourseHero course={{ title: course.title, description: course.description, slug: course.slug }} />

          {/* Sticky sub-nav */}
          <CourseSubNavigation course={{ title: course.title, slug: course.slug }} />
          {course.title === "AI for Entrepreneurs" && <CourseEntrepreneurTestimonials />}
          <CourseAIAdvisorShell courseTitle={courseDisplayName(course.slug, course.title)} courseSlug={course.slug} />
          <CourseAtAGlance slug={course.slug} title={courseDisplayName(course.slug, course.title)} />
          {/* SEO-004 / SET-05: Course schema from src/lib/course-facts.ts; outputs nothing if hours or mode is not confirmed */}
          <CourseJsonLd
            slug={course.slug}
            name={courseDisplayName(course.slug, course.title)}
            description={COURSE_META_DESCRIPTIONS[slug] ?? (isDataEngineeringSlug(slug) ? deMetaDescription(slug) : course.description)}
          />
          {/* Anchor targets */}
          <div id="course-accreditation-section">
            <CourseAccreditation />
          </div>
          <div id="course-overview-section" className="course-deferred-section">
            <CourseOverview course={course} />
          </div>
          <div id="course-curriculum-section" className="course-deferred-section">
            <DeferredCourseCurriculum course={{
              slug: course.slug,
              title: course.title,
              duration: course.duration,
              curriculum: course.curriculum,
            }} />
          </div>
          <div id="course-projects-section" className="course-deferred-section">
            <CourseProjects course={course} />
          </div>
                    {course.title === "AI for Entrepreneurs" && <CourseEntrepreneurDetails />}
          <div id="course-jobsupport-section" className="course-deferred-section">
            <CourseJobSupport course={course} />
          </div>

          <div id="course-alumni-section" className="course-deferred-section">
            <DeferredCourseAlumni courseId={course.id} brandName={isDataEngineeringSlug(course.slug) ? DE_BRAND : undefined} />
          </div>
          <div id="course-faq-section" className="course-deferred-section">
            {/* Same data and lookup as the visible FAQ in CourseFAQ.tsx */}
            <FaqJsonLd items={getCoursePageFaqs(course.title, course.slug)} />
            {/* Home > Courses > course, named with the same H1 as CourseHero (SEO-028) */}
            <BreadcrumbJsonLd
              path={`/courses/${course.slug}`}
              name={isDataEngineeringSlug(course.slug) ? deH1(course.slug) : courseDisplayName(course.slug, course.title)}
            />
            <DeferredCourseFAQ course={{ title: course.title, slug: course.slug }} />
          </div>
          <div id="course-enrollcta-section" className="course-deferred-section">
            <CourseEnrollCTA course={course} />
          </div>
          <div className="course-deferred-section">
            <CourseRelatedLinks course={course} />
          </div>
        </main>
        <Footer />
      </>
    )
  } catch (error) {
    console.error("Error rendering course page:", error)
    notFound()
  }
}
