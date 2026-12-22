// Copies home page and course form submissions to the leads Google Sheet, through the
// Apps Script in scripts/lead-sheet. The script URL and token stay on the server.

export const dynamic = "force-dynamic";

const FORMS = ["Home page", "Course page", "Course brochure"];

const clean = (value: unknown, max = 200) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  // Browsers send this header; refuse posts made from other websites.
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail("Forbidden.", 403);

  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);

  const lead = {
    form: clean(body.form, 50),
    course: clean(body.course),
    name: clean(body.name, 100),
    email: clean(body.email, 150),
    phone: clean(body.phone, 30),
    city: clean(body.city, 50),
    pageUrl: clean(body.pageUrl, 1000),
    crmStatus: body.crmSaved === true ? "Saved" : "Failed",
  };
  if (!FORMS.includes(lead.form) || !lead.name || !lead.email || !lead.phone) {
    return fail("Missing required fields.", 400);
  }

  const url = process.env.LEAD_SHEET_WEBHOOK_URL;
  const token = process.env.LEAD_SHEET_TOKEN;
  if (!url || !token) {
    console.error("lead-sheet: LEAD_SHEET_WEBHOOK_URL or LEAD_SHEET_TOKEN is not set");
    return fail("Lead sheet is not configured.", 500);
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, token }),
      signal: AbortSignal.timeout(25000),
    });
    // Apps Script answers 200 even for refused requests, so check the body too.
    const result = await response.json().catch(() => null);
    if (response.ok && result?.ok === true) return Response.json({ ok: true });
    console.error("lead-sheet: Apps Script did not save the lead", response.status, result?.error ?? "no JSON reply");
  } catch (error) {
    console.error("lead-sheet: Apps Script request failed", error instanceof Error ? error.message : error);
  }
  return fail("Could not save to the sheet.", 502);
}
