import { Award, Briefcase, Clock, IndianRupee, MonitorPlay, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getCourseFacts } from "@/lib/course-facts";

// SEO-015: "At a glance" facts, server-rendered so search engines and AI tools can read them.
// Values come only from src/lib/course-facts.ts. A field with no value is not shown.

type Item = { label: string; value: string; note?: string; icon: LucideIcon; wide?: boolean };

export default function CourseAtAGlance({ slug, title }: { slug: string; title: string }) {
  const facts = getCourseFacts(slug);
  if (!facts) return null;

  const items: Item[] = [];
  if (facts.duration) items.push({ label: "Duration", value: facts.duration, icon: Clock });
  if (facts.feeInr) {
    const notes = [facts.feeNote, facts.installments ? "Installments available" : undefined].filter(Boolean);
    items.push({
      label: "Fee",
      value: `₹${facts.feeInr.toLocaleString("en-IN")} + GST`,
      note: notes.length ? notes.join(". ") : undefined,
      icon: IndianRupee,
    });
  } else if (facts.installments) {
    items.push({ label: "Payment", value: "Installments available", icon: IndianRupee });
  }
  if (facts.mode) items.push({ label: "Mode", value: facts.mode, icon: MonitorPlay });
  if (facts.certificate) items.push({ label: "Certificate", value: facts.certificate, icon: Award });
  if (facts.placementSupport) items.push({ label: "Placement support", value: facts.placementSupport, icon: Briefcase });
  if (facts.eligibility) items.push({ label: "Who can join", value: facts.eligibility, icon: Users, wide: true });
  if (!items.length) return null;

  return (
    <section className="pt-10" aria-labelledby="course-at-a-glance-heading">
      <div className="container mx-auto px-4">
        <h2 id="course-at-a-glance-heading" className="text-3xl font-bold mb-6">
          <span className="text-[#009fda]">{title.trim()}</span> at a glance
        </h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(({ label, value, note, icon: Icon, wide }) => (
            <div
              key={label}
              className={`flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm ${wide ? "md:col-span-2 lg:col-span-3" : ""}`}
            >
              <Icon size={20} style={{ color: "#009fda" }} className="mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-sm font-medium text-gray-500">{label}</dt>
                <dd className="mt-1 font-semibold text-gray-800 leading-snug">{value}</dd>
                {note ? <dd className="mt-1 text-sm text-gray-600">{note}</dd> : null}
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
