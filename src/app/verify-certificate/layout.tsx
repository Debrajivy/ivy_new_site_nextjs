// The page is a client component, so its metadata lives here (SEO-014).
import type { Metadata } from "next";
import { withShareTags } from "@/lib/share-metadata";

export const metadata: Metadata = withShareTags({
  title: "Verify an Ivy Certificate | Ivy Professional School",
  description:
    "Check whether an Ivy Professional School certificate is genuine. Enter the certificate ID to see the learner's name, program and completion month.",
  alternates: { canonical: "/verify-certificate" },
});

export default function VerifyCertificateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
