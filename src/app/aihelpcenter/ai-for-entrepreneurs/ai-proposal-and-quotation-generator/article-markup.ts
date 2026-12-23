// Article body for /aihelpcenter/ai-for-entrepreneurs/ai-proposal-and-quotation-generator. Styles: article.module.css.
const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

export const articleMarkup = `
<div class="crumb"><a href="/aihelpcenter">AI Help Center</a> › <a href="/aihelpcenter/ai-for-entrepreneurs">AI for Entrepreneurs</a> › <b>AI Proposal and Quotation Generator</b></div>
<header class="hero"><div class="hero-in"><div>
<div class="pill">AI for Entrepreneurs · Practitioner Guide</div>
<h1>AI Proposal Generator: How to Write Quotations and Business Proposals That Win</h1>
<p class="sub">Set up a reusable proposal system once, then send accurate, well-written quotations the same day an enquiry arrives, without letting AI anywhere near your prices.</p>
<div class="meta"><span class="byline"><img class="byline-avatar" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><img class="byline-avatar" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/>By <a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a> &amp; <a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a></span><span>17 min read</span><span>Published 8 Nov 2026</span><span>Last reviewed 8 Nov 2026</span></div></div>
<div class="hcard"><div class="top">Quick insight</div><div class="in"><p><strong>AI writes the words. Your sheet does the maths. You sign.</strong> Every failed AI quotation we have seen broke that rule: a model guessed a rate, rounded a tax, or promised a delivery date nobody had checked. Keep the three jobs separate and AI becomes the fastest proposal writer you have.</p></div></div></div></header>

<div class="wrap"><main>
<p class="answer">An AI proposal generator is a reusable setup, not a single prompt: your catalogue, price rules and best past proposals saved as reference files, a short intake form for each enquiry, and one master prompt. The AI drafts the scope, wording and terms. Prices, GST and totals come from your spreadsheet, never from the model.</p>

<section class="summary" id="summary"><h2>Summary: the short version</h2><ul>
<li>A good AI quotation system has four parts: a reference pack (catalogue, price rules, past winning proposals, standard terms), an intake form, a master prompt and a price sheet.</li>
<li>Never let AI invent or calculate prices. It picks item codes and quantities; a spreadsheet looks up rates and computes GST and totals.</li>
<li>A quotation is not a tax invoice, but mirroring invoice structure (HSN or SAC codes, taxable value, CGST and SGST or IGST by place of supply) prevents arguments when the order arrives.</li>
<li>Tone should change by buyer: compliance-first for government tenders, margins and schemes for distributors, business case for corporates, Incoterms and lead times for export buyers.</li>
<li>In our experience, more small-business deals die in silence after the quotation than in the proposal itself; a four-message follow-up sequence drafted by AI and sent by you fixes that.</li>
</ul></section>

<section class="card" id="what-is-an-ai-proposal-and-quotation-generator"><div class="pill">AI for Entrepreneurs</div><h2>What is an AI proposal and quotation generator?</h2>
<p><strong>It is a small system you build once: reference files the AI reads, a form that captures each enquiry, a master prompt that turns the two into a draft, and a sheet that does the arithmetic.</strong> You can build it inside ChatGPT Projects, a Claude Project or a Gemini Gem, with no code, at the time of writing (Nov 2026). Paid proposal software exists too, but most small businesses in India quote from Word, Excel and WhatsApp, and this setup works with exactly those. If quotations are one of several jobs you want AI to take on, our <a href="/aihelpcenter/ai-for-entrepreneurs/ai-for-small-business-owners">AI for entrepreneurs guide</a> shows where else it pays back first.</p>
<figure class="diagram"><svg viewBox="0 0 720 270" role="img" aria-label="Flow of an AI quotation system. Row one: a reference pack of catalogue, price rules, past winning proposals and standard terms feeds an intake form with buyer, items, quantities, delivery and state, which feeds the master prompt where AI drafts scope, wording and terms. Row two: a price sheet computes rates, discounts, GST and totals; the owner checks numbers and promises; then the quotation is sent with a follow-up sequence." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="13" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">The quotation system: who does what</text>
<rect x="0" y="36" width="200" height="96" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/><text x="12" y="58" font-family="Montserrat,sans-serif" font-weight="700">Reference pack</text><text x="12" y="78" font-size="12">Catalogue and HSN/SAC</text><text x="12" y="94" font-size="12">Price rules and discounts</text><text x="12" y="110" font-size="12">Past winning proposals</text><text x="12" y="126" font-size="12">Standard terms</text>
<line x1="204" y1="84" x2="236" y2="84" stroke="#0b5394" stroke-width="3"/><path d="M236 76 l12 8 l-12 8z" fill="#0b5394"/>
<rect x="250" y="36" width="200" height="96" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/><text x="262" y="58" font-family="Montserrat,sans-serif" font-weight="700">Intake form</text><text x="262" y="78" font-size="12">Buyer type and state</text><text x="262" y="94" font-size="12">Items and quantities</text><text x="262" y="110" font-size="12">Delivery, payment asks</text><text x="262" y="126" font-size="12">Deadline</text>
<line x1="454" y1="84" x2="486" y2="84" stroke="#0b5394" stroke-width="3"/><path d="M486 76 l12 8 l-12 8z" fill="#0b5394"/>
<rect x="500" y="36" width="220" height="96" rx="10" fill="#5b4bd6"/><text x="512" y="58" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Master prompt + AI</text><text x="512" y="78" fill="#fff" font-size="12">Drafts scope, wording,</text><text x="512" y="94" fill="#fff" font-size="12">terms and line items</text><text x="512" y="110" fill="#fff" font-size="12">(codes and quantities,</text><text x="512" y="126" fill="#fff" font-size="12">no prices)</text>
<line x1="610" y1="136" x2="610" y2="158" stroke="#0b5394" stroke-width="3"/><path d="M602 158 l8 12 l8 -12z" fill="#0b5394"/>
<rect x="500" y="174" width="220" height="62" rx="10" fill="#fff6e5" stroke="#f7a61b" stroke-width="2"/><text x="512" y="198" font-family="Montserrat,sans-serif" font-weight="700">Price sheet</text><text x="512" y="220" font-size="12">Rates, discounts, GST, totals</text>
<line x1="496" y1="205" x2="466" y2="205" stroke="#0b5394" stroke-width="3"/><path d="M466 197 l-12 8 l12 8z" fill="#0b5394"/>
<rect x="250" y="174" width="200" height="62" rx="10" fill="#fff" stroke="#1f9d6b" stroke-width="2"/><text x="262" y="198" font-family="Montserrat,sans-serif" font-weight="700">Owner check</text><text x="262" y="220" font-size="12">Numbers, dates, promises</text>
<line x1="246" y1="205" x2="216" y2="205" stroke="#0b5394" stroke-width="3"/><path d="M216 197 l-12 8 l12 8z" fill="#0b5394"/>
<rect x="0" y="174" width="200" height="62" rx="10" fill="#0b5394"/><text x="12" y="198" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Send</text><text x="12" y="220" fill="#fff" font-size="12">+ 4-step follow-up</text>
<text x="0" y="262" font-size="12" font-style="italic">AI writes the words. The sheet does the maths. You sign.</text>
</g></svg><figcaption>The AI never touches a price. It drafts language and selects items; the sheet calculates; a person approves.</figcaption></figure>
</section>

<section class="card" id="what-should-go-into-the-ai-s-reference-pack"><div class="pill">AI for Entrepreneurs</div><h2>What should go into the AI's reference pack?</h2>
<p><strong>Four documents: your catalogue, your price rules, three to five past proposals that won, and your standard terms.</strong> This is what turns a generic assistant into one that writes like your company. Without it, the model fills gaps with plausible inventions.</p>
<div class="tbl"><table>
<thead><tr><th scope="col">Document</th><th scope="col">What it contains</th><th scope="col">Format that works</th></tr></thead>
<tbody>
<tr><td>Catalogue</td><td>Item code, name, specification, unit, HSN or SAC code, GST rate, lead time</td><td>One sheet, one row per item; upload a copy with the price column deleted</td></tr>
<tr><td>Price rules</td><td>Discount bands by quantity and buyer type, minimum order, freight policy, quote validity. Prices themselves stay in the sheet.</td><td>Short text document, numbered rules</td></tr>
<tr><td>Past winning proposals</td><td>Three to five that won, with client names removed; one short note on why each won</td><td>PDF or Word</td></tr>
<tr><td>Standard terms</td><td>Payment, delivery, warranty, taxes, validity, jurisdiction, cancellation</td><td>Numbered clauses you never let AI reword</td></tr>
</tbody></table></div>
<div class="callout classroom"><div class="eyebrow">From our classrooms</div><p>Raja Banka, a director at Shree Consultants, puts it most simply: "AI doesn't know your industry. Your prompt has to." He told us his team's standardised Excel uploads (TDS and insurance formats) went from about 60 to 90 minutes to 5 to 10 minutes after they trained an AI workflow on their formats and on past error files, and that errors on those uploads have since dropped to zero (<a href="https://www.youtube.com/shorts/EouiOPke9LM" target="_blank" rel="noopener">his story</a>). That is his reported experience, not a promise, but the lesson carries straight over to quotations: feed the AI your formats and your past mistakes, and it stops repeating them.</p></div>
</section>

<section class="card" id="what-should-the-intake-form-capture"><div class="pill">AI for Entrepreneurs</div><h2>What should the intake form capture?</h2>
<p><strong>Everything the quotation depends on that is not already in your reference pack: who the buyer is, where they are, what they want, by when, and on what terms.</strong> A Google Form or a single sheet tab is enough. Fields: buyer name and type, billing state and GSTIN if available, items and quantities, delivery address and required date, payment terms requested, special specifications, the decision deadline, and the source of the enquiry.</p>
<p>Enquiries rarely arrive this neatly. Most come as a WhatsApp voice note or a two-line email. Let AI do the sorting first:</p>
<div class="prompt"><div class="eyebrow">Example prompt · Turn a messy enquiry into an intake form</div>Here is an enquiry we received on WhatsApp: [paste text or transcript]. Fill in our intake form fields: buyer name, buyer type (government, distributor, corporate, export, retail), billing state and GSTIN, items with quantities, delivery location and date, payment terms asked, special specifications, decision deadline. Write "MISSING" for anything not stated. Then draft a polite three-line reply asking only for the missing items.</div>
<p>The "MISSING" instruction is the important part. It stops the model from assuming a quantity or a state, and gives you a ready reply that makes you look organised. If most enquiries reach you on WhatsApp, an <a href="/aihelpcenter/ai-for-entrepreneurs/ai-whatsapp-customer-support-agent">AI customer support agent on WhatsApp</a> can ask these questions one at a time and drop the answers into your intake sheet.</p>
</section>

<section class="card" id="what-does-the-master-prompt-for-an-ai-proposal-generator-look-like"><div class="pill">AI for Entrepreneurs</div><h2>What does the master prompt for an AI proposal generator look like?</h2>
<p><strong>It is a fixed set of instructions saved in your Project or Gem that tells the AI its role, the sources it may use, the structure to follow, and the things it must never do.</strong> Write it once, improve it after every lost deal, and paste only the intake form each time.</p>
<div class="prompt"><div class="eyebrow">Example prompt · Master prompt for quotations and proposals</div>ROLE: You write quotations and proposals for [company], a [what you do] business in [city], selling to [buyer types].<br>SOURCES: Use only the attached catalogue, price rules, standard terms and past proposals. If something needed is not in them, write [CONFIRM: ...] instead of guessing.<br>STRUCTURE: (1) Cover note of 80 to 120 words that restates the buyer's need in their words. (2) Scope of supply. (3) Line items table with item code, description, HSN or SAC, unit and quantity; leave rate, discount, GST and amount columns as [FROM SHEET]. (4) Delivery schedule. (5) Commercial terms copied word for word from our standard terms. (6) Why us: three points drawn from the past proposals, only those relevant to this buyer. (7) Validity and next step.<br>TONE: Adjust to buyer type as per our tone rules. Plain English, short sentences, no superlatives.<br>NEVER: write or calculate any price, discount, tax or total; promise a delivery date shorter than catalogue lead time; change standard terms; mention other clients by name.<br>INPUT: [paste intake form]</div>
<p>Piyush Karnani, who now uses AI across marketing, operations and strategy, summed up why this matters: "Same AI. Better prompt. Completely different output." (<a href="https://www.youtube.com/shorts/G4oPRPuIk9Q" target="_blank" rel="noopener">his story</a>). For the general principles behind a prompt like this, see <a href="/aihelpcenter/genai-llm/prompt-engineering-basics">prompt engineering basics</a> and Anthropic's <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview" target="_blank" rel="noopener">prompt engineering guide</a>.</p>
</section>

<section class="card" id="how-do-you-handle-gst-line-items-and-terms"><div class="pill">AI for Entrepreneurs</div><h2>How do you handle GST line items and terms?</h2>
<p><strong>Quote each line with its HSN or SAC code and taxable value, show CGST plus SGST when the place of supply is in your state or IGST when it is in another state, and print the GST rate your CA has confirmed for that code.</strong> A quotation is not a tax invoice, but buyers' accounts teams compare the two. If the quotation's structure already matches the invoice particulars required under Rule 46 of the CGST Rules (<a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html" target="_blank" rel="noopener">CBIC</a>), the purchase order and invoice follow without disputes.</p>
<ul>
<li><strong>Place of supply decides the tax type.</strong> Same state as you: CGST and SGST. Different state: IGST. For goods that you deliver, the place of supply is usually where the delivery ends; for most services to a registered business, it is the buyer's registered location. Bill-to-ship-to orders have their own rule. Capture both the billing GSTIN and the delivery address, and let your CA set the logic in the sheet.</li>
<li><strong>Rates change.</strong> GST rates on many goods were revised with effect from 22 September 2025. Keep the rate in your catalogue sheet, review it with your CA, and never let a model recall it from memory.</li>
<li><strong>Exports are different.</strong> Export supplies are generally zero-rated, and whether you ship under a Letter of Undertaking or pay IGST and claim a refund is a decision for your CA, not a prompt.</li>
<li><strong>Terms stay fixed.</strong> Payment, freight, warranty and jurisdiction clauses go in word for word. AI may choose which clauses apply; it may not rewrite them.</li>
</ul>
</section>

<section class="card" id="how-do-you-stop-ai-getting-the-numbers-wrong"><div class="pill">AI for Entrepreneurs</div><h2>How do you stop AI getting the numbers wrong?</h2>
<p><strong>Do not ask it to produce numbers at all: the AI outputs item codes and quantities, and a spreadsheet looks up rates, applies discounts and computes GST and totals.</strong> Language models generate the most plausible next text. Researchers from OpenAI and Georgia Tech argue that training and evaluation reward confident guessing over admitting uncertainty (<a href="https://arxiv.org/abs/2509.04664" target="_blank" rel="noopener">Kalai et al., 2025</a>), which is exactly the wrong instinct for a price. More on that in <a href="/aihelpcenter/genai-llm/why-llms-hallucinate-and-how-to-reduce-it">why LLMs hallucinate</a>.</p>
<p>A simple quote sheet with a <code>Catalogue</code> tab (A item code, B description, C unit, D HSN or SAC, E list rate, F GST rate, G lead time) and a <code>Quote</code> tab handles it. Columns A and B on the Quote tab are pasted from the AI's line items; everything else is a formula:</p>
<div class="code"><div class="fname">Quote tab formulas (Excel or Google Sheets, row 2)</div><pre><code>A2  Item code            (pasted from AI draft)
B2  Quantity             (pasted from AI draft)
C2  List rate   =XLOOKUP(A2, Catalogue!A:A, Catalogue!E:E)
D2  HSN/SAC     =XLOOKUP(A2, Catalogue!A:A, Catalogue!D:D)
E2  Discount %  =IF(B2>=50, 8%, IF(B2>=10, 5%, 0%))
F2  Taxable     =ROUND(B2*C2*(1-E2), 2)
G2  GST rate    =XLOOKUP(A2, Catalogue!A:A, Catalogue!F:F)
H2  GST amount  =ROUND(F2*G2, 2)
I2  Line total  =F2+H2</code></pre></div>
<p>Replace the discount bands with your own rules. If an item code is wrong, <code>XLOOKUP</code> returns an error instead of a believable number, which is what you want. Then do a 60-second human check: totals, tax type, validity date, delivery promise, and the buyer's name spelled right.</p>
<div class="callout strong-opinion"><div class="eyebrow">Strong opinion</div><p>If your team cannot explain where a number on the quotation came from, the quotation does not go out. "The AI wrote it" is not an answer a buyer, an auditor or a GST officer will accept.</p></div>
</section>

<section class="card" id="how-should-tone-change-by-buyer-type"><div class="pill">AI for Entrepreneurs</div><h2>How should tone change by buyer type?</h2>
<p><strong>Match what the person reading it is judged on: compliance for government buyers, margin for distributors, business outcomes for corporates and certainty for export buyers.</strong></p>
<div class="tbl"><table>
<thead><tr><th scope="col">Buyer type</th><th scope="col">What they look for</th><th scope="col">Tone and structure</th><th scope="col">AI's job</th></tr></thead>
<tbody>
<tr><td>Government tender (<a href="https://gem.gov.in/" target="_blank" rel="noopener">GeM</a>, <a href="https://eprocure.gov.in/" target="_blank" rel="noopener">CPPP</a>, state portals)</td><td>Exact compliance with the tender document</td><td>Formal, clause-by-clause, no marketing language</td><td>Build a compliance matrix from the tender PDF; flag every document you must attach</td></tr>
<tr><td>Distributor or dealer</td><td>Margin, schemes, credit days, territory, minimum order</td><td>Direct, numbers-first, relationship tone</td><td>Lay out the margin structure and scheme terms clearly</td></tr>
<tr><td>Corporate buyer</td><td>Business case, references, vendor compliance</td><td>Professional, outcome-led, procurement-friendly</td><td>Translate features into the buyer's outcome; list vendor documents</td></tr>
<tr><td>Export buyer</td><td>Incoterms, currency, lead time, certifications</td><td>Plain international English, short sentences</td><td>State the <a href="https://iccwbo.org/business-solutions/incoterms-rules/" target="_blank" rel="noopener">Incoterms 2020</a> rule, port, currency and validity explicitly</td></tr>
</tbody></table></div>
<div class="prompt"><div class="eyebrow">Example prompt · Tender compliance matrix</div>Attached is a tender document. Extract every eligibility condition, technical specification and required document into a table: clause number, requirement, our response (Complies / Does not comply / [CONFIRM]), and the document we will attach. Do not summarise or skip clauses. List any clause you could not read clearly.</div>
</section>

<section class="card" id="what-does-a-full-ai-quotation-look-like-in-practice"><div class="pill">Worked example</div><h2>What does a full AI quotation look like in practice?</h2>
<p><strong>Here is one end to end: an industrial automation firm in Pune quoting control panels, installation and a maintenance contract to a manufacturer in Ahmedabad.</strong> The panels are delivered to Gujarat and the buyer is registered there, so the place of supply is outside Maharashtra and the quotation shows IGST. All figures below are illustrative; the 18% rate is used for the example only, so confirm your own HSN and SAC rates.</p>
<div class="prompt"><div class="eyebrow">Example prompt · The intake that went in</div>Buyer: plant head, mid-size packaging manufacturer, Ahmedabad (Gujarat), corporate. Need: 2 PLC control panels (model CP-200) for a new line, installation and commissioning, first-year maintenance. Delivery: within 6 weeks to Changodar plant. Payment asked: 30 days. Decision: by 20 Nov. Source: referral from existing client. [Then the master prompt above.]</div>
<div class="code"><div class="fname">Output skeleton the AI returned (abridged)</div><pre><code>QUOTATION  Ref: [auto]   Date: [today]   Valid until: [today + 30 days]
To: [Buyer name], Plant Head, [Company], Changodar, Ahmedabad, Gujarat

1. Cover note: You are adding a new packaging line and need two control
   panels installed, commissioned and maintained for the first year...
2. Scope of supply: 2 x CP-200 PLC panels; installation and commissioning
   at site; 12-month maintenance contract (4 preventive visits)
3. Line items: code | description | HSN/SAC | unit | qty | [FROM SHEET]
4. Delivery: [CONFIRM: catalogue lead time for CP-200 is 5 weeks]
5. Commercial terms: [standard clauses 1-9, unchanged]
6. Why us: similar panels for two packaging plants; local service team
7. Next step: purchase order and advance as per clause 2</code></pre></div>
<div class="tbl"><table>
<thead><tr><th scope="col">Line (from the sheet)</th><th scope="col">HSN/SAC</th><th scope="col">Qty</th><th scope="col">Taxable value</th></tr></thead>
<tbody>
<tr><td>CP-200 PLC control panel (list ₹1,85,000; no quantity discount below 10 units)</td><td>8537</td><td>2</td><td>₹3,70,000</td></tr>
<tr><td>Installation and commissioning</td><td>9987</td><td>1 lot</td><td>₹60,000</td></tr>
<tr><td>Annual maintenance contract, year one</td><td>9987</td><td>1</td><td>₹45,000</td></tr>
<tr><td><strong>Taxable total</strong></td><td></td><td></td><td><strong>₹4,75,000</strong></td></tr>
<tr><td>IGST at 18% (illustrative)</td><td></td><td></td><td>₹85,500</td></tr>
<tr><td><strong>Grand total</strong></td><td></td><td></td><td><strong>₹5,60,500</strong></td></tr>
</tbody></table></div>
<p>Notice the AI flagged the lead time with [CONFIRM] instead of promising the six weeks the buyer asked for. That single flag is worth more than the polished cover note.</p>
<figure class="diagram"><svg viewBox="0 0 720 220" role="img" aria-label="Illustrative stacked bar chart of minutes per quotation. Manual process: 30 minutes to read and clarify the enquiry, 45 to price and calculate, 90 to write, 30 to check, total 195 minutes. With the AI system: 10 to clarify, 10 to price in the sheet, 15 to write, 25 to check, total 60 minutes." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="13" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">Minutes per quotation (illustrative)</text>
<text x="0" y="68">Manual</text>
<rect x="150" y="48" width="72" height="30" fill="#1a98cb"/><rect x="222" y="48" width="108" height="30" fill="#f7a61b"/><rect x="330" y="48" width="216" height="30" fill="#5b4bd6"/><rect x="546" y="48" width="72" height="30" fill="#1f9d6b"/>
<text x="626" y="68" font-family="Montserrat,sans-serif" font-weight="600">195 min</text>
<text x="0" y="118">With AI system</text>
<rect x="150" y="98" width="24" height="30" fill="#1a98cb"/><rect x="174" y="98" width="24" height="30" fill="#f7a61b"/><rect x="198" y="98" width="36" height="30" fill="#5b4bd6"/><rect x="234" y="98" width="60" height="30" fill="#1f9d6b"/>
<text x="302" y="118" font-family="Montserrat,sans-serif" font-weight="600">60 min</text>
<rect x="0" y="152" width="14" height="14" fill="#1a98cb"/><text x="20" y="164" font-size="12">Read and clarify</text>
<rect x="150" y="152" width="14" height="14" fill="#f7a61b"/><text x="170" y="164" font-size="12">Price and calculate</text>
<rect x="310" y="152" width="14" height="14" fill="#5b4bd6"/><text x="330" y="164" font-size="12">Write</text>
<rect x="400" y="152" width="14" height="14" fill="#1f9d6b"/><text x="420" y="164" font-size="12">Human check</text>
<text x="0" y="200" font-size="12" font-style="italic">Illustrative estimate for one mid-size quotation; the check step barely shrinks, by design.</text>
</g></svg><figcaption>Illustrative: writing time collapses, calculation moves to the sheet, and the human check stays. Same-day quotations become normal.</figcaption></figure>
</section>

<section class="card" id="how-do-you-write-follow-up-emails-with-ai"><div class="pill">AI for Entrepreneurs</div><h2>How do you write follow-up emails with AI?</h2>
<p><strong>Draft a four-message sequence when you send the quotation, each adding something useful, and schedule them instead of relying on memory.</strong> When we review lost quotations with owners, silence costs more deals than price does. A sequence that sounds like you, not like a template, takes AI two minutes.</p>
<div class="prompt"><div class="eyebrow">Example prompt · Follow-up sequence</div>We sent the attached quotation to [buyer] on [date]. Write four short follow-ups in our brand voice, each under 90 words: Day 2, confirm receipt and offer a 15-minute call to walk through scope; Day 5, share one relevant point from our past proposals (a similar job, a delivery we met); Day 10, ask one specific question that helps them decide (for example, preferred installation week); Day 18, a polite close-the-loop note that keeps the door open. No pressure tactics, no fake deadlines. Give a WhatsApp version of each in two lines.</div>
<p>If the buyer replies with an objection, paste it in and ask for three ways to respond that protect your margin. Owners who want the whole chain automated, from enquiry to intake to draft to reminder, can connect it with the tools in our guide to <a href="/aihelpcenter/ai-for-entrepreneurs/no-code-ai-automation-for-small-business">no-code AI automation</a>.</p>
<div class="callout classroom"><div class="eyebrow">From our classrooms</div><p>A Pitch &amp; Proposal Generator, built exactly along these lines, is one of the five no-code tools participants make in Ivy Professional School's AI for Entrepreneurs program, for owners who want to <a href="/courses/ai-for-entrepreneurs-course">learn AI for business without coding</a>. When we review them in class, the first versions almost always let the model write prices. The fix is the same every time: move the numbers to the sheet.</p></div>
</section>

<section class="card concl" id="how-do-you-set-up-your-proposal-system-this-week"><div class="pill">Action checklist</div><h2>How do you set up your proposal system this week?</h2>
<p><strong>One afternoon for the reference pack, one hour for the prompt and sheet, then test it on your last three enquiries.</strong></p>
<div class="check"><ul>
<li>Export your catalogue to one sheet with item code, HSN or SAC, unit, list rate, GST rate and lead time; have your CA confirm the rates.</li>
<li>Write your price rules and standard terms as numbered points.</li>
<li>Pick three to five winning proposals, remove client names, and add one line on why each won.</li>
<li>Create a Project or Gem, upload the pack, and paste the master prompt.</li>
<li>Build the Quote tab with lookups and formulas; test it with a wrong item code to see it fail safely.</li>
<li>Re-run your last three real enquiries and compare the drafts with what you actually sent.</li>
<li>Save the follow-up sequence prompt and schedule the first four messages for your next quotation.</li>
</ul></div></section>

<section class="card" id="frequently-asked-questions"><div class="pill">FAQ</div><h2>Frequently asked questions</h2>
<h3>Can ChatGPT write a business proposal?</h3>
<p>Yes. ChatGPT, Claude and Gemini all write strong proposal drafts when they have your catalogue, terms and past winning proposals to work from. Without that reference material they produce generic text and may invent details. Keep prices and totals in a spreadsheet, and have a person check every number and promise before sending.</p>
<h3>Is it safe to let AI calculate prices and GST in a quotation?</h3>
<p>No. Language models can produce confident but wrong figures, including tax rates. Let the AI choose item codes and quantities, then let a spreadsheet look up rates, apply discounts and compute GST and totals. Confirm GST rates for each HSN or SAC code with your CA and store them in the sheet.</p>
<h3>What is the best AI proposal generator for a small business?</h3>
<p>For most small businesses, a general assistant such as ChatGPT, Claude or Gemini set up with a Project or Gem, plus a spreadsheet for prices, beats specialised software. It works with your existing Word and Excel formats. Specialised proposal tools make sense when several salespeople send many proposals a week.</p>
<h3>Should a quotation show CGST and SGST or IGST?</h3>
<p>It depends on the place of supply. If it falls in your own state, show CGST and SGST; if it falls in another state, show IGST. For delivered goods that is usually where delivery ends. Exports are generally zero-rated. Capture the billing GSTIN and delivery address, and let your sheet choose the tax type.</p>
<h3>Can AI help with government tenders on GeM?</h3>
<p>Yes, mainly by reading the tender document and building a clause-by-clause compliance matrix, listing required documents and drafting technical responses. It should never decide whether you comply; a person must check every clause. A missing certificate or undertaking can disqualify a bid however well the technical response is written.</p>
</section>

<section class="card" id="sources"><div class="pill">Sources</div><h2>Sources</h2><ul>
<li>CBIC. "Rule 46: Tax invoice," Central Goods and Services Tax Rules, 2017. <a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html" target="_blank" rel="noopener">https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html</a></li>
<li>Government e-Marketplace (GeM). <a href="https://gem.gov.in/" target="_blank" rel="noopener">https://gem.gov.in/</a></li>
<li>Central Public Procurement Portal (CPPP). <a href="https://eprocure.gov.in/" target="_blank" rel="noopener">https://eprocure.gov.in/</a></li>
<li>International Chamber of Commerce. "Incoterms rules." <a href="https://iccwbo.org/business-solutions/incoterms-rules/" target="_blank" rel="noopener">https://iccwbo.org/business-solutions/incoterms-rules/</a></li>
<li>Kalai, A. T., Nachum, O., Vempala, S. S. and Zhang, E. "Why Language Models Hallucinate." 2025. <a href="https://arxiv.org/abs/2509.04664" target="_blank" rel="noopener">https://arxiv.org/abs/2509.04664</a></li>
<li>Anthropic. "Prompt engineering overview." <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview" target="_blank" rel="noopener">https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview</a></li>
<li>OpenAI. "Prompt engineering." <a href="https://developers.openai.com/api/docs/guides/prompt-engineering" target="_blank" rel="noopener">https://developers.openai.com/api/docs/guides/prompt-engineering</a></li>
</ul></section>

<section class="card" id="related-articles"><div class="pill">Keep reading</div><h2>Related articles</h2><ul>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/chatgpt-vs-claude-vs-gemini-for-business-owners">ChatGPT vs Claude vs Gemini: which AI should a business owner use?</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/ai-whatsapp-customer-support-agent">How to set up an AI customer support agent on WhatsApp</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/ai-for-small-business-owners">AI for entrepreneurs and small business owners in India</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/ai-marketing-for-small-business">AI marketing for small businesses: photos, reels, ads and AI search</a></li>
<li><a href="/aihelpcenter/ai-strategy-pm/how-to-use-claude-in-excel-for-data-analytics">How to use Claude in Excel for data analytics</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/no-code-ai-automation-for-small-business">No-code AI automation for small businesses: workflows to build this week</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/ai-sales-analysis-and-forecasting-for-small-business">AI sales forecasting for small business: analyse sales data and forecast demand</a></li>
</ul>
<p>More in <a href="/aihelpcenter/ai-for-entrepreneurs">AI for Entrepreneurs</a>.</p>
<div class="cta"><p><strong>Build your own Pitch &amp; Proposal Generator in the program, on your own catalogue and terms.</strong> In Ivy Professional School's 20-hour AI for Entrepreneurs program, live on Mon, Wed and Fri evenings (7:00 to 8:30 PM, online or classroom) with no technical background needed, you build working no-code tools for proposals, sales analysis, marketing and customer handling, get 1:1 doubt clearing, and leave with a 90-day AI action roadmap for your business.</p>
<a class="btn" href="/courses/ai-for-entrepreneurs-course">Build your Pitch &amp; Proposal Generator in AI for Entrepreneurs</a><a class="btn alt" href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">Take the free PrepAI Diagnose</a>
<p>Questions about the program: WhatsApp +91 97484 41111. Or call +91 7676882222, or join a free <a href="/bootcamp">live AI bootcamp</a>.</p></div></section>
</main>
<aside><div class="stick"><nav class="box" aria-label="Article roadmap"><div class="lbl">ROADMAP</div><a href="#summary">Summary</a><a href="#what-is-an-ai-proposal-and-quotation-generator">What is an AI proposal and quotation generator?</a><a href="#what-should-go-into-the-ai-s-reference-pack">What should go into the AI's reference pack?</a><a href="#what-should-the-intake-form-capture">What should the intake form capture?</a><a href="#what-does-the-master-prompt-for-an-ai-proposal-generator-look-like">What does the master prompt for an AI proposal generator look like?</a><a href="#how-do-you-handle-gst-line-items-and-terms">How do you handle GST line items and terms?</a><a href="#how-do-you-stop-ai-getting-the-numbers-wrong">How do you stop AI getting the numbers wrong?</a><a href="#how-should-tone-change-by-buyer-type">How should tone change by buyer type?</a><a href="#what-does-a-full-ai-quotation-look-like-in-practice">What does a full AI quotation look like in practice?</a><a href="#how-do-you-write-follow-up-emails-with-ai">How do you write follow-up emails with AI?</a><a href="#how-do-you-set-up-your-proposal-system-this-week">How do you set up your proposal system this week?</a><a href="#frequently-asked-questions">Frequently asked questions</a><a href="#sources">Sources</a></nav><div class="box author"><div class="lbl">WRITTEN BY</div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a><p>Founder · AI/ML Leader</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer" aria-label="Prateek Agrawal on LinkedIn">${linkedinIcon}</a></div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a><p>Co-founder · Data/AI Consultant</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer" aria-label="Eeshani Agrawal on LinkedIn">${linkedinIcon}</a></div></div></div></aside>
</div>
`;
