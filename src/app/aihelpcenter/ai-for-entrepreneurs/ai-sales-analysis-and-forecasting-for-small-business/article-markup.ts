// Article body for /aihelpcenter/ai-for-entrepreneurs/ai-sales-analysis-and-forecasting-for-small-business. Styles: article.module.css.
const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

export const articleMarkup = `
<div class="crumb"><a href="/aihelpcenter">AI Help Center</a> › <a href="/aihelpcenter/ai-for-entrepreneurs">AI for Entrepreneurs</a> › <b>AI Sales Analysis and Forecasting</b></div>
<header class="hero"><div class="hero-in"><div>
<div class="pill">AI for Entrepreneurs · Beginner Guide</div>
<h1>AI Sales Forecasting for Small Business: How to Analyse Sales Data and Forecast Demand</h1>
<p class="sub">Get clean sales data out of Tally, Zoho or Shopify, ask an AI assistant the eight questions that matter, build a forecast you can explain to your banker, and check every number before you act on it.</p>
<div class="meta"><span class="byline"><img class="byline-avatar" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><img class="byline-avatar" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/>By <a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a> &amp; <a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a></span><span>14 min read</span><span>Published 23 Dec 2026</span><span>Last reviewed 23 Dec 2026</span></div></div>
<div class="hcard"><div class="top">Quick insight</div><div class="in"><p><strong>Diwali moves. Your forecast must move with it.</strong> Diwali fell on 20 October in 2025 and on 8 November in 2026. A forecast that copies "last November" will under-order for the festive rush. AI does the arithmetic in seconds; knowing which months to compare is still your job.</p></div></div></div></header>

<div class="wrap"><main>
<p class="answer">AI sales forecasting for a small business means exporting line-level sales from Tally, Busy, Zoho, Shopify or Excel, cleaning it into one table, and asking ChatGPT, Claude or Gemini to run ABC analysis, customer concentration, seasonality and a simple moving-average or seasonal naive forecast, then checking every total against your own books.</p>

<section class="summary" id="summary"><h2>Summary: the short version</h2><ul>
<li>Export one row per invoice line (date, customer, item, quantity, net amount) for at least 24 months; the Tally Sales Register can be exported to Excel in a pivot-ready layout.</li>
<li>Clean before you analyse: amounts net of GST, credit notes as negatives, one spelling per product and customer, no total rows, no phone numbers.</li>
<li>Ask AI eight standard questions every month: ABC analysis, top and bottom SKUs, customer concentration, seasonality, festive demand, slow movers, margin by category and the forecast.</li>
<li>Simple forecasts beat clever ones for small businesses: a 3-month moving average for steady items and a seasonal naive forecast (same month last year times recent growth) for seasonal ones, adjusted for festival dates.</li>
<li>Never act on an AI number until its total matches your books and you have spot-checked three items by hand.</li>
</ul></section>

<section class="card" id="how-do-you-get-sales-data-out-of-tally-busy-zoho-or-shopify"><div class="pill">AI for Entrepreneurs</div><h2>How do you get sales data out of Tally, Busy, Zoho or Shopify?</h2>
<p><strong>Export the line-level sales register (not the summary report) to Excel or CSV for at least the last 24 months.</strong> Summary reports already add things up, which hides the detail AI needs to find patterns. You want one row per item on each invoice.</p>
<div class="tbl"><table>
<thead><tr><th scope="col">System</th><th scope="col">What to export</th><th scope="col">Watch out for</th></tr></thead>
<tbody>
<tr><td>TallyPrime</td><td>Sales Register exported to Excel with "Export for Pivot table" set to Yes (shows only for companies maintaining inventory)</td><td>Vouchers without inventory allocation are left out; export credit notes separately</td></tr>
<tr><td>Busy</td><td>Sales register or item-wise sales report exported to Excel</td><td>Header and total rows inside the sheet; delete them</td></tr>
<tr><td>Zoho Books or Inventory</td><td>Sales by item and sales by customer reports, exported as XLSX or CSV</td><td>Choose the full date range; check whether amounts include tax</td></tr>
<tr><td>Shopify</td><td>Orders export (CSV) or the sales reports in Analytics</td><td>Refunds, discounts and shipping sit in separate columns</td></tr>
<tr><td>Excel or Google Sheets</td><td>Your existing sales sheet</td><td>Merged cells, colour-coded meaning, months in separate tabs; combine into one table</td></tr>
</tbody></table></div>
<p>The columns that make analysis possible: invoice date, invoice number, customer, city or region, item name or SKU, category, quantity, rate, net amount before GST, and salesperson if you track it. Tally's help page on <a href="https://help.tallysolutions.com/tally-prime/extract-share-data/extracting-data-through-pivot-table-tally/" target="_blank" rel="noopener">extracting data through a pivot table</a> walks through the export settings.</p>
</section>

<section class="card" id="how-do-you-clean-sales-data-before-giving-it-to-ai"><div class="pill">AI for Entrepreneurs</div><h2>How do you clean sales data before giving it to AI?</h2>
<p><strong>Make it one table, one row per invoice line, amounts net of GST, credit notes negative, one spelling for each product and customer, and no personal contact details.</strong> Half an hour here saves you from confident nonsense later.</p>
<ul>
<li><strong>Names:</strong> "Brass Diya Set-12", "BRASS DIYA SET 12 PCS" and "Diya set brass (12)" are one product. Ask AI to list probable duplicates, then you approve the mapping.</li>
<li><strong>Tax:</strong> decide whether you analyse with or without GST, and stick to it. Mixing them inflates some months.</li>
<li><strong>Returns:</strong> credit notes as negative rows, or your best seller may really be your most returned product.</li>
<li><strong>Junk rows:</strong> remove subtotals, blank rows and "Grand Total" lines that exports often include.</li>
<li><strong>Privacy:</strong> drop phone numbers, emails and GSTINs of individual buyers before uploading. Customer names can be replaced with codes.</li>
</ul>
<div class="prompt"><div class="eyebrow">Example prompt · Data health check before analysis</div>I have uploaded our sales register for April 2024 to October 2026 (one row per invoice line, amounts in ₹ before GST). Before any analysis, check the data: count rows, list columns and their data types, report missing values, duplicate invoice lines, negative amounts, dates outside the range, and item names that look like spelling variants of each other. Show the variants as a table of suggested mappings. Do not change anything yet; wait for my approval.</div>
<p>If you prefer to clean in Excel first, our guide to <a href="/aihelpcenter/copilot-m365/how-to-use-microsoft-copilot-to-automate-excel-data-cleaning">using Copilot to clean Excel data</a> covers the common fixes.</p>
</section>

<section class="card" id="which-questions-should-you-ask-ai-about-your-sales-data"><div class="pill">AI for Entrepreneurs</div><h2>Which questions should you ask AI about your sales data?</h2>
<p><strong>Ask the same eight business questions every month, in a tool that runs real calculations on your file, and ask it to show its working.</strong> ChatGPT's data analysis and Claude's <a href="https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude" target="_blank" rel="noopener">file creation and code execution</a> both write and run code on your actual file, which is far more reliable than a model doing arithmetic in its head, and you can inspect that code. OpenAI's help article on <a href="https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis" target="_blank" rel="noopener">extracting insights with ChatGPT data analysis</a> lists anomaly detection, making sure your source data is accurate, first among common tasks; most owners skip that step. Google's <a href="https://support.google.com/docs/answer/15877199" target="_blank" rel="noopener"><code>AI</code> function in Sheets</a> returns text only, so use it to tag or describe rows, not to total them. Which assistant suits which job is covered in <a href="/aihelpcenter/ai-for-entrepreneurs/chatgpt-vs-claude-vs-gemini-for-business-owners">ChatGPT vs Claude vs Gemini for business owners</a>.</p>
<div class="tbl"><table>
<thead><tr><th scope="col">Question</th><th scope="col">What it tells you</th></tr></thead>
<tbody>
<tr><td>ABC analysis: which items make up the top 70-80% of revenue (A), the next 15-20% (B), and the rest (C)?</td><td>Where stock-outs hurt most; where to stop spending attention</td></tr>
<tr><td>Top 10 and bottom 10 SKUs by revenue and by quantity, this year vs last</td><td>Rising and fading products</td></tr>
<tr><td>Customer concentration: what share of revenue comes from the top 5 and top 10 customers?</td><td>Risk if one big buyer leaves or delays payment</td></tr>
<tr><td>Seasonality: average sales by month across years</td><td>Which months to stock up and which to run offers</td></tr>
<tr><td>Festival demand: sales in the four weeks before Diwali, by year</td><td>Real festive uplift, independent of the calendar month</td></tr>
<tr><td>Slow movers: items with no sale in 90 days</td><td>Cash stuck in stock</td></tr>
<tr><td>Category mix and margin (if cost is in the data)</td><td>Whether growth is coming from profitable lines</td></tr>
<tr><td>Next three months' forecast by category</td><td>Purchase and cash planning</td></tr>
</tbody></table></div>
<div class="prompt"><div class="eyebrow">Example prompt · ABC analysis with working shown</div>Using the cleaned sales table, run an ABC analysis on net revenue for the last 12 months. A = items making up the first 80% of cumulative revenue, B = the next 15%, C = the last 5%. Show a table with item, revenue, share and cumulative share, and the count of items in each class. Then show the code you used and confirm that the total revenue in your table equals the sum of the net amount column.</div>
<div class="prompt"><div class="eyebrow">Example prompt · Customer concentration</div>What percentage of the last 12 months' net revenue came from our top 5 and top 10 customers? List those customers (by code) with their revenue, their share, and how their purchases changed versus the previous 12 months. Flag any top-10 customer whose purchases fell by more than 25%.</div>
<div class="callout classroom"><div class="eyebrow">From our classrooms</div><p>Generic prompts get generic analysis. <a href="https://www.youtube.com/shorts/EouiOPke9LM" target="_blank" rel="noopener">Raja Banka</a>, a director at Shree Consultants who automated his team's Excel reporting, put it in a line we now repeat in every batch: "AI doesn't know your industry. Your prompt has to." Tell the model what a season is in your trade, what counts as a slow mover, and which customers are distributors versus retail.</p></div>
</section>

<section class="card" id="how-does-simple-sales-forecasting-work-for-a-small-business"><div class="pill">AI for Entrepreneurs</div><h2>How does simple sales forecasting work for a small business?</h2>
<p><strong>A simple forecast assumes the near future looks like a sensible slice of the past: either the average of recent months (moving average) or the same month last year adjusted for growth (seasonal naive).</strong> For most small businesses these two methods, applied honestly, are more useful than a complex model nobody in the office can explain.</p>
<ul>
<li><strong>3-month moving average:</strong> next month = average of the last three months. Good for steady items such as packaging or consumables. Bad at seasons: it reacts late.</li>
<li><strong>Seasonal naive:</strong> next month = the same month last year. Hyndman and Athanasopoulos, in <a href="https://otexts.com/fpp3/toolbox.html#sec-simple-methods" target="_blank" rel="noopener">Forecasting: Principles and Practice</a>, call it useful for highly seasonal data and treat such simple methods as benchmarks: a fancier method that cannot beat them is not worth using.</li>
<li><strong>Seasonal naive with growth:</strong> the same month last year multiplied by recent growth (say, the last six months this year divided by the same six months last year). This is the workhorse for Indian retail and distribution.</li>
</ul>
<p>In Excel, with months in column A and sales in column B (April 2025 in row 2 to October 2026 in row 20), the formulas are:</p>
<div class="code"><div class="fname">forecast-formulas.xlsx (Excel)</div><pre><code>3-month moving average for Nov 2026:      =AVERAGE(B18:B20)
Seasonal naive with growth for Nov 2026:  =B9*SUM(B15:B20)/SUM(B3:B8)
   (B9 = Nov 2025; B15:B20 = May-Oct 2026; B3:B8 = May-Oct 2025)
Excel's built-in exponential smoothing:   =FORECAST.ETS(A21,B2:B20,A2:A20,12)
   (A21 = 1-Nov-2026, the month you are forecasting)</code></pre></div>
<p><code>FORECAST.ETS</code> is one of Excel's <a href="https://support.microsoft.com/en-us/excel/functions/forecasting-functions-reference" target="_blank" rel="noopener">forecasting functions</a>; with a seasonality of 12 it needs at least two full years of monthly data to mean much, so on the 19 months in this example treat its answer as a rough guide. If you or your accountant prefer Python, or you want to check what the AI tool did, this short script does the same two forecasts:</p>
<div class="code"><div class="fname">forecast.py (needs pandas)</div><pre><code>import pandas as pd

# sales.csv: one row per invoice line, with columns date, item, net_amount
df = pd.read_csv("sales.csv", parse_dates=["date"], dayfirst=True)
monthly = df.set_index("date")["net_amount"].resample("MS").sum()

# 3-month moving average: next month = average of the last 3 months
ma3_next = monthly.tail(3).mean()

# Seasonal naive with growth: same month last year x recent growth
growth = monthly.tail(6).sum() / monthly.shift(12).tail(6).sum()
next_month = monthly.index[-1] + pd.DateOffset(months=1)
seasonal_next = monthly[next_month - pd.DateOffset(years=1)] * growth

print((monthly.tail(12) / 1e5).round(1))          # in ₹ lakh
print(f"Growth vs last year: {growth:.2f}")
print(f"3-month moving average forecast: {ma3_next / 1e5:.1f} lakh")
print(f"Seasonal naive x growth forecast: {seasonal_next / 1e5:.1f} lakh")</code></pre></div>
<div class="callout rule-of-thumb"><div class="eyebrow">Rule of thumb</div><p>Forecast categories, not every SKU. A small business with 400 items cannot forecast each one reliably; forecast the 8-10 categories, then split by each item's recent share within its category.</p></div>
</section>

<section class="card" id="worked-example-how-do-you-forecast-diwali-demand"><div class="pill">Worked example</div><h2>Worked example: how do you forecast Diwali demand when the festival date moves?</h2>
<p><strong>Compare festive seasons, not calendar months: add October and November together for last year, apply growth from non-festive months, and subtract what this year's October has already delivered.</strong> The numbers below are illustrative and stand at the end of October 2026, for a Jaipur home-décor retailer (diyas, lanterns, brass, cushions) selling in-store and online.</p>
<figure class="diagram"><svg viewBox="0 0 720 335" role="img" aria-label="Illustrative line chart of monthly sales in rupees lakh from April 2025 to October 2026, with a forecast to March 2027. Actuals: 18, 16, 15, 17, 20, 24, then 46 in October 2025 when Diwali fell on 20 October, then 22, 21, 19, 18, 22, 20, 18, 16, 19, 22, 27 and 38 in October 2026, with Diwali on 8 November. The festival-adjusted forecast for November 2026 is 37.5, compared with 22.3 from a calendar-only forecast; December to March forecasts are 23.3, 21.1, 20.0 and 24.4." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="12" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">Monthly sales, Jaipur home-décor retailer (illustrative, ₹ lakh)</text>
<line x1="70" y1="260" x2="700" y2="260" stroke="#9aa7b3"/><text x="62" y="264" text-anchor="end" font-size="11">0</text>
<line x1="70" y1="220" x2="700" y2="220" stroke="#e3eaf1"/><text x="62" y="224" text-anchor="end" font-size="11">10</text>
<line x1="70" y1="180" x2="700" y2="180" stroke="#e3eaf1"/><text x="62" y="184" text-anchor="end" font-size="11">20</text>
<line x1="70" y1="140" x2="700" y2="140" stroke="#e3eaf1"/><text x="62" y="144" text-anchor="end" font-size="11">30</text>
<line x1="70" y1="100" x2="700" y2="100" stroke="#e3eaf1"/><text x="62" y="104" text-anchor="end" font-size="11">40</text>
<line x1="70" y1="60" x2="700" y2="60" stroke="#e3eaf1"/><text x="62" y="64" text-anchor="end" font-size="11">50</text>
<text x="70.0" y="281" text-anchor="middle" font-size="11">Apr 25</text>
<text x="234.3" y="281" text-anchor="middle" font-size="11">Oct 25</text>
<text x="316.5" y="281" text-anchor="middle" font-size="11">Jan 26</text>
<text x="398.7" y="281" text-anchor="middle" font-size="11">Apr 26</text>
<text x="563.0" y="281" text-anchor="middle" font-size="11">Oct 26</text>
<text x="645.2" y="281" text-anchor="middle" font-size="11">Jan 27</text>
<text x="700.0" y="281" text-anchor="middle" font-size="11">Mar 27</text>
<rect x="563.0" y="60" width="137.0" height="200" fill="#fff6e5"/><text x="631.5" y="74" text-anchor="middle" font-size="11" fill="#b87400">Forecast</text>
<polyline points="70.0,188 97.4,196 124.8,200 152.2,192 179.6,180 207.0,164 234.3,76 261.7,172 289.1,176 316.5,184 343.9,188 371.3,172 398.7,180 426.1,188 453.5,196 480.9,184 508.3,172 535.7,152 563.0,108" fill="none" stroke="#0b5394" stroke-width="3"/>
<polyline points="563.0,108 590.4,110.0 617.8,166.8 645.2,175.6 672.6,180.0 700.0,162.4" fill="none" stroke="#f7a61b" stroke-width="3" stroke-dasharray="7 5"/>
<circle cx="70.0" cy="188" r="3.5" fill="#0b5394"/>
<circle cx="97.4" cy="196" r="3.5" fill="#0b5394"/>
<circle cx="124.8" cy="200" r="3.5" fill="#0b5394"/>
<circle cx="152.2" cy="192" r="3.5" fill="#0b5394"/>
<circle cx="179.6" cy="180" r="3.5" fill="#0b5394"/>
<circle cx="207.0" cy="164" r="3.5" fill="#0b5394"/>
<circle cx="234.3" cy="76" r="3.5" fill="#0b5394"/>
<circle cx="261.7" cy="172" r="3.5" fill="#0b5394"/>
<circle cx="289.1" cy="176" r="3.5" fill="#0b5394"/>
<circle cx="316.5" cy="184" r="3.5" fill="#0b5394"/>
<circle cx="343.9" cy="188" r="3.5" fill="#0b5394"/>
<circle cx="371.3" cy="172" r="3.5" fill="#0b5394"/>
<circle cx="398.7" cy="180" r="3.5" fill="#0b5394"/>
<circle cx="426.1" cy="188" r="3.5" fill="#0b5394"/>
<circle cx="453.5" cy="196" r="3.5" fill="#0b5394"/>
<circle cx="480.9" cy="184" r="3.5" fill="#0b5394"/>
<circle cx="508.3" cy="172" r="3.5" fill="#0b5394"/>
<circle cx="535.7" cy="152" r="3.5" fill="#0b5394"/>
<circle cx="563.0" cy="108" r="3.5" fill="#0b5394"/>
<circle cx="590.4" cy="110.0" r="4" fill="#f7a61b"/>
<circle cx="617.8" cy="166.8" r="4" fill="#f7a61b"/>
<circle cx="645.2" cy="175.6" r="4" fill="#f7a61b"/>
<circle cx="672.6" cy="180.0" r="4" fill="#f7a61b"/>
<circle cx="700.0" cy="162.4" r="4" fill="#f7a61b"/>
<circle cx="590.4" cy="170.8" r="5" fill="#fff" stroke="#d64545" stroke-width="2"/>
<text x="234.3" y="66" text-anchor="middle" font-size="11">46 (Diwali 20 Oct)</text>
<text x="557.0" y="98" text-anchor="end" font-size="11">38 (Diwali 8 Nov)</text>
<text x="598.4" y="102.0" font-size="11" fill="#b87400">37.5 adjusted</text>
<text x="598.4" y="203" font-size="11" fill="#d64545">22.3 calendar-only</text>
<line x1="70" y1="300" x2="96" y2="300" stroke="#0b5394" stroke-width="3"/><text x="102" y="304" font-size="11">Actual</text>
<line x1="170" y1="300" x2="196" y2="300" stroke="#f7a61b" stroke-width="3" stroke-dasharray="7 5"/><text x="202" y="304" font-size="11">Forecast (festival-adjusted, then seasonal naive x 1.11)</text>
<circle cx="562" cy="300" r="5" fill="#fff" stroke="#d64545" stroke-width="2"/><text x="572" y="304" font-size="11">Calendar-only forecast</text>
<text x="0" y="326" font-size="11" font-style="italic" fill="#556">Illustrative numbers for a worked example, not real company data.</text>
</g></svg><figcaption>A calendar-only forecast copies a post-Diwali November and under-orders by about 15 lakh. Comparing festive seasons fixes it.</figcaption></figure>
<p>Here is the reasoning, step by step:</p>
<ol class="steps">
<li>Last year's festive season (October + November 2025) = 46 + 22 = 68 lakh.</li>
<li>Growth from non-festive months: April to September 2026 = 122 lakh vs 110 lakh a year earlier, so about 1.11.</li>
<li>Expected festive season 2026 = 68 x 1.11 = about 75.5 lakh.</li>
<li>October 2026 has delivered 38 lakh, so November 2026 should be about 37.5 lakh.</li>
<li>December to March: seasonal naive x 1.11, giving 23.3, 21.1, 20.0 and 24.4 lakh.</li>
</ol>
<p>In real life you would run this in late September, with your best estimate for October, so festive stock arrives in time. We use October's actual figure here to keep the arithmetic easy to follow.</p>
<p>Run the Python script above on this data and it prints a growth of 1.01 and a November forecast of 22.3 lakh, because the last six months include October, which looks weak only because Diwali moved. The 3-month moving average says 29.0. Both are arithmetically right and commercially wrong. That is the core lesson of AI forecasting for a small business: the tool computes; you supply the calendar of your trade.</p>
<div class="prompt"><div class="eyebrow">Example prompt · Festival-adjusted forecast</div>Our sales are strongly driven by Diwali. Diwali was on 20 October 2025 and on 8 November 2026. Using the monthly sales table, (1) compute growth using April to September only, (2) treat October plus November as one festive season, (3) forecast November 2026 as last year's festive season x growth minus October 2026 actual, and (4) forecast December 2026 to March 2027 as same month last year x growth. Show every number in a table and the formula behind each.</div>
</section>

<section class="card" id="how-do-you-sanity-check-numbers-from-ai"><div class="pill">Honest limits</div><h2>How do you sanity-check the numbers AI gives you?</h2>
<p><strong>Check that totals match your books, recompute three figures by hand, and make the AI show the code or formula behind every number.</strong> Language models can produce plausible figures that are wrong, especially when they summarise without running code; see <a href="/aihelpcenter/genai-llm/why-llms-hallucinate-and-how-to-reduce-it">why LLMs hallucinate</a>.</p>
<ul>
<li><strong>Control total:</strong> the AI's total revenue for a period must match the Tally or Zoho sales register for the same period, to the rupee.</li>
<li><strong>Spot-check:</strong> pick three items and filter them yourself in Excel. If one differs, find out why before reading anything else.</li>
<li><strong>Units:</strong> lakh vs crore, with GST vs without, quantity in pieces vs boxes. Most errors we see are unit errors, not maths errors.</li>
<li><strong>Invented columns:</strong> if the answer mentions margin and your file has no cost column, the AI made it up.</li>
<li><strong>Second opinion:</strong> for decisions above a threshold you set (a large purchase order, a new hire), ask a second assistant the same question on the same file.</li>
</ul>
<div class="callout strong-opinion"><div class="eyebrow">Our view</div><p>Treat the AI as a fast junior analyst. You would not sign a ₹20 lakh purchase order on a fresher's spreadsheet without checking the total. Same rule here.</p></div>
</section>

<section class="card" id="how-do-you-build-a-monthly-ai-sales-analyzer-routine"><div class="pill">AI for Entrepreneurs</div><h2>How do you build a monthly AI Sales Analyzer routine?</h2>
<p><strong>Fix the export format, save your prompts in one document, and run the same sequence in the first three working days of every month.</strong> The value comes from repetition: same questions, same layout, so changes stand out.</p>
<figure class="diagram"><svg viewBox="0 0 720 310" role="img" aria-label="Six steps in a snake layout. Day 1: export the sales register from Tally, Zoho or Shopify, then clean it to one row per line, net of GST, with fixed names. Day 2: ask the standard questions (ABC, top and bottom SKUs, customers, seasonality), then forecast with a moving average and seasonal naive. Day 3: check that totals match Tally and spot-check three SKUs, then decide to reorder, chase, push or drop." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="13" fill="#14202b">
<text x="0" y="16" font-family="Montserrat,sans-serif" font-weight="700" font-size="15">The monthly AI Sales Analyzer routine (first 3 working days)</text>
<rect x="0" y="36" width="210" height="96" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/>
<rect x="0" y="36" width="210" height="30" rx="10" fill="#1a98cb"/><text x="12" y="56" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Export</text><text x="198" y="56" fill="#fff" text-anchor="end" font-size="11">Day 1</text>
<text x="12" y="92" font-size="12">Sales register from</text><text x="12" y="112" font-size="12">Tally, Zoho or Shopify</text>
<rect x="255" y="36" width="210" height="96" rx="10" fill="#fff" stroke="#0b5394" stroke-width="2"/>
<rect x="255" y="36" width="210" height="30" rx="10" fill="#0b5394"/><text x="267" y="56" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Clean</text><text x="453" y="56" fill="#fff" text-anchor="end" font-size="11">Day 1</text>
<text x="267" y="92" font-size="12">One row per line,</text><text x="267" y="112" font-size="12">net of GST, fixed names</text>
<rect x="510" y="36" width="210" height="96" rx="10" fill="#fff" stroke="#5b4bd6" stroke-width="2"/>
<rect x="510" y="36" width="210" height="30" rx="10" fill="#5b4bd6"/><text x="522" y="56" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Ask</text><text x="708" y="56" fill="#fff" text-anchor="end" font-size="11">Day 2</text>
<text x="522" y="92" font-size="12">ABC, top/bottom SKUs,</text><text x="522" y="112" font-size="12">customers, seasonality</text>
<rect x="510" y="172" width="210" height="96" rx="10" fill="#fff" stroke="#f7a61b" stroke-width="2"/>
<rect x="510" y="172" width="210" height="30" rx="10" fill="#f7a61b"/><text x="522" y="192" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Forecast</text><text x="708" y="192" fill="#fff" text-anchor="end" font-size="11">Day 2</text>
<text x="522" y="228" font-size="12">Moving average and</text><text x="522" y="248" font-size="12">seasonal naive</text>
<rect x="255" y="172" width="210" height="96" rx="10" fill="#fff" stroke="#d64545" stroke-width="2"/>
<rect x="255" y="172" width="210" height="30" rx="10" fill="#d64545"/><text x="267" y="192" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Check</text><text x="453" y="192" fill="#fff" text-anchor="end" font-size="11">Day 3</text>
<text x="267" y="228" font-size="12">Totals match Tally;</text><text x="267" y="248" font-size="12">spot-check 3 SKUs</text>
<rect x="0" y="172" width="210" height="96" rx="10" fill="#fff" stroke="#1f9d6b" stroke-width="2"/>
<rect x="0" y="172" width="210" height="30" rx="10" fill="#1f9d6b"/><text x="12" y="192" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700">Decide</text><text x="198" y="192" fill="#fff" text-anchor="end" font-size="11">Day 3</text>
<text x="12" y="228" font-size="12">Reorder, chase,</text><text x="12" y="248" font-size="12">push or drop</text>
<line x1="214" y1="84.0" x2="241" y2="84.0" stroke="#0b5394" stroke-width="3"/><path d="M241 77.0 l11 7 l-11 7z" fill="#0b5394"/>
<line x1="469" y1="84.0" x2="496" y2="84.0" stroke="#0b5394" stroke-width="3"/><path d="M496 77.0 l11 7 l-11 7z" fill="#0b5394"/>
<line x1="615.0" y1="134" x2="615.0" y2="158" stroke="#0b5394" stroke-width="3"/><path d="M608.0 158 l7 11 l7 -11z" fill="#0b5394"/>
<line x1="506" y1="220.0" x2="479" y2="220.0" stroke="#0b5394" stroke-width="3"/><path d="M479 213.0 l-11 7 l11 7z" fill="#0b5394"/>
<line x1="251" y1="220.0" x2="224" y2="220.0" stroke="#0b5394" stroke-width="3"/><path d="M224 213.0 l-11 7 l11 7z" fill="#0b5394"/>
<text x="0" y="298" font-size="12" font-style="italic">Same file layout, same prompts, every month. Only the data changes.</text>
</g></svg><figcaption>Three days a month, the same six steps. After three months you will spot changes before your accountant does.</figcaption></figure>
<div class="prompt"><div class="eyebrow">Example prompt · Monthly AI Sales Analyzer (save and reuse)</div>You are the sales analyst for [business], a [trade] business in [city] selling to [retail / distributors / online]. Our seasons: [e.g. Diwali, wedding season, monsoon slowdown]. A slow mover means no sale in 90 days. Using the attached cleaned sales file, produce: (1) a control total for the month and year-to-date, (2) ABC analysis, (3) top and bottom 10 items vs the same month last year, (4) top-10 customer share and any customer down more than 25%, (5) slow movers with stock value if available, (6) a 3-month forecast by category using seasonal naive with growth, adjusted for festival dates. Show code for every calculation. End with five plain-English actions for the owner, each linked to a number above.</div>
<p>Owners who already track sales by catalogue find this easiest. <a href="https://www.youtube.com/shorts/To4sj_LHvTo" target="_blank" rel="noopener">Anand Methi</a>, who moved his dispatch from pen and paper into an app, told us he also built a catalogue so he can track sales against each catalogue. Sales data organised that way makes the monthly questions quick to answer.</p>
<p>This routine, saved as a reusable tool, is the AI Sales Analyzer &amp; Predictor: one of the five no-code tools participants build on their own sales data in Ivy Professional School's AI for Entrepreneurs program, an <a href="/courses/ai-for-entrepreneurs-course">AI course for business owners</a> who would rather not touch Python. If enquiries are your bottleneck rather than analysis, start with <a href="/aihelpcenter/ai-for-entrepreneurs/no-code-ai-automation-for-small-business">no-code AI automation</a> instead; our <a href="/aihelpcenter/ai-for-entrepreneurs/ai-for-small-business-owners">guide to AI for entrepreneurs</a> maps the other places AI fits in a small business.</p>
</section>

<section class="card concl" id="what-should-you-do-this-month-to-start"><div class="pill">AI for Entrepreneurs</div><h2>What should you do this month to start?</h2>
<p><strong>Export two years of line-level sales, clean it once, and run the eight questions before your next purchase decision.</strong></p>
<div class="check"><ul>
<li>Export the sales register from April 2024 onwards to Excel, one row per invoice line.</li>
<li>Remove totals, phone numbers and GST columns you are not using; mark credit notes as negatives.</li>
<li>Run the data health check prompt and approve the product-name mapping.</li>
<li>Run the ABC and customer concentration prompts; confirm the control total matches your books.</li>
<li>Write down your trade's calendar (festivals, wedding season, year-end) and use the festival-adjusted forecast prompt.</li>
<li>Spot-check three items by hand, then make one decision from the analysis: a reorder, a clearance or a customer call.</li>
<li>Save the prompts in one document and put a three-day slot in next month's calendar.</li>
</ul></div>
</section>

<section class="card" id="frequently-asked-questions"><div class="pill">FAQ</div><h2>Frequently asked questions</h2>
<h3>Can ChatGPT forecast my sales?</h3>
<p>Yes, if you upload your sales file and it uses its data analysis feature to run real calculations. Ask for a specific method, such as a 3-month moving average or seasonal naive with growth, and ask it to show the code. Always check that its totals match your accounting records before acting.</p>
<h3>How much sales data do I need for AI forecasting?</h3>
<p>For a seasonal business, at least 24 months of monthly data, so each month can be compared with the same month a year earlier. Three years is better. With less than a year, use a moving average and treat the result as a rough guide rather than a forecast.</p>
<h3>What is ABC analysis in sales?</h3>
<p>ABC analysis ranks products by revenue. A items make up roughly the first 70-80% of revenue, B items the next 15-20%, and C items the rest. It tells you which products deserve the most stock and attention, and which slow, low-value items tie up cash.</p>
<h3>How do I export sales data from Tally to Excel?</h3>
<p>In TallyPrime, open the Sales Register, select a month, press Alt+E and choose Current, then press C to configure: File Format Excel and Export for Pivot table Yes. The option appears only for companies that maintain inventory and covers vouchers with inventory allocated. Export credit notes too, so returns can be netted off.</p>
<h3>Is it safe to upload my sales data to ChatGPT or Claude?</h3>
<p>Remove customer phone numbers, emails and personal identifiers first, and replace customer names with codes. Use a business or team plan where your organisation controls data settings, and check whether conversations may be used for model training. Never upload bank statements or passwords along with sales data.</p>
<h3>Which forecasting method is best for a small business?</h3>
<p>For steady items, a 3-month moving average. For seasonal items, seasonal naive with growth: the same month last year times recent growth. Adjust for festivals that change date, such as Diwali. These simple methods are easy to explain and check, which matters more than small accuracy gains.</p>
</section>

<section class="card" id="sources"><div class="pill">Sources</div><h2>Sources</h2><ul>
<li>Hyndman, R. J. and Athanasopoulos, G. "Some simple forecasting methods," chapter 5. <em>Forecasting: Principles and Practice</em>, 3rd edition. <a href="https://otexts.com/fpp3/toolbox.html#sec-simple-methods" target="_blank" rel="noopener">https://otexts.com/fpp3/toolbox.html#sec-simple-methods</a></li>
<li>Microsoft Support. "Forecasting functions (reference)." <a href="https://support.microsoft.com/en-us/excel/functions/forecasting-functions-reference" target="_blank" rel="noopener">https://support.microsoft.com/en-us/excel/functions/forecasting-functions-reference</a></li>
<li>OpenAI Help Center. "Extracting insights with ChatGPT data analysis." <a href="https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis" target="_blank" rel="noopener">https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis</a></li>
<li>Claude Help Center. "Create and edit files with Claude." <a href="https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude" target="_blank" rel="noopener">https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude</a></li>
<li>Google. "Use the AI function in Google Sheets." <a href="https://support.google.com/docs/answer/15877199" target="_blank" rel="noopener">https://support.google.com/docs/answer/15877199</a></li>
<li>Tally Solutions. "How to extract data through pivot table in TallyPrime." <a href="https://help.tallysolutions.com/tally-prime/extract-share-data/extracting-data-through-pivot-table-tally/" target="_blank" rel="noopener">https://help.tallysolutions.com/tally-prime/extract-share-data/extracting-data-through-pivot-table-tally/</a></li>
</ul></section>

<section class="card" id="related-articles"><div class="pill">Keep reading</div><h2>Related articles</h2><ul>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/ai-for-small-business-owners">AI for entrepreneurs and small business owners in India</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/no-code-ai-automation-for-small-business">No-code AI automation for small businesses</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/ai-proposal-and-quotation-generator">How to use AI to write quotations and business proposals</a></li>
<li><a href="/aihelpcenter/ai-for-entrepreneurs/chatgpt-vs-claude-vs-gemini-for-business-owners">ChatGPT vs Claude vs Gemini for business owners</a></li>
<li><a href="/aihelpcenter/ai-strategy-pm/how-to-use-claude-in-excel-for-data-analytics">How to use Claude in Excel for data analytics</a></li>
<li><a href="/aihelpcenter/python-basics/pandas-data-cleaning-tutorial">Pandas data cleaning tutorial</a></li>
</ul>
<p>More in <a href="/aihelpcenter/ai-for-entrepreneurs">AI for Entrepreneurs</a>.</p>
<div class="cta"><p><strong>Build your own AI Sales Analyzer &amp; Predictor on your Tally or Zoho data.</strong> Ivy Professional School's 20-hour AI for Entrepreneurs program (live Mon, Wed and Fri evenings, 7:00 to 8:30 PM, online or classroom, no technical background needed) covers AI-assisted dashboards, sales analysis and forecasting, with 1:1 doubt clearing on your own files, and ends with a 90-day AI action roadmap for your business.</p>
<a class="btn" href="/courses/ai-for-entrepreneurs-course">Build your AI Sales Analyzer in AI for Entrepreneurs</a><a class="btn alt" href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">Take the free PrepAI Diagnose</a>
<p>For this program, WhatsApp +91 97484 41111. For other courses, WhatsApp or call +91 7676882222, or join a free <a href="/bootcamp">live AI bootcamp</a>.</p></div></section>
</main>
<aside><div class="stick"><nav class="box" aria-label="Article roadmap"><div class="lbl">ROADMAP</div><a href="#summary">Summary</a><a href="#how-do-you-get-sales-data-out-of-tally-busy-zoho-or-shopify">How do you get sales data out of Tally, Busy, Zoho or Shopify?</a><a href="#how-do-you-clean-sales-data-before-giving-it-to-ai">How do you clean sales data before giving it to AI?</a><a href="#which-questions-should-you-ask-ai-about-your-sales-data">Which questions should you ask AI about your sales data?</a><a href="#how-does-simple-sales-forecasting-work-for-a-small-business">How does simple sales forecasting work?</a><a href="#worked-example-how-do-you-forecast-diwali-demand">Worked example: forecasting Diwali demand</a><a href="#how-do-you-sanity-check-numbers-from-ai">How do you sanity-check the numbers AI gives you?</a><a href="#how-do-you-build-a-monthly-ai-sales-analyzer-routine">How do you build a monthly AI Sales Analyzer routine?</a><a href="#what-should-you-do-this-month-to-start">What should you do this month to start?</a><a href="#frequently-asked-questions">Frequently asked questions</a><a href="#sources">Sources</a></nav><div class="box author"><div class="lbl">WRITTEN BY</div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a><p>Founder · AI/ML Leader</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer" aria-label="Prateek Agrawal on LinkedIn">${linkedinIcon}</a></div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a><p>Co-founder · Data/AI Consultant</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer" aria-label="Eeshani Agrawal on LinkedIn">${linkedinIcon}</a></div></div></div></aside>
</div>
`;
