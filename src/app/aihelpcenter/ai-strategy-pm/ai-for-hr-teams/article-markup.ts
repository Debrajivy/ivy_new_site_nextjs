// Article body for /aihelpcenter/ai-strategy-pm/ai-for-hr-teams. Styles: article.module.css.
const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

export const articleMarkup = `
<div class="crumb"><a href="/aihelpcenter">AI Help Center</a> › <a href="/aihelpcenter/ai-strategy-pm">AI Strategy (PM)</a> › <b>AI for HR Teams</b></div>
<header class="hero"><div class="hero-in"><div>
<div class="pill">AI Strategy (PM) · Team Playbook</div>
<h1>AI for HR Teams: Hiring, Policies and People Analytics Without the Risk</h1>
<p class="sub">Where AI genuinely helps HR, where it creates fairness and legal risk, what the DPDP Act means for employee data, and a 30-day plan to start safely.</p>
<div class="meta"><span class="byline"><img class="byline-avatar" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><img class="byline-avatar" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/>By <a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a> &amp; <a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a></span><span>14 min read</span><span>Published 8 Nov 2026</span><span>Last reviewed 8 Nov 2026</span></div></div>
<div class="hcard"><div class="top">Quick insight</div><div class="in"><p><strong>In HR, AI should touch documents freely and decisions about people never.</strong> Drafting a JD or answering "how many casual leaves do I get?" is low risk. Ranking candidates, rating performance or flagging individuals as flight risks is where fairness and the law come in.</p></div></div></div></header>

<div class="wrap"><main>
<p class="answer">AI for HR teams means using generative AI to draft job descriptions and interview kits, answer employee policy questions from approved documents, support onboarding and learning, and analyse aggregated people data such as attrition. AI drafts and summarises; HR professionals make every decision about individuals, protect employee data under the DPDP Act, 2023 and check outputs for bias.</p>

<section class="summary" id="summary"><h2>Summary: the short version</h2><ul>
<li>Low-risk HR uses include JDs, interview question banks, policy Q&amp;A from approved documents, onboarding content, communications and learning paths.</li>
<li>CV screening is the riskiest common use: AI can extract and structure candidate information, but people decide who moves forward, against criteria set in advance.</li>
<li>An HR policy bot should answer only from an approved policy library, cite the clause and hand grievances, POSH and medical questions to a person.</li>
<li>Attrition analytics works at the level of teams, tenure bands and locations; individual "flight risk" scores create fairness and trust problems.</li>
<li>Employee and candidate data is personal data under the DPDP Act, 2023: use approved tools, share minimum fields, and keep purpose and security in order.</li>
</ul></section>

<section class="card" id="where-can-hr-teams-use-ai-safely"><div class="pill">AI Strategy (PM)</div><h2>Where can HR teams use AI safely?</h2>
<p><strong>HR can use AI safely wherever the output is a document or an aggregate insight that a person reviews, and must be most careful wherever the output shapes a decision about a specific individual.</strong></p>
<div class="tbl"><table>
<thead><tr><th scope="col">Use case</th><th scope="col">What AI does</th><th scope="col">Risk</th><th scope="col">Human role</th></tr></thead>
<tbody>
<tr><td>JDs and interview kits</td><td>Drafts from a role brief; structured questions and rubrics</td><td>Low</td><td>Hiring manager approves</td></tr>
<tr><td>Onboarding and learning paths</td><td>30-60-90 plans, FAQs, course sequences</td><td>Low</td><td>Manager and L&amp;D personalise</td></tr>
<tr><td>Policy Q&amp;A bot</td><td>Answers from approved policy documents</td><td>Medium</td><td>HR owns content and escalations</td></tr>
<tr><td>Exit and survey analysis</td><td>Themes from free-text comments</td><td>Medium</td><td>Anonymise first; HR interprets</td></tr>
<tr><td>Attrition analytics</td><td>Explains patterns in aggregated data</td><td>Medium</td><td>Leaders decide actions</td></tr>
<tr><td>CV screening</td><td>Extracts skills and experience into a sheet</td><td>High</td><td>Recruiters decide shortlists</td></tr>
<tr><td>Performance ratings</td><td>Should not rate people</td><td>High</td><td>Managers rate</td></tr>
</tbody></table></div>
<p>Microsoft says that in certain Copilot scenarios it restricts models from making inferences or evaluations about an employee's performance, attitude, emotional state or personal characteristics from workplace communications (<a href="https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy" target="_blank" rel="noopener">Microsoft Learn</a>).</p>
</section>

<section class="card" id="how-can-ai-help-with-job-descriptions-interview-kits-and-learning-paths"><div class="pill">Talent workflows</div><h2>How can AI help with job descriptions, interview kits and learning paths?</h2>
<p><strong>AI turns a hiring manager's rough notes into a clear JD, a structured interview kit and a learning plan in minutes.</strong> Give it the role's real first-year outcomes rather than a bare title.</p>
<div class="prompt"><div class="eyebrow">Prompt · Job description</div>Write a JD for [role] in [city] from the hiring manager's notes below: purpose, first-year outcomes, responsibilities, up to five must-have skills, good-to-haves, and what we offer. Avoid gendered language, age limits and requirements not linked to outcomes, and flag any requirement in the notes that could exclude good candidates without a job reason.</div>
<div class="prompt"><div class="eyebrow">Prompt · Structured interview kit</div>For the attached JD, build a kit for four competencies: two behavioural questions and one situational question set in an Indian workplace per competency, what strong, average and weak answers sound like, and a 1-4 rating scale. Every candidate gets the same questions.</div>
<div class="prompt"><div class="eyebrow">Prompt · Learning path</div>Using the attached skills matrix and our LMS course list, propose a 90-day path for someone moving from [current role] into [role]: weekly sequence, maximum 3 hours a week, the skill each course builds, one on-the-job task per month, and gaps no course covers.</div>
<p>Employer-branding posts and careers-page copy follow the same voice-guide and claims-check method described in our <a href="/aihelpcenter/ai-strategy-pm/ai-for-marketing-teams">AI for marketing teams playbook</a>.</p>
</section>

<section class="card" id="can-ai-screen-cvs-fairly"><div class="pill">Hiring risk</div><h2>Can AI screen CVs fairly?</h2>
<p><strong>Not on its own: AI can extract and organise CV information, but letting it rank or reject candidates risks repeating historical bias, so people must make shortlist decisions.</strong> In 2018 Reuters reported that Amazon dropped an experimental recruiting engine after it learned to penalise CVs containing the word "women's", having trained on a decade of mostly male applications (<a href="https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G" target="_blank" rel="noopener">Reuters</a>).</p>
<p>Language models can favour certain colleges or writing styles and be swayed by text planted in a CV. In India, name, location, college tier or a career break can carry gender, caste, regional or disability signals without anyone intending it.</p>
<ol class="steps">
<li><strong>Criteria first.</strong> The hiring manager writes must-haves before any CV is read.</li>
<li><strong>Extract, do not judge.</strong> AI fills a sheet: experience, skills, certifications, notice period, with page references.</li>
<li><strong>Hide the irrelevant.</strong> Remove photo, age and marital status from the screening view.</li>
<li><strong>People decide</strong> and record the reason for each rejection.</li>
<li><strong>Check outcomes</strong> quarterly across groups you can lawfully monitor.</li>
</ol>
<div class="callout strong-opinion"><div class="eyebrow">Strong opinion</div><p>Do not buy a tool that gives candidates an AI "fit score" unless the vendor shows bias testing on candidates like yours and you can explain any score to a rejected candidate. The <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener">NIST AI Risk Management Framework</a> lists the questions to ask.</p></div>
</section>

<section class="card" id="how-do-you-build-an-hr-policy-bot-or-onboarding-assistant"><div class="pill">Policy bot</div><h2>How do you build an HR policy bot or onboarding assistant?</h2>
<p><strong>Build it on retrieval: the assistant searches an approved library of current policies, answers only from what it finds, cites the clause and hands sensitive questions to a person.</strong> This is RAG, explained in our guide to <a href="/aihelpcenter/genai-llm/rag-explained-how-to-make-ai-answer-from-your-data">making AI answer from your data</a>. In a Microsoft 365 company, a Copilot Studio agent on a SharePoint policy folder is the usual start; an onboarding assistant is the same design with a joining library.</p>
<figure class="diagram"><svg viewBox="0 0 720 280" role="img" aria-label="HR policy bot design. An employee asks a question in Teams. The HR assistant agent searches the approved policy library on SharePoint, which holds leave, travel and reimbursement, PF and gratuity FAQs, code of conduct, holiday list and onboarding guide. It answers with a citation to the clause. Grievances, POSH, medical issues, pay disputes and exits are routed to an HR business partner. A monthly log review by the HR owner checks wrong answers and gaps." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="12" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">An HR policy bot that stays inside its lane</text>
<rect x="0" y="70" width="140" height="64" rx="8" fill="#fff" stroke="#0b5394" stroke-width="2"/><text x="70" y="97" text-anchor="middle" font-weight="600">Employee</text><text x="70" y="116" text-anchor="middle" font-size="11">asks in Teams</text>
<path d="M144 102 h30" stroke="#0b5394" stroke-width="2.5"/><path d="M174 95 l10 7 l-10 7z" fill="#0b5394"/>
<rect x="188" y="62" width="170" height="80" rx="10" fill="#0b5394"/><text x="273" y="92" text-anchor="middle" fill="#fff" font-weight="600">HR assistant agent</text><text x="273" y="111" text-anchor="middle" fill="#fff" font-size="11">answers from library</text><text x="273" y="126" text-anchor="middle" fill="#fff" font-size="11">and cites the clause</text>
<path d="M362 84 h40" stroke="#1a98cb" stroke-width="2.5"/><path d="M402 77 l10 7 l-10 7z" fill="#1a98cb"/>
<rect x="416" y="34" width="304" height="96" rx="10" fill="#eef7fc" stroke="#1a98cb" stroke-width="2"/><text x="430" y="56" font-weight="600">Approved policy library (SharePoint)</text>
<text x="430" y="78" font-size="11.5">Leave and attendance</text><text x="430" y="96" font-size="11.5">Travel and expenses</text><text x="430" y="114" font-size="11.5">PF and gratuity FAQs</text><text x="600" y="78" font-size="11.5">Code of conduct</text><text x="600" y="96" font-size="11.5">Holiday list</text><text x="600" y="114" font-size="11.5">Onboarding guide</text>
<path d="M362 124 h40" stroke="#d64545" stroke-width="2.5"/><path d="M402 117 l10 7 l-10 7z" fill="#d64545"/>
<rect x="416" y="146" width="304" height="62" rx="10" fill="#fdeeee" stroke="#d64545" stroke-width="2"/><text x="430" y="168" font-weight="600">Route to HR business partner</text><text x="430" y="188" font-size="11.5">Grievance, POSH, medical, pay, exits</text>
<path d="M273 146 v62" stroke="#f7a61b" stroke-width="2.5"/><path d="M266 206 l7 10 l7 -10z" fill="#f7a61b"/>
<rect x="120" y="220" width="306" height="40" rx="8" fill="#fff6e5" stroke="#f7a61b" stroke-width="2"/><text x="273" y="245" text-anchor="middle" font-weight="600">Monthly log review by HR owner</text>
<text x="0" y="276" font-size="11.5" font-style="italic">Wrong answers become policy fixes, not prompt tweaks.</text>
</g></svg><figcaption>The bot's quality depends on the library more than the model. Two versions of the leave policy in one folder means it will eventually quote the wrong one.</figcaption></figure>
<p>Three rules make or break these bots: remove outdated policies before launch; instruct the bot to say "I could not find this in our policies; please contact HR" rather than guess; and list the topics it must never answer, with the right contact for each.</p>
</section>

<section class="card" id="what-can-ai-tell-you-about-attrition"><div class="pill">People analytics</div><h2>What can AI tell you about attrition?</h2>
<p><strong>AI can help HR see where and when people leave, by tenure, team, location or pay band, and summarise exit comments, working on aggregated or pseudonymised data to guide group-level action rather than label individuals.</strong></p>
<figure class="diagram"><svg viewBox="0 0 720 290" role="img" aria-label="Illustrative chart of annualised attrition by tenure band: 0 to 6 months 32 percent, 6 to 12 months 24 percent, 1 to 2 years 18 percent, 2 to 5 years 11 percent, over 5 years 6 percent. Worked example, not real data." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="12" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">Annualised attrition by tenure band (illustrative)</text>
<line x1="60" y1="240" x2="710" y2="240" stroke="#9aa7b3"/>
<line x1="60" y1="190" x2="710" y2="190" stroke="#e3eaf1"/><line x1="60" y1="140" x2="710" y2="140" stroke="#e3eaf1"/><line x1="60" y1="90" x2="710" y2="90" stroke="#e3eaf1"/>
<text x="50" y="244" text-anchor="end" font-size="11">0%</text><text x="50" y="194" text-anchor="end" font-size="11">10%</text><text x="50" y="144" text-anchor="end" font-size="11">20%</text><text x="50" y="94" text-anchor="end" font-size="11">30%</text>
<rect x="90" y="80" width="90" height="160" rx="4" fill="#d64545"/><text x="135" y="72" text-anchor="middle" font-weight="600">32%</text><text x="135" y="258" text-anchor="middle" font-size="11.5">0-6 months</text>
<rect x="220" y="120" width="90" height="120" rx="4" fill="#f7a61b"/><text x="265" y="112" text-anchor="middle" font-weight="600">24%</text><text x="265" y="258" text-anchor="middle" font-size="11.5">6-12 months</text>
<rect x="350" y="150" width="90" height="90" rx="4" fill="#1a98cb"/><text x="395" y="142" text-anchor="middle" font-weight="600">18%</text><text x="395" y="258" text-anchor="middle" font-size="11.5">1-2 years</text>
<rect x="480" y="185" width="90" height="55" rx="4" fill="#0b5394"/><text x="525" y="177" text-anchor="middle" font-weight="600">11%</text><text x="525" y="258" text-anchor="middle" font-size="11.5">2-5 years</text>
<rect x="610" y="210" width="90" height="30" rx="4" fill="#1f9d6b"/><text x="655" y="202" text-anchor="middle" font-weight="600">6%</text><text x="655" y="258" text-anchor="middle" font-size="11.5">5+ years</text>
<text x="0" y="284" font-size="11" font-style="italic">Worked example with assumed figures, not real company data.</text>
</g></svg><figcaption>Here, first-year attrition dominates, which points at hiring fit and onboarding before pay or long-term careers.</figcaption></figure>
<div class="prompt"><div class="eyebrow">Prompt · Attrition and exit themes</div>Attached: a pseudonymised HR extract (department, location, grade, tenure band, manager code, exit flag, exit reason) with attrition rates already calculated, and 140 anonymised exit comments. Describe the three strongest patterns, flag groups under 20 people as too small to interpret, group the comments into themes with counts, and separate reasons managers can influence from those they cannot. Do not identify or speculate about individuals.</div>
<p>We are wary of individual flight-risk scores. They become self-fulfilling: someone flagged "likely to leave" is passed over and then leaves. Use the analysis to fix onboarding instead.</p>
</section>

<section class="card" id="what-does-the-dpdp-act-mean-for-hr-teams-using-ai"><div class="pill">DPDP Act</div><h2>What does the DPDP Act mean for HR teams using AI?</h2>
<p><strong>The Digital Personal Data Protection Act, 2023 treats employee and candidate information as personal data, so HR must process it for clear purposes, keep it secure and use AI vendors only under proper contracts.</strong> This is a practical summary, not legal advice; the official texts are on <a href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noopener">MeitY's data protection page</a>.</p>
<ul>
<li><strong>Employment purposes.</strong> Section 7(i) treats processing for employment purposes as a legitimate use that needs no separate consent. Commentators stress it is not blanket permission, and its reach to job applicants is debated; some read a CV a candidate sends you as data shared voluntarily under section 7(a) instead.</li>
<li><strong>Purpose limitation.</strong> Payroll data is not automatically free for an attrition experiment.</li>
<li><strong>Processors.</strong> An AI vendor handling employee data acts for you; your company stays responsible, so contract, location and retention terms matter.</li>
<li><strong>Timeline.</strong> The DPDP Rules were notified on 13 November 2025. Most of the Act's duties, including notices, security safeguards and breach reporting, apply from 13 May 2027. Use the time to fix HR data practices.</li>
</ul>
<div class="callout warning"><div class="eyebrow">Warning</div><p>The most common HR leak we see is a free consumer AI account: 50 CVs uploaded to compare, or a salary sheet pasted for a quick chart. Block it with a clear policy and an approved alternative. Our <a href="/aihelpcenter/ai-for-entrepreneurs/ai-for-small-business-owners#what-are-the-risks-of-ai-for-entrepreneurs-and-small-businesses">guide to AI data risks</a> explains what a one-page usage policy should say.</p></div>
</section>

<section class="card" id="what-should-hr-never-hand-to-ai"><div class="pill">Honest limits</div><h2>What should HR never hand to AI?</h2>
<p><strong>Never let AI make, or effectively make, decisions on hiring, firing, discipline, pay or promotion, and never put sensitive employee data into unapproved tools.</strong></p>
<div class="tbl"><table>
<thead><tr><th scope="col">Never hand to AI</th><th scope="col">What AI can do instead</th></tr></thead>
<tbody>
<tr><td>Final hiring or rejection decisions</td><td>Extract CV facts into a structured sheet</td></tr>
<tr><td>Terminations and disciplinary findings</td><td>Summarise documents for the inquiry officer</td></tr>
<tr><td>POSH complaint details</td><td>Draft generic awareness content</td></tr>
<tr><td>Medical and health information</td><td>Nothing; keep it out of AI workflows</td></tr>
<tr><td>Individual performance ratings</td><td>Help structure feedback the manager writes</td></tr>
<tr><td>Aadhaar, PAN, bank details, named salaries</td><td>Work on masked or aggregated data in approved tools</td></tr>
</tbody></table></div>
</section>

<section class="card" id="what-does-an-hr-policy-bot-pilot-look-like-in-practice"><div class="pill">Worked example</div><h2>What does an HR policy bot pilot look like in practice?</h2>
<p><strong>A narrow, supervised launch on one set of policies, with every answer logged and reviewed for the first month.</strong> A worked example with illustrative numbers: a pharmaceutical manufacturer with about 1,200 employees across a plant near Ahmedabad and a Mumbai head office gets around 400 routine policy questions a month, mostly on leave, reimbursement, PF and shift allowances.</p>
<p>HR first cuts the policy folder from 31 documents to 14 current ones. The Copilot agent uses that folder alone, with citation instructions and eight escalation topics, is tested on 50 past questions, and launches to plant supervisors first. Weekly log reviews trace most wrong answers to vague policy lines, which get rewritten. At day 30 the team checks mailbox volume and accuracy on 100 sampled answers before going company-wide.</p>
<div class="callout classroom"><div class="eyebrow">From our classrooms</div><p>In Ivy's AI for HR workshops, the most valuable hour is often spent reading policies the way a bot would. The contradictions teams find are worth fixing even if the bot never launches.</p></div>
<p>Ivy Professional School runs this as an <a href="/enterprise/ai-for-hr-team">AI training programme for HR teams</a>: an 8-hour core workshop in which participant screening sets the case mix for each HR role, from talent acquisition and HR business partners to payroll and L&amp;D. Exercises use fictional or sanitised data, recruitment, appraisal and separation decisions stay with authorised people, and teams leave with an HR prompt library, Copilot agents ready to configure on approved Microsoft 365 sources and a 30-day action plan.</p>
</section>

<section class="card" id="how-do-you-roll-out-ai-in-hr-in-30-days"><div class="pill">30-day plan</div><h2>How do you roll out AI in HR in 30 days?</h2>
<p><strong>Start with low-risk document work, pilot one policy bot, and set data rules before anyone touches candidate or employee records.</strong></p>
<ol class="steps">
<li><strong>Days 1-7.</strong> Confirm approved tools, publish a "what HR data goes where" rule, record current time on JDs and queries.</li>
<li><strong>Days 8-14.</strong> Share the prompt library for JDs, interview kits and learning paths; use it on live work.</li>
<li><strong>Days 15-24.</strong> Clean the policy library, build and test the bot, launch to one site.</li>
<li><strong>Days 25-30.</strong> Review time saved, accuracy and escalations; choose the next use case.</li>
</ol>
<p>Keep CV screening and attrition prediction for later, after legal review and bias testing.</p>
</section>

<section class="card concl" id="what-should-an-hr-head-do-this-week"><div class="pill">Action checklist</div><h2>What should an HR head do this week?</h2>
<p><strong>Set the data rules, start with documents, keep decisions human.</strong></p>
<div class="check"><ul>
<li>Publish a short rule on which HR data may go into which approved AI tools.</li>
<li>Stop CV, salary and employee-file uploads to personal AI accounts.</li>
<li>Give the team the JD, interview kit and learning path prompts.</li>
<li>Audit the policy folder for outdated and conflicting documents.</li>
<li>Agree that shortlists, ratings and exits are always decided and documented by people.</li>
<li>Ask legal to review employee and candidate DPDP notices, including AI use.</li>
</ul></div></section>

<section class="card" id="frequently-asked-questions"><div class="pill">FAQ</div><h2>Frequently asked questions</h2>
<h3>Is it legal to use AI in hiring in India?</h3><p>Using AI to support hiring is not banned in India, but candidate data is personal data under the DPDP Act, 2023, and unfair or discriminatory outcomes can create legal and reputational risk. Use approved tools, tell candidates how their data is used, keep humans making decisions and test for bias.</p>
<h3>Can ChatGPT screen resumes?</h3><p>It can read resumes and extract skills, experience and notice periods into a table, but it should not decide who is shortlisted. Models can reflect bias and can be misled by text inside a CV. Use an approved enterprise plan, set criteria before screening, and let recruiters make and record every shortlist decision.</p>
<h3>Does the DPDP Act apply to employee data?</h3><p>Yes. Employee and candidate information is personal data, and the employer is the data fiduciary. Section 7(i) allows certain processing for employment purposes without consent, but employers still need clear purposes, reasonable security safeguards, breach reporting and proper contracts with vendors, including AI providers that process HR data. Most of these duties apply from 13 May 2027.</p>
<h3>Can AI predict which employees will quit?</h3><p>Models can estimate attrition risk from patterns in HR data, but individual predictions are often unreliable and can damage trust if misused. Most companies get more value from group-level analysis by tenure, team, location and manager, followed by specific fixes such as better onboarding or manager coaching.</p>
<h3>Is it safe to upload employee data to Copilot or ChatGPT?</h3><p>Only to tools your company has approved for that data, under enterprise terms that exclude training on your inputs. Even then, share the minimum fields needed, mask names and identifiers where possible, and never upload medical details, POSH case files or identity documents. Personal consumer accounts should never hold employee data.</p>
<h3>How do we train our HR team to use AI?</h3><p>Train by role and by risk. Good HR AI training starts with responsible use and data rules, gives recruiters, HR business partners, payroll and L&amp;D their own exercises on fictional or sanitised data, builds human review into every people decision, and ends with a 30-day plan. Ivy's AI for HR workshop is built this way as an 8-hour core programme.</p>
</section>

<section class="card" id="sources"><div class="pill">Sources</div><h2>Sources</h2><ul>
<li>Ministry of Electronics and Information Technology. "Data Protection Framework" (DPDP Act, 2023 and Rules). <a href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noopener">https://www.meity.gov.in/data-protection-framework</a></li>
<li>National Institute of Standards and Technology. "AI Risk Management Framework." 2023. <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener">https://www.nist.gov/itl/ai-risk-management-framework</a></li>
<li>Dastin, J. "Amazon scraps secret AI recruiting tool that showed bias against women." Reuters, 2018. <a href="https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G" target="_blank" rel="noopener">https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G</a></li>
<li>Microsoft Learn. "Data, Privacy, and Security for Microsoft Copilot." <a href="https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy" target="_blank" rel="noopener">https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy</a></li>
<li>Microsoft Learn. "Microsoft Copilot Studio documentation." <a href="https://learn.microsoft.com/en-us/microsoft-copilot-studio/" target="_blank" rel="noopener">https://learn.microsoft.com/en-us/microsoft-copilot-studio/</a></li>
</ul></section>

<section class="card" id="related-articles"><div class="pill">Keep reading</div><h2>Related articles</h2><ul>
<li><a href="/aihelpcenter/genai-llm/rag-explained-how-to-make-ai-answer-from-your-data">RAG explained: how to make AI answer from your data</a></li>
<li><a href="/aihelpcenter/genai-llm/why-llms-hallucinate-and-how-to-reduce-it">Why LLMs hallucinate and how to reduce it</a></li>
<li><a href="/aihelpcenter/genai-llm/prompt-engineering-basics">Prompt engineering basics</a></li>
<li><a href="/aihelpcenter/ai-strategy-pm/low-code-ai-workflow-automation-tools-2026">Low-code AI workflow automation tools for 2026</a></li>
</ul>
<p>Other team playbooks: <a href="/aihelpcenter/ai-strategy-pm/ai-for-finance-teams">AI for finance teams</a> (maker-checker controls) · <a href="/aihelpcenter/ai-strategy-pm/ai-for-marketing-teams">AI for marketing teams</a>. For sales teams, see the <a href="/enterprise/ai-for-sales">AI for Sales workshop</a>. More in <a href="/aihelpcenter/ai-strategy-pm">AI Strategy (PM)</a>.</p>
<div class="cta"><p><strong>Bring this workshop to your HR team.</strong> Ivy's AI for HR programme is an 8-hour core workshop on responsible use, prompting for HR, Microsoft 365 Copilot, AI-assisted recruitment, HR analytics and payroll validation, L&amp;D and engagement, with human review on every people decision and a 30-day HR AI action plan.</p>
<a class="btn" href="/enterprise/ai-for-hr-team">See the AI for HR workshop</a><a class="btn alt" href="/contact-us">Talk to us about your HR team</a>
<p>Training several functions? See all <a href="/enterprise">corporate AI training programmes</a>, take the free <a href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">PrepAI Diagnose</a>, WhatsApp or call +91 7676882222, or join a free <a href="/bootcamp">live AI bootcamp</a>.</p></div></section>
</main>
<aside><div class="stick"><nav class="box" aria-label="Article roadmap"><div class="lbl">ROADMAP</div><a href="#summary">Summary</a><a href="#where-can-hr-teams-use-ai-safely">Where can HR teams use AI safely?</a><a href="#how-can-ai-help-with-job-descriptions-interview-kits-and-learning-paths">How can AI help with JDs, interview kits and learning paths?</a><a href="#can-ai-screen-cvs-fairly">Can AI screen CVs fairly?</a><a href="#how-do-you-build-an-hr-policy-bot-or-onboarding-assistant">How do you build an HR policy bot or onboarding assistant?</a><a href="#what-can-ai-tell-you-about-attrition">What can AI tell you about attrition?</a><a href="#what-does-the-dpdp-act-mean-for-hr-teams-using-ai">What does the DPDP Act mean for HR teams using AI?</a><a href="#what-should-hr-never-hand-to-ai">What should HR never hand to AI?</a><a href="#what-does-an-hr-policy-bot-pilot-look-like-in-practice">What does an HR policy bot pilot look like in practice?</a><a href="#how-do-you-roll-out-ai-in-hr-in-30-days">How do you roll out AI in HR in 30 days?</a><a href="#what-should-an-hr-head-do-this-week">What should an HR head do this week?</a><a href="#frequently-asked-questions">Frequently asked questions</a><a href="#sources">Sources</a><a href="#related-articles">Related articles</a></nav><div class="box author"><div class="lbl">WRITTEN BY</div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a><p>Founder · AI/ML Leader</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer" aria-label="Prateek Agrawal on LinkedIn">${linkedinIcon}</a></div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a><p>Co-founder · Data/AI Consultant</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer" aria-label="Eeshani Agrawal on LinkedIn">${linkedinIcon}</a></div></div></div></aside>
</div>
`;
