import type { Metadata } from "next"
import ContactClient from "./ContactClient"

import { withShareTags } from "@/lib/share-metadata";
export const metadata: Metadata = withShareTags({
  alternates: { canonical: "https://ivyproschool.com/contact-us" },
  title: "Contact Us | Ivy Professional School",
  description:
    "Get in touch with Ivy Professional School. We'd love to hear from you and answer any questions about our courses and programs.",
})

export default function ContactPage() {
  return <ContactClient />
}
