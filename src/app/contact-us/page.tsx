import type { Metadata } from "next"
import ContactClient from "./ContactClient"

import { withShareTags } from "@/lib/share-metadata";
import { breadcrumbListNode } from "@/lib/breadcrumbs";
export const metadata: Metadata = withShareTags({
  alternates: { canonical: "https://ivyproschool.com/contact-us" },
  title: "Contact Us | Ivy Professional School",
  description:
    "Get in touch with Ivy Professional School. We'd love to hear from you and answer any questions about our courses and programs.",
})

// SEO-041: BreadcrumbList (Home > Contact Us) from the shared builder (SEO-028). The page H1 is "Contact Us".
const schemaData = {
  "@context": "https://schema.org",
  "@graph": [breadcrumbListNode("/contact-us", "Contact Us")],
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, "\\u003c") }}
      />
      <ContactClient />
    </>
  )
}
