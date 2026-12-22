export interface SheetLead {
  form: "Home page" | "Course page" | "Course brochure";
  course?: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  /** Whether LeadSquared confirmed the lead. */
  crmSaved: boolean;
}

/**
 * Copies a form submission to the leads Google Sheet (see scripts/lead-sheet/README.md).
 * Runs in the background: a sheet problem must never block or fail the visitor's form.
 */
export function saveLeadToSheet(lead: SheetLead) {
  void fetch("/api/lead-sheet", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, pageUrl: window.location.href.slice(0, 1000) }),
    keepalive: true, // finish even if the visitor leaves the page
  }).catch(() => {});
}
