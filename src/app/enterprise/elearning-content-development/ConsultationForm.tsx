"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./elearning.module.css";

const SERVICES = [
  "Custom content",
  "Expert videos",
  "3D characters",
  "Animation",
  "AI explainers",
  "SCORM",
  "LMS and management",
  "Complete ecosystem",
];

const INDUSTRIES = [
  "Manufacturing & engineering",
  "FMCG & consumer products",
  "Retail & distribution",
  "Corporate & professional services",
  "Logistics & supply chain",
  "Other",
];

type Status = { state: "idle" | "submitting" | "success" | "error"; message?: string };

export default function ConsultationForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [services, setServices] = useState<string[]>([]);

  const toggleService = (service: string) =>
    setServices((current) => (current.includes(service) ? current.filter((s) => s !== service) : [...current, service]));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/enterprise-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          designation: data.get("designation"),
          organization: data.get("organization"),
          email: data.get("email"),
          phone: data.get("phone"),
          industry: data.get("industry"),
          requirements: data.get("requirements"),
          services,
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok) {
        form.reset();
        setServices([]);
        setStatus({ state: "success" });
        return;
      }
      setStatus({ state: "error", message: result?.error ?? "We could not submit your request right now." });
    } catch {
      setStatus({ state: "error", message: "We could not submit your request right now." });
    }
  }

  if (status.state === "success") {
    return (
      <div className={styles.formSuccess} role="status">
        <CheckCircle2 size={34} />
        <h3>Thank you. Your request has been received.</h3>
        <p>Our enterprise learning team will contact you to schedule the consultation.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <fieldset className={styles.formGroup}>
        <legend>Contact details</legend>
        <div className={styles.formGrid}>
          <label>
            <span>Full name <span className={styles.req} aria-hidden="true">*</span></span>
            <input name="name" type="text" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            <span>Designation <span className={styles.req} aria-hidden="true">*</span></span>
            <input name="designation" type="text" autoComplete="organization-title" required maxLength={100} />
          </label>
          <label>
            <span>Organization name <span className={styles.req} aria-hidden="true">*</span></span>
            <input name="organization" type="text" autoComplete="organization" required maxLength={150} />
          </label>
          <label>
            <span>Work email <span className={styles.req} aria-hidden="true">*</span></span>
            <input name="email" type="email" autoComplete="email" required maxLength={150} />
          </label>
          <label>
            <span>Contact number <span className={styles.req} aria-hidden="true">*</span></span>
            <input name="phone" type="tel" autoComplete="tel" required pattern="\+?[\d\s\-]{8,16}" maxLength={16} />
          </label>
          <label>
            Industry
            <select name="industry" defaultValue="">
              <option value="">Select your industry</option>
              {INDUSTRIES.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className={styles.formGroup}>
        <legend>Business context</legend>
        <label className={styles.fullWidth}>
          Brief description of your learning requirements
          <textarea name="requirements" rows={4} maxLength={1500} />
        </label>
      </fieldset>

      <fieldset className={styles.formGroup}>
        <legend>Service interest</legend>
        <div className={styles.serviceChips}>
          {SERVICES.map((service) => (
            <label key={service} className={services.includes(service) ? styles.chipActive : undefined}>
              <input type="checkbox" checked={services.includes(service)} onChange={() => toggleService(service)} />
              {service}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Hidden from people; bots that fill every field are ignored by the server. */}
      <label className={styles.honeypot} aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <label className={styles.consent}>
        <input name="consent" type="checkbox" required />
        <span>
          I agree to be contacted regarding my enquiry and acknowledge the <Link href="/privacy">Privacy Policy</Link>.
        </span>
      </label>

      {status.state === "error" && (
        <p className={styles.formError} role="alert">
          {status.message}
        </p>
      )}

      <button className={styles.button} type="submit" disabled={status.state === "submitting"}>
        {status.state === "submitting" ? "Submitting..." : "Book My Free Consultation"} <ArrowRight size={17} />
      </button>
    </form>
  );
}
