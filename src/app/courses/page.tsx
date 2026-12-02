import type { Metadata } from 'next';
import { COMPANY } from "@/lib/company-facts";
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CoursesListing from '@/components/courses/CoursesListing';

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  title: 'All Data Science & AI Courses | Ivy Professional School',
  description:
    `Data science, generative AI, data engineering and data analytics courses from Ivy Pro School, with placement assistance and a ${COMPANY.alumniLabel} alumni community.`,
  keywords: [
    'data science course',
    'generative AI course',
    'data engineering course',
    'data analytics course',
    'machine learning course',
    'AI course India',
    'NASSCOM certified course',
    'IIT data science',
    'Ivy Professional School courses',
    'data science certification',
  ],
  openGraph: {
    title: 'All Data Science & AI Courses | Ivy Professional School',
    description:
      'NASSCOM, IBM & IIT certified Data Science, Gen AI, and Data Engineering courses for a 37,500+ alumni community, with placement support.',
    type: 'website',
    url: 'https://ivyproschool.com/courses',
  },
  alternates: {
    canonical: 'https://ivyproschool.com/courses',
  },
});

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <CoursesListing />
      <Footer />
    </>
  );
}
