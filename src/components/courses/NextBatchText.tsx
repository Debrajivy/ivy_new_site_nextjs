"use client";
import { useEffect, useState } from "react";
import { nextBatchLabel } from "@/lib/course-facts";

/**
 * Next batch line, read from src/lib/course-facts.ts (SET-05).
 * Pages are built ahead of time, so the date is checked at build and again in the browser:
 * once the date has passed, the fallback text shows even if the page has not been rebuilt.
 */
export default function NextBatchText({ slug = "", className }: { slug?: string; className?: string }) {
  const [label, setLabel] = useState(() => nextBatchLabel(slug));
  useEffect(() => {
    setLabel(nextBatchLabel(slug));
  }, [slug]);
  return <span className={className}>{label}</span>;
}
