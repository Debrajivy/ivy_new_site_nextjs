const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

export const articleMarkup = `
<div class="crumb"><a href="/aihelpcenter">AI Help Center</a> › <a href="/aihelpcenter/ai-strategy-pm">AI Strategy (PM)</a> › <b>AI for Finance Teams</b></div>
<header class="hero"><div class="hero-in"><div>
<div class="pill">AI Strategy (PM) · Team Playbook</div>
<h1>AI for Finance Teams: Use Cases, Controls and a 30-Day Plan</h1>
<p class="sub">Where AI saves real hours across close, payables, receivables, treasury, GST/TDS and audit, the controls that keep it safe, and a 30-day rollout plan.</p>
<div class="meta"><span class="byline"><img class="byline-avatar" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><img class="byline-avatar" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/>By <a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a> &amp; <a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a></span><span>14 min read</span><span>Published 8 Nov 2026</span><span>Last reviewed 8 Nov 2026</span></div></div>
<div class="hcard"><div class="top">Quick insight</div><div class="in"><p><strong>AI prepares. Finance approves. Formulas calculate.</strong> Teams that get value from AI use it to read, sort, match and explain, and keep every posting, filing and final number behind a human checker and a formula.</p></div></div></div></header>

<div class="wrap"><main>
<p class="answer">AI for finance means using generative AI tools such as Microsoft 365 Copilot, Claude or ChatGPT Enterprise, plus a little Python, to prepare reconciliations, explain variances, draft MIS commentary, check GST and TDS data and organise audit requests. AI drafts and flags; a finance professional reviews, approves and posts. Start read-only and add maker-checker controls from day one.</p>

<section class="summary" id="summary"><h2>Summary: the short version</h2><ul>
<li>The best early finance use cases are high-volume, rule-based and easy to review: bank reconciliations, GSTR-2B matching, vendor ageing notes, variance commentary and audit PBC tracking.</li>
<li>Keep AI read-only at first: it reads exports from Tally, SAP or your ERP and writes drafts, but never posts entries, releases payments or files returns.</li>
<li>Every number that reaches a book of account comes from a formula or script; AI handles matching logic, classification and narrative.</li>
<li>Each AI-assisted workflow needs a maker, a named checker, a saved prompt and a saved output, so the audit trail is as good as the manual one.</li>
<li>A 30-day pilot on two workflows, measured against last month's baseline, is enough to prove value before scaling.</li>
</ul></section>

<section class="card" id="where-can-ai-help-a-finance-team"><div class="pill">GenAI Use Cases</div><h2>Where can AI help a finance team?</h2>
<p><strong>AI helps most where finance staff spend hours reading, matching and explaining data that already sits in Excel exports.</strong> Month-end in a typical Indian mid-sized company is still a chain of downloads (bank statements, Tally or SAP ledgers, GSTR-2B, Form 26AS) that people spend days lining up.</p>
<figure class="diagram"><svg viewBox="0 0 720 252" role="img" aria-label="Finance process map with AI touchpoints. Record to report: journal review, variance notes, close checklist. Procure to pay: invoice capture, duplicate checks, vendor ageing. Order to cash: cash application, debtor follow-ups, dispute notes. Treasury: bank recon, cash forecast, covenant tracking. GST and TDS: GSTR-2B matching, TDS checks, notice summaries. Reporting and audit: MIS commentary, audit PBC list, board pack draft. All touchpoints pass through a maker-checker gate before posting or filing." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="13" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">AI touchpoints across the finance cycle</text>
<g font-size="10.5">
<rect x="0" y="32" width="112" height="48" rx="8" fill="#0b5394"/><text x="56" y="52" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">R2R</text><text x="56" y="70" text-anchor="middle" fill="#fff">Record to report</text>
<rect x="121" y="32" width="112" height="48" rx="8" fill="#0b5394"/><text x="177" y="52" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">P2P</text><text x="177" y="70" text-anchor="middle" fill="#fff">Procure to pay</text>
<rect x="242" y="32" width="112" height="48" rx="8" fill="#0b5394"/><text x="298" y="52" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">O2C</text><text x="298" y="70" text-anchor="middle" fill="#fff">Order to cash</text>
<rect x="363" y="32" width="112" height="48" rx="8" fill="#0b5394"/><text x="419" y="52" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">Treasury</text><text x="419" y="70" text-anchor="middle" fill="#fff">Cash and banks</text>
<rect x="484" y="32" width="112" height="48" rx="8" fill="#0b5394"/><text x="540" y="52" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">GST / TDS</text><text x="540" y="70" text-anchor="middle" fill="#fff">Indirect, direct tax</text>
<rect x="605" y="32" width="112" height="48" rx="8" fill="#0b5394"/><text x="661" y="52" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">Reporting</text><text x="661" y="70" text-anchor="middle" fill="#fff">MIS and audit</text>
<g fill="#f2f5f8" stroke="#1a98cb" stroke-width="1.5">
<rect x="0" y="92" width="112" height="30" rx="6"/><rect x="0" y="130" width="112" height="30" rx="6"/><rect x="0" y="168" width="112" height="30" rx="6"/>
<rect x="121" y="92" width="112" height="30" rx="6"/><rect x="121" y="130" width="112" height="30" rx="6"/><rect x="121" y="168" width="112" height="30" rx="6"/>
<rect x="242" y="92" width="112" height="30" rx="6"/><rect x="242" y="130" width="112" height="30" rx="6"/><rect x="242" y="168" width="112" height="30" rx="6"/>
<rect x="363" y="92" width="112" height="30" rx="6"/><rect x="363" y="130" width="112" height="30" rx="6"/><rect x="363" y="168" width="112" height="30" rx="6"/>
<rect x="484" y="92" width="112" height="30" rx="6"/><rect x="484" y="130" width="112" height="30" rx="6"/><rect x="484" y="168" width="112" height="30" rx="6"/>
<rect x="605" y="92" width="112" height="30" rx="6"/><rect x="605" y="130" width="112" height="30" rx="6"/><rect x="605" y="168" width="112" height="30" rx="6"/>
</g>
<g text-anchor="middle">
<text x="56" y="111">Journal review</text><text x="56" y="149">Variance notes</text><text x="56" y="187">Close checklist</text>
<text x="177" y="111">Invoice capture</text><text x="177" y="149">Duplicate checks</text><text x="177" y="187">Vendor ageing</text>
<text x="298" y="111">Cash application</text><text x="298" y="149">Debtor follow-ups</text><text x="298" y="187">Dispute notes</text>
<text x="419" y="111">Bank recon</text><text x="419" y="149">Cash forecast</text><text x="419" y="187">Covenant tracking</text>
<text x="540" y="111">GSTR-2B matching</text><text x="540" y="149">TDS checks</text><text x="540" y="187">Notice summaries</text>
<text x="661" y="111">MIS commentary</text><text x="661" y="149">Audit PBC list</text><text x="661" y="187">Board pack draft</text>
</g></g>
<rect x="0" y="212" width="717" height="34" rx="8" fill="#fff6e5" stroke="#f7a61b" stroke-width="2"/>
<text x="358" y="234" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="600" font-size="13">Maker-checker gate: AI drafts, a named person approves, the ERP posts</text>
</g></svg><figcaption>AI does the first pass in every process area; posting and filing stay behind the human gate.</figcaption></figure>
<p>In our finance workshops, teams adopt the boring use cases first: bank reconciliation, GSTR-2B matching, Form 26AS against TDS receivable. The logic is clear, so AI does them well and review is quick. To rank the rest, use our <a href="/aihelpcenter/ai-strategy-pm/how-to-prioritise-ai-use-cases">value-feasibility-risk scorecard for AI use cases</a>. Receivables work often becomes a joint pilot with sales: the debtor ageing and collections MIS in our <a href="/aihelpcenter/genai-use-cases/ai-for-sales-teams">AI for sales teams playbook</a> runs on the same bank and ERP exports.</p>
<p><strong>What not to give AI:</strong> the final number, a posting, a payment release or a tax position. Language models read a narration like "NEFT-AXIS PART PMT INV 2231" well, but they are not reliable calculators. Totals, balances, ageing buckets and tax amounts come from formulas, Power Query or Python.</p>
</section>

<section class="card" id="what-controls-does-ai-assisted-finance-work-need"><div class="pill">Controls</div><h2>What controls does AI-assisted finance work need?</h2>
<p><strong>The same controls as manual work, made explicit: read-only access, maker-checker separation, a saved audit trail and strict confidentiality.</strong> Auditors will ask who prepared and who reviewed the work, not whether AI helped.</p>
<ul>
<li><strong>Read-only-first.</strong> This is the rule we build every exercise around in Ivy's finance workshops. AI reads ERP extracts and writes to a new workbook: no ERP write access, no net banking, no sending. Allow a controlled write-back, such as a journal import file a person uploads, only after a few clean cycles.</li>
<li><strong>Maker-checker.</strong> Treat AI output as the maker's draft. A named checker, not the person who wrote the prompt, reviews and signs it.</li>
<li><strong>Audit trail.</strong> Save the input files, the prompt, the output and the reviewer's changes for every run, in a monthly SharePoint folder.</li>
<li><strong>Confidentiality.</strong> Use approved enterprise tools. Microsoft states that Microsoft 365 Copilot prompts and responses are not used to train its foundation LLMs and that Copilot only surfaces organisational data a user already has at least view permission for (<a href="https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy" target="_blank" rel="noopener">Microsoft Learn</a>). Personal chatbot accounts are a different matter. Vendor proprietors' names, PAN and bank details are also personal data under the DPDP Act, 2023 (<a href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noopener">MeitY</a>), so share only the columns a task needs.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th scope="col">Risk</th><th scope="col">What goes wrong</th><th scope="col">Control</th></tr></thead>
<tbody>
<tr><td>Wrong arithmetic</td><td>AI totals a column and is off by a few lakh</td><td>Amounts from formulas or Python only</td></tr>
<tr><td>Invented match</td><td>AI pairs a receipt with an invoice that does not exist</td><td>Require invoice numbers or UTRs; checker validates</td></tr>
<tr><td>Data leakage</td><td>Vendor bank details pasted into a personal chatbot</td><td>Approved tools; mask account numbers and PAN</td></tr>
<tr><td>Unauthorised action</td><td>An agent posts an entry or sends a reminder</td><td>Read-only; human approval before any write-back</td></tr>
<tr><td>Stale tax rules</td><td>AI applies an old TDS rate or section</td><td>AI reads rates from your tax master, never memory</td></tr>
</tbody></table></div>
<p>The stale-rules risk is real this year. The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026 (<a href="https://www.incometaxindia.gov.in/w/income-tax-act-2025-comes-into-force-from-1st-april-2026" target="_blank" rel="noopener">Income Tax Department</a>), and TDS on payments such as contract work and commission, once sections 194C and 194H, now sits in a consolidated section 393. A model trained mostly on older text will still quote the old numbers with confidence, so the tax master, not the model, holds sections and rates. Your <a href="/aihelpcenter/ai-governance/ai-governance-policy-for-companies-india">AI usage policy</a> should spell out these rules.</p>
<div class="callout strong-opinion"><div class="eyebrow">Strong opinion</div><p>If an AI tool cannot show which rows it used to reach an answer, that answer does not go into a finance pack. A narrative without a trail is a liability, however well written.</p></div>
</section>

<section class="card" id="which-ai-tools-should-a-finance-team-use"><div class="pill">Tools</div><h2>Which AI tools should a finance team use?</h2>
<p><strong>Start with the AI already inside your Microsoft 365 tenant, add one enterprise chat assistant for document-heavy work, and use Python for anything that repeats monthly.</strong></p>
<div class="tbl"><table>
<thead><tr><th scope="col">Tool</th><th scope="col">Best for</th><th scope="col">Watch out for</th></tr></thead>
<tbody>
<tr><td>Microsoft 365 Copilot in Excel</td><td>Cleaning exports, writing formulas, quick pivots</td><td>Files must sit on OneDrive or SharePoint; check every formula</td></tr>
<tr><td>Copilot agents (Copilot Studio)</td><td>A reusable "AP exceptions" or "MIS query" agent grounded in your SOPs</td><td>Needs admin setup and a named owner</td></tr>
<tr><td>Claude or ChatGPT, enterprise plans</td><td>Loan agreements, GST notices, audit reports</td><td>Company-approved plans only</td></tr>
<tr><td>Python (pandas)</td><td>Repeatable matching on thousands of rows</td><td>Someone must own and test the script</td></tr>
</tbody></table></div>
<p>For Excel-first teams, see <a href="/aihelpcenter/copilot-m365/how-to-use-microsoft-copilot-to-automate-excel-data-cleaning">using Microsoft Copilot to automate Excel data cleaning</a>. For document-heavy work, read <a href="/aihelpcenter/ai-strategy-pm/how-to-use-claude-in-finance">how to use Claude in finance</a>.</p>
</section>

<section class="card" id="what-prompts-work-for-finance-tasks"><div class="pill">Prompt library</div><h2>What prompts work for finance tasks?</h2>
<p><strong>Finance prompts work when they state the input columns, the rules, the tolerance and the exact output format.</strong> Replace the bracketed parts with your own details; for technique, see <a href="/aihelpcenter/genai-llm/prompt-engineering-basics">prompt engineering basics</a>.</p>
<p>Format discipline matters as much as wording. Raja Banka, a director at Shree Consultants, told us his team's standardised Excel uploads (TDS and insurance formats) went from about 60-90 minutes to 5-10 minutes after they trained an AI workflow on their formats and past error files, and that errors on those uploads have since dropped to zero (<a href="https://www.youtube.com/shorts/EouiOPke9LM" target="_blank" rel="noopener">his account on video</a>). That is his reported experience, not a guarantee, but the method transfers. Running a smaller firm? See <a href="/aihelpcenter/genai-use-cases/ai-for-entrepreneurs">AI for entrepreneurs</a>.</p>
<div class="prompt"><div class="eyebrow">Prompt · Bank reconciliation exceptions</div>Attached: unmatched bank lines (date, narration, UTR, amount) and open ledger entries (voucher no, date, party, amount). For each bank line, propose the likely voucher or classify it as bank charges, interest, reversal, receipt without invoice reference, or unknown. Allow 3 days' date difference. Do not calculate totals. Output: bank row ID, proposal, one-line reason, confidence.</div>
<div class="prompt"><div class="eyebrow">Prompt · Vendor ageing commentary</div>Using only the attached vendor ageing (buckets 0-30, 31-60, 61-90, 90+, MSE flag, agreed credit days), write five bullets for the CFO: largest 90+ balances, micro and small suppliers past their due date (agreed credit days, never more than 45), change from last month, and two questions for AP. Quote vendor codes and amounts exactly.</div>
<div class="prompt"><div class="eyebrow">Prompt · GSTR-2B vs purchase register</div>Match the attached GSTR-2B extract to our purchase register on supplier GSTIN and invoice number, ignoring case, spaces and leading zeros. List invoices only in 2B, only in books, and matched invoices with tax differences above ₹10, with a "likely reason" column. Do not advise on ITC eligibility.</div>
<div class="prompt"><div class="eyebrow">Prompt · Variance commentary</div>Attached: actual vs budget by cost centre, variance in ₹ lakh and %. Comment only where the variance exceeds ₹5 lakh or 10%: state it, give the likely driver from the notes column, and say what to verify. Under 30 words each. If notes do not explain it, write "driver not documented".</div>
<div class="prompt"><div class="eyebrow">Prompt · TDS check against master</div>For each vendor payment attached, look up the nature of payment in our TDS master and flag rows where TDS deducted differs from the master rate, a threshold may be crossed, or PAN is missing. Use only the master for sections and rates.</div>
<div class="prompt"><div class="eyebrow">Prompt · Audit PBC tracker</div>Map each item on the auditor's request list to the file in our folder index that answers it. Mark it provided, partly provided or missing, and draft a two-line note for each missing item saying what is needed. Output a table I can paste into Excel.</div>
</section>

<section class="card" id="how-does-ai-speed-up-a-bank-reconciliation"><div class="pill">Worked example</div><h2>How does AI speed up a bank reconciliation?</h2>
<p><strong>AI speeds up a bank reconciliation by clearing the messy remainder after rules have matched the easy lines, and by giving a reason for each proposed match.</strong> A worked example with illustrative numbers: a mid-sized auto-components manufacturer near Pune with about 2,100 bank lines a month.</p>
<ol class="steps">
<li><strong>Prepare.</strong> Export October's statement and bank ledger; clean UTRs and amounts.</li>
<li><strong>Rule match.</strong> A Python script matches 1,870 of 2,140 lines on UTR and amount.</li>
<li><strong>AI pass.</strong> AI proposes matches or categories for 230 of the 270 left.</li>
<li><strong>Review.</strong> The checker accepts 205 proposals and rejects 25. AI posts nothing.</li>
<li><strong>Close.</strong> 65 lines go to the open-items register with owners.</li>
</ol>
<div class="code"><div class="fname">bank_recon_pass1.py (pip install pandas openpyxl)</div><pre><code>import pandas as pd

bank = pd.read_excel("bank_oct.xlsx", dtype={"utr": str})
ledger = pd.read_excel("ledger_oct.xlsx", dtype={"utr": str})

for df in (bank, ledger):
    df["utr"] = df["utr"].fillna("").str.strip().str.upper()
    df["amount"] = pd.to_numeric(df["amount"]).round(2)

# Match only on a UTR + amount pair that is unique on both sides;
# blanks and duplicates go to review instead of being force-matched.
key = ["utr", "amount"]
ledger_ok = ledger[(ledger["utr"] != "") &amp; ~ledger.duplicated(key, keep=False)]
bank_ok = (bank["utr"] != "") &amp; ~bank.duplicated(key, keep=False)

recon = bank.merge(ledger_ok, on=key, how="left", indicator=True,
                   suffixes=("_bank", "_ledger"))
is_matched = ((recon["_merge"] == "both") &amp; bank_ok).to_numpy()

matched = recon[is_matched].drop(columns="_merge")
for_review = bank[~is_matched]

with pd.ExcelWriter("recon_oct.xlsx") as xw:
    matched.to_excel(xw, sheet_name="matched", index=False)
    for_review.to_excel(xw, sheet_name="for_ai_review", index=False)

print(len(matched), "matched;", len(for_review), "sent for AI-assisted review")</code></pre></div>
<p>Blank UTRs and duplicate UTR-amount pairs are sent to review on purpose: a forced match there is exactly the invented match the controls table warns about.</p>
<p>Vendor ageing follows the same pattern: formulas build the buckets, AI drafts the CFO note. Flag micro and small suppliers paid later than the MSMED Act allows (the agreed credit period, capped at 45 days, or 15 days with no written agreement). Under the income-tax law, the deduction for those dues waits until the year you actually pay: section 43B(h) of the 1961 Act, carried into the 2025 Act as section 37(2)(g). Your tax adviser should confirm which suppliers qualify; AI should not decide that.</p>
<figure class="diagram"><svg viewBox="0 0 720 304" role="img" aria-label="Illustrative chart of finance team hours per month before and after AI assistance. Bank reconciliation 18 hours before, 7 after. GSTR-2B matching 14 before, 6 after. Variance commentary 12 before, 5 after. Vendor ageing review 10 before, 4 after. Monthly MIS pack 16 before, 9 after. Worked example, not measured data." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="12.5" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">Hours per month, before and after AI assistance (illustrative)</text>
<text x="0" y="56">Bank reconciliation</text><rect x="180" y="42" width="360" height="13" rx="3" fill="#1a98cb"/><text x="546" y="53" font-size="11.5">18 h</text><rect x="180" y="57" width="140" height="13" rx="3" fill="#f7a61b"/><text x="326" y="68" font-size="11.5">7 h</text>
<text x="0" y="101">GSTR-2B matching</text><rect x="180" y="87" width="280" height="13" rx="3" fill="#1a98cb"/><text x="466" y="98" font-size="11.5">14 h</text><rect x="180" y="102" width="120" height="13" rx="3" fill="#f7a61b"/><text x="306" y="113" font-size="11.5">6 h</text>
<text x="0" y="146">Variance commentary</text><rect x="180" y="132" width="240" height="13" rx="3" fill="#1a98cb"/><text x="426" y="143" font-size="11.5">12 h</text><rect x="180" y="147" width="100" height="13" rx="3" fill="#f7a61b"/><text x="286" y="158" font-size="11.5">5 h</text>
<text x="0" y="191">Vendor ageing review</text><rect x="180" y="177" width="200" height="13" rx="3" fill="#1a98cb"/><text x="386" y="188" font-size="11.5">10 h</text><rect x="180" y="192" width="80" height="13" rx="3" fill="#f7a61b"/><text x="266" y="203" font-size="11.5">4 h</text>
<text x="0" y="236">Monthly MIS pack</text><rect x="180" y="222" width="320" height="13" rx="3" fill="#1a98cb"/><text x="506" y="233" font-size="11.5">16 h</text><rect x="180" y="237" width="180" height="13" rx="3" fill="#f7a61b"/><text x="366" y="248" font-size="11.5">9 h</text>
<rect x="180" y="266" width="12" height="12" fill="#1a98cb"/><text x="198" y="277" font-size="11.5">Before (manual)</text><rect x="330" y="266" width="12" height="12" fill="#f7a61b"/><text x="348" y="277" font-size="11.5">After (AI first pass + human review)</text>
<text x="0" y="296" font-size="11" font-style="italic">Worked example with assumed figures, not measured data. Review time is included in the "after" bars.</text>
</g></svg><figcaption>Reconciliation saves most; the MIS pack least, because review and sign-off still take time.</figcaption></figure>
<div class="callout rule-of-thumb"><div class="eyebrow">Rule of thumb</div><p>If the checker rejects more than one AI proposal in five, fix the input data before the prompt.</p></div>
</section>

<section class="card" id="how-do-you-roll-out-ai-in-a-finance-team-in-30-days"><div class="pill">30-day plan</div><h2>How do you roll out AI in a finance team in 30 days?</h2>
<p><strong>Pick two workflows, baseline them, run AI alongside the manual process for one close, then standardise what worked.</strong></p>
<ol class="steps">
<li><strong>Days 1-5.</strong> Choose two workflows. Record last close's hours, errors and review comments.</li>
<li><strong>Days 6-10.</strong> Confirm approved tools, set up folders and prompts, name maker and checker.</li>
<li><strong>Days 11-20.</strong> Run manual and AI side by side through close. Log every AI error and its cause.</li>
<li><strong>Days 21-25.</strong> Fix prompts and templates; write a one-page SOP; turn the best prompt into a Copilot agent.</li>
<li><strong>Days 26-30.</strong> Show the CFO hours saved, errors caught and open risks. Decide what scales.</li>
</ol>
<div class="callout classroom"><div class="eyebrow">From our classrooms</div><p>When we run Ivy's AI for Finance workshops with enterprise finance teams, the step people most want to skip is the baseline. Without it, the day-30 review becomes a debate about impressions.</p></div>
<p>Track open items carried forward as well as hours. A faster reconciliation with more open items is not progress.</p>
<p>This sequence is how Ivy Professional School runs its <a href="/enterprise/ai-for-finance-team">AI training for finance teams</a>: an 8-hour applied workshop configured to the client's ERP or Tally set-up, approved tools and approval matrix, using sanitised copies of the team's own files. Maker-checker and write-back gates are part of every exercise, and the day ends with a 30-day action plan built on the team's priorities.</p>
</section>

<section class="card concl" id="what-should-a-finance-head-do-this-week"><div class="pill">Action checklist</div><h2>What should a finance head do this week?</h2>
<p><strong>Decide which tools are approved, which two workflows go first, and who checks the AI's work.</strong></p>
<div class="check"><ul>
<li>Confirm approved AI tools with IT and stop personal-account use for company files.</li>
<li>Pick two rule-based workflows, such as bank reconciliation and GSTR-2B matching.</li>
<li>Record last month's hours and error counts as the baseline.</li>
<li>Name a maker and a checker for each workflow and create an evidence folder.</li>
<li>Adapt the prompt cards above to your column names.</li>
<li>Book a day-30 review with the CFO.</li>
</ul></div></section>

<section class="card" id="frequently-asked-questions"><div class="pill">FAQ</div><h2>Frequently asked questions</h2>
<h3>Will AI replace accountants in India?</h3><p>No. AI is taking over first-pass work such as matching, data entry and draft commentary, but someone still has to judge, approve and sign. Accountants who can review AI output, design controls and explain numbers to management are becoming more valuable, while roles built only on manual matching are shrinking.</p>
<h3>Is it safe to upload financial data to ChatGPT or Claude?</h3><p>Only on an enterprise plan your company has approved, with data-use terms that exclude training on your inputs. Avoid personal accounts for company data. Even on approved tools, mask bank account numbers, PAN and personal details where you can, and share only the columns the task needs.</p>
<h3>Can Microsoft Copilot do a bank reconciliation in Excel?</h3><p>Copilot in Excel can help clean statement exports, write matching formulas and explain unmatched items, but it should not be the matching engine for thousands of rows on its own. Use formulas or a Python script for exact matches, then use Copilot or another assistant to propose and explain matches for the remainder.</p>
<h3>Can AI file GST returns or decide input tax credit?</h3><p>No. AI can match GSTR-2B with your purchase register, list mismatches and draft emails to suppliers, but the decision to claim input tax credit and the filing itself must stay with your tax team or consultant. Treat AI output as a working paper that a qualified person reviews.</p>
<h3>What is maker-checker in an AI workflow?</h3><p>It means the AI output is treated as the maker's draft and a separate, named person reviews and approves it before anything is posted, paid or filed. The reviewer should check source references such as invoice numbers or UTRs, and the prompt, output and sign-off should be saved as audit evidence.</p>
<h3>How do we train our finance team to use AI?</h3><p>Train on your own workflows, not generic demos. Good finance AI training uses sanitised copies of your bank, ledger and GST files, covers only the tools IT has approved, builds read-only and maker-checker rules into every exercise, and ends with a 30-day plan for two or three named workflows. Ivy's AI for Finance workshop follows this format in one 8-hour applied day.</p>
</section>

<section class="card" id="sources"><div class="pill">Sources</div><h2>Sources</h2><ul>
<li>Microsoft Learn. "Data, Privacy, and Security for Microsoft Copilot." <a href="https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy" target="_blank" rel="noopener">https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy</a></li>
<li>Microsoft Support. "Get started with Copilot in Excel." <a href="https://support.microsoft.com/en-us/excel/copilot/get-started-with-copilot-in-excel" target="_blank" rel="noopener">https://support.microsoft.com/en-us/excel/copilot/get-started-with-copilot-in-excel</a></li>
<li>Microsoft Learn. "Microsoft Copilot Studio documentation." <a href="https://learn.microsoft.com/en-us/microsoft-copilot-studio/" target="_blank" rel="noopener">https://learn.microsoft.com/en-us/microsoft-copilot-studio/</a></li>
<li>National Institute of Standards and Technology. "AI Risk Management Framework." 2023. <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener">https://www.nist.gov/itl/ai-risk-management-framework</a></li>
<li>Ministry of Electronics and Information Technology. "Data Protection Framework." <a href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noopener">https://www.meity.gov.in/data-protection-framework</a></li>
<li>Income Tax Department, Government of India. "Income-tax Act, 2025 comes into force from 1st April, 2026." <a href="https://www.incometaxindia.gov.in/w/income-tax-act-2025-comes-into-force-from-1st-april-2026" target="_blank" rel="noopener">https://www.incometaxindia.gov.in/w/income-tax-act-2025-comes-into-force-from-1st-april-2026</a></li>
</ul></section>

<section class="card" id="related-articles"><div class="pill">Keep reading</div><h2>Related articles</h2><ul>
<li><a href="/aihelpcenter/ai-strategy-pm/how-to-use-claude-in-finance">How to use Claude in finance</a></li>
<li><a href="/aihelpcenter/copilot-m365/how-to-use-microsoft-copilot-to-automate-excel-data-cleaning">Automate Excel data cleaning with Microsoft Copilot</a></li>
<li><a href="/aihelpcenter/ai-strategy-pm/how-to-prioritise-ai-use-cases">How leaders prioritise AI use cases</a></li>
<li><a href="/aihelpcenter/ai-governance/ai-governance-policy-for-companies-india">AI usage policy template for Indian companies</a></li>
<li><a href="/aihelpcenter/python-basics/pandas-data-cleaning-tutorial">Pandas data cleaning tutorial</a></li>
</ul>
<p>Other team playbooks: <a href="/aihelpcenter/genai-use-cases/ai-for-sales-teams">AI for sales teams and Sales MIS</a> · <a href="/aihelpcenter/genai-use-cases/ai-for-hr-teams">AI for HR teams</a> · <a href="/aihelpcenter/genai-use-cases/ai-for-marketing-teams">AI for marketing teams</a>. More in <a href="/aihelpcenter/genai-use-cases">GenAI Use Cases</a>.</p>
<div class="cta"><p><strong>Bring this workshop to your finance team.</strong> Ivy's AI for Finance programme is an 8-hour applied workshop on Microsoft 365 Copilot, Copilot agents, Claude Skills, reconciliation, treasury, tax and reporting automation, with maker-checker controls and a 30-day action plan. It is configured to your ERP or Tally set-up, approved tools and sanitised files.</p>
<a class="btn" href="/enterprise/ai-for-finance-team">See the AI for Finance workshop</a><a class="btn alt" href="/contact-us">Talk to us about your finance team</a>
<p>Training more than one function? See all <a href="/enterprise">corporate AI training programmes</a>, take the free <a href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">PrepAI Diagnose</a>, WhatsApp or call +91 7676882222, or join a free <a href="/bootcamp">live AI bootcamp</a>.</p></div></section>
</main>
<aside><div class="stick"><nav class="box" aria-label="Article roadmap"><div class="lbl">ROADMAP</div><a href="#summary">Summary</a><a href="#where-can-ai-help-a-finance-team">Where can AI help a finance team?</a><a href="#what-controls-does-ai-assisted-finance-work-need">What controls does AI-assisted finance work need?</a><a href="#which-ai-tools-should-a-finance-team-use">Which AI tools should a finance team use?</a><a href="#what-prompts-work-for-finance-tasks">What prompts work for finance tasks?</a><a href="#how-does-ai-speed-up-a-bank-reconciliation">How does AI speed up a bank reconciliation?</a><a href="#how-do-you-roll-out-ai-in-a-finance-team-in-30-days">How do you roll out AI in a finance team in 30 days?</a><a href="#what-should-a-finance-head-do-this-week">What should a finance head do this week?</a><a href="#frequently-asked-questions">Frequently asked questions</a><a href="#sources">Sources</a><a href="#related-articles">Related articles</a></nav><div class="box author"><div class="lbl">WRITTEN BY</div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a><p>Founder · AI/ML Leader</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer" aria-label="Prateek Agrawal on LinkedIn">${linkedinIcon}</a></div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a><p>Co-founder · Data/AI Consultant</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer" aria-label="Eeshani Agrawal on LinkedIn">${linkedinIcon}</a></div></div></div></aside>
</div>
`;
