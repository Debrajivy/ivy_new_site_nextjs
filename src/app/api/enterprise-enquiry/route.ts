import { NextResponse } from "next/server";

// Consultation requests from /enterprise/elearning-content-development, sent to LeadSquared
// (same account and Lead.Capture call as the course enquiry forms) from the server.

export const dynamic = "force-dynamic";

const LEAD_SOURCE = "Enterprise E-Learning Solutions";

const clean = (value: unknown, max = 200) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden field: real visitors leave it empty.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const designation = clean(body.designation, 100);
  const organization = clean(body.organization, 150);
  const email = clean(body.email, 150);
  const phone = clean(body.phone, 20);
  const industry = clean(body.industry, 100);
  const requirements = clean(body.requirements, 1500);
  const services = Array.isArray(body.services) ? body.services.map((s) => clean(s, 60)).filter(Boolean).slice(0, 10) : [];

  if (!name || !designation || !organization || !email || !phone || body.consent !== true) {
    return NextResponse.json({ ok: false, error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid work email." }, { status: 400 });
  }
  if (!/^\+?[\d\s-]{8,16}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid contact number." }, { status: 400 });
  }

  const host = process.env.LEAD_SQUARED_API_HOST ?? process.env.NEXT_PUBLIC_LEAD_SQUARED_API_HOST;
  const accessKey = process.env.LEAD_SQUARED_ACCESS_KEY ?? process.env.NEXT_PUBLIC_LEAD_SQUARED_ACCESS_KEY;
  const secretKey = process.env.LEAD_SQUARED_SECRET_KEY ?? process.env.NEXT_PUBLIC_LEAD_SQUARED_SECRET_KEY;
  if (!host || !accessKey || !secretKey) {
    console.error("enterprise-enquiry: LeadSquared environment variables are not set");
    return NextResponse.json({ ok: false, error: "We could not submit your request right now." }, { status: 500 });
  }

  const notes = [
    `Enterprise e-learning consultation request`,
    `Designation: ${designation}`,
    `Organization: ${organization}`,
    industry && `Industry: ${industry}`,
    services.length > 0 && `Service interest: ${services.join(", ")}`,
    requirements && `Requirements: ${requirements}`,
  ]
    .filter(Boolean)
    .join("\n");

  const payload = [
    { Attribute: "FirstName", Value: name },
    { Attribute: "EmailAddress", Value: email },
    { Attribute: "Phone", Value: phone },
    { Attribute: "Company", Value: organization },
    { Attribute: "JobTitle", Value: designation },
    { Attribute: "mx_Course", Value: LEAD_SOURCE },
    { Attribute: "Notes", Value: notes },
  ];

  try {
    const response = await fetch(
      `${host}LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      }
    );
    const result = await response.json().catch(() => null);
    if (response.ok && result?.Status === "Success") return NextResponse.json({ ok: true });

    console.error("enterprise-enquiry: LeadSquared rejected the lead", response.status, result?.ExceptionMessage ?? result);
  } catch (error) {
    console.error("enterprise-enquiry: LeadSquared request failed", error);
  }
  return NextResponse.json({ ok: false, error: "We could not submit your request right now." }, { status: 502 });
}
