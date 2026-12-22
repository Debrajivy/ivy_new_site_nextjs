// Article body for /aihelpcenter/ai-platforms-ecosystem/what-is-vercel-ai. Styles: article.module.css.
const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

export const articleMarkup = `
<div class="crumb"><a href="/aihelpcenter">AI Help Center</a> › <a href="/aihelpcenter/ai-platforms-ecosystem">AI Platforms &amp; Ecosystem</a> › <b>What Is Vercel AI?</b></div>
<header class="hero"><div class="hero-in"><div>
<div class="pill">AI Platforms &amp; Ecosystem · Model Gateways &amp; SDKs</div>
<h1>What Is Vercel AI? The AI SDK and AI Gateway Explained, With Code</h1>
<p class="sub">What Vercel's AI SDK and AI Gateway each do, what the gateway really costs, how to call it from TypeScript and Python with fallbacks, and when you are better off without it.</p>
<div class="meta"><span class="byline"><img class="byline-avatar" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><img class="byline-avatar" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/>By <a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a> &amp; <a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a></span><span>13 min read</span><span>Published 22 Dec 2026</span><span>Last reviewed 22 Dec 2026</span></div></div>
<div class="hcard"><div class="top">Quick comparison</div><div class="in"><p><strong>AI SDK</strong> = the code you write: one TypeScript API for every model.</p><p style="margin-top:10px"><strong>AI Gateway</strong> = the pipe it goes through: one key and one bill for 400+ models.</p></div></div></div></header>

<div class="wrap"><main>
<p class="answer">When people say Vercel AI, they usually mean two developer products from Vercel. The AI SDK is a free, open-source TypeScript library for building chat apps and agents with one API for every model. The AI Gateway is a paid service that routes those calls to 400+ models through one key and one bill, at provider list prices.</p>

<section class="card" id="what-is-vercel-ai"><div class="pill">Basics</div><h2>What is Vercel AI?</h2><p>Vercel AI is the name people use for Vercel's AI developer tools, and two of them matter for builders: the AI SDK, a library, and the AI Gateway, a hosted service. They are designed to work together, but each works without the other.</p>
<p>The <strong>AI SDK</strong> is a TypeScript toolkit for building AI features in Next.js, React, Svelte, Vue, Angular and plain Node.js. It is open source under the Apache 2.0 licence and installs as the <code>ai</code> package from npm. You write <code>generateText(...)</code> or <code>streamText(...)</code> once, and the same code works with OpenAI, Anthropic, Google or any other supported model. The current major version is AI SDK 7, first released on 25 June 2026; version 7.1.17 was the latest on npm on 22 December 2026.</p>
<p>The <strong>AI Gateway</strong> is a service that sits between your app and the model companies. You send every request to one address with one Vercel API key, name the model as <code>creator/model-name</code> (for example <code>anthropic/claude-sonnet-5</code>), and the gateway forwards it, retries it on another provider if one fails, and bills you from prepaid credits. A model's <strong>provider</strong> is the company actually running it; the same Claude model, for example, can be served by Anthropic, Google Vertex AI or Amazon Bedrock.</p>
<p>Vercel's <strong>v0</strong>, which writes whole apps from a prompt, is a separate product and not covered here.</p>
<div class="tbl"><table>
<thead>
<tr>
<th>Question</th>
<th>AI SDK</th>
<th>AI Gateway</th>
</tr>
</thead>
<tbody>
<tr>
<td>What is it?</td>
<td>A TypeScript library you install</td>
<td>A hosted service you call over HTTPS</td>
</tr>
<tr>
<td>Cost</td>
<td>✓ Free, open source (Apache 2.0)</td>
<td>Model's list price per token, no markup, plus optional add-ons</td>
</tr>
<tr>
<td>Languages</td>
<td>TypeScript and JavaScript; a Python version is in public beta</td>
<td>Any language, through OpenAI- or Anthropic-compatible APIs</td>
</tr>
<tr>
<td>Needs a Vercel account?</td>
<td>✗ No, if you use a provider's own key</td>
<td>✓ Yes, for the API key and billing</td>
</tr>
<tr>
<td>Needs your app hosted on Vercel?</td>
<td>✗ No</td>
<td>✗ No; it works from your laptop, CI or any cloud</td>
</tr>
<tr>
<td>Main job</td>
<td>Chat, streaming, structured output, tools and agents in your code</td>
<td>One key, one bill, provider failover and model fallbacks</td>
</tr>
</tbody>
</table></div>

<figure class="diagram">
<svg viewBox="0 0 880 300" role="img" aria-label="Diagram: your app, using the AI SDK in TypeScript or the OpenAI SDK in Python, sends every request with one key to the Vercel AI Gateway. The gateway picks a provider, retries on failure and bills from credits. It forwards the request to Anthropic, Google Vertex AI or Amazon Bedrock; if one fails, it tries the next. Prompts are not stored after the request.">
  <defs><marker id="vai-a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#1a98cb"/></marker>
  <marker id="vai-g" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#888"/></marker></defs>
  <g font-family="Poppins,sans-serif" fill="#14202b">
    <rect x="10" y="60" width="200" height="160" rx="12" fill="#fff" stroke="#0b5394" stroke-width="2"/>
    <text x="28" y="90" font-size="11.5" font-weight="600" fill="#0b5394" letter-spacing="1">YOUR APP</text>
    <rect x="26" y="106" width="168" height="40" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/><text x="110" y="131" text-anchor="middle" font-size="12.5">AI SDK (TypeScript)</text>
    <rect x="26" y="158" width="168" height="40" rx="10" fill="#fff" stroke="#bbb" stroke-width="1.6"/><text x="110" y="183" text-anchor="middle" font-size="12.5">OpenAI SDK (Python)</text>

    <text x="268" y="128" text-anchor="middle" font-size="10.5" fill="#0b5394">one key</text>

    <rect x="326" y="40" width="210" height="200" rx="14" fill="#0b5394"/>
    <text x="431" y="80" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="700" font-size="16" fill="#fff">Vercel AI Gateway</text>
    <text x="350" y="122" font-size="12.5" fill="#fff">• Picks a provider</text>
    <text x="350" y="152" font-size="12.5" fill="#fff">• Retries on failure</text>
    <text x="350" y="182" font-size="12.5" fill="#fff">• Bills from credits</text>

    <rect x="660" y="30" width="200" height="50" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/><text x="760" y="60" text-anchor="middle" font-size="13">Anthropic</text>
    <rect x="660" y="115" width="200" height="50" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/><text x="760" y="145" text-anchor="middle" font-size="13">Google Vertex AI</text>
    <rect x="660" y="200" width="200" height="50" rx="10" fill="#fff" stroke="#1a98cb" stroke-width="2"/><text x="760" y="230" text-anchor="middle" font-size="13">Amazon Bedrock</text>

    <text x="598" y="22" text-anchor="middle" font-size="10.5" fill="#666">failed? try the next</text>
    <rect x="300" y="256" width="262" height="28" rx="14" fill="#f7a61b"/><text x="431" y="275" text-anchor="middle" font-size="11.5" font-weight="600">Prompts not stored after the request</text>
  </g>
  <g stroke="#1a98cb" stroke-width="2.5" marker-end="url(#vai-a)">
    <line x1="212" y1="140" x2="322" y2="140"/>
    <line x1="538" y1="110" x2="656" y2="55"/>
    <line x1="538" y1="140" x2="656" y2="140"/>
    <line x1="538" y1="170" x2="656" y2="225"/>
  </g>
  <path d="M660 40 C 610 30, 580 40, 540 70" stroke="#888" stroke-width="1.6" stroke-dasharray="5 4" fill="none" marker-end="url(#vai-g)"/>
</svg>
<figcaption>The AI SDK is optional on the left and the providers are interchangeable on the right. The gateway in the middle is what gives you one key, one bill and automatic failover.</figcaption>
</figure></section>

<section class="card" id="do-you-need-both-the-ai-sdk-and-the-ai-gateway"><div class="pill">Set-ups</div><h2>Do you need both the AI SDK and the AI Gateway?</h2><p>No. You can use the AI SDK with a provider's own key and skip the gateway, or call the gateway from Python or any other language without the AI SDK. They save the most work together, because a plain model string in the AI SDK goes through the AI Gateway by default.</p>
<p>There are three common set-ups:</p>
<ul>
<li><strong>AI SDK + AI Gateway.</strong> The default. Write <code>model: 'openai/gpt-6-astra'</code> and the AI SDK sends it through the gateway using your <code>AI_GATEWAY_API_KEY</code>. No provider accounts needed.</li>
<li><strong>AI SDK without the gateway.</strong> Install a provider package such as <code>@ai-sdk/anthropic</code>, use that company's own key, and pay that company directly. Choose this when you only ever use one provider.</li>
<li><strong>AI Gateway without the AI SDK.</strong> Keep your existing OpenAI or Anthropic library in Python, Go or TypeScript, and change only its base URL to <code>https://ai-gateway.vercel.sh/v1</code>. Frameworks such as LangChain, LiteLLM and Pydantic AI also connect this way.</li>
</ul>
<div class="callout rule-of-thumb"><div class="eyebrow">Rule of thumb</div><p>If you write TypeScript and expect to try more than one model company, start with the AI SDK plus the gateway. If you write Python, use the gateway through the OpenAI library you already know.</p></div></section>

<section class="card" id="how-much-does-the-vercel-ai-gateway-cost"><div class="pill">Pricing</div><h2>How much does the Vercel AI Gateway cost?</h2><p>The AI Gateway charges each model's list price per token with no markup and no platform fee, so a model costs the same through the gateway as it does from the provider. You pay from prepaid AI Gateway Credits. Some optional settings add a small fee per request, and card payments may carry processing fees, which you pay.</p>
<p><strong>Free tier.</strong> Every Vercel team gets $5 of free credit a month, starting with its first gateway request. It is not a time-limited trial, but it covers only a subset of models and has lower rate limits per model. Vercel can change the amount, so check the balance in your dashboard. The team must add a valid payment method before it can use the free credits.</p>
<p><strong>Paid tier.</strong> Buying credits moves the team to the paid tier, which lifts the free tier's rate limits and opens the full catalogue. From then on the monthly free credit stops. Purchased credits expire one year after purchase. You can set an auto top-up with a monthly cap, and set <strong>budgets</strong> that cap spending per team, project, API key or person.</p>
<p><strong>Bring your own key (BYOK).</strong> You can plug in your company's own provider key; the provider bills you for tokens and the gateway adds no markup. BYOK still needs purchased credits, because if your key fails, the gateway retries with Vercel's keys and charges your credits.</p>
<p><strong>Prompt caching.</strong> Cached input is billed at the provider's lower cache-read rate; <code>caching: 'auto'</code> adds the cache markers that providers such as Anthropic need.</p>
<p><strong>Add-ons.</strong> These are off by default and cost extra only when you switch them on:</p>
<div class="tbl"><table>
<thead>
<tr>
<th>Setting</th>
<th>What it does</th>
<th>Extra cost</th>
</tr>
</thead>
<tbody>
<tr>
<td>Zero data retention, per request</td>
<td>Sends that request only to providers that keep no prompt data</td>
<td>✓ No extra cost (needs Pro or purchased credits)</td>
</tr>
<tr>
<td>Zero data retention, team-wide</td>
<td>Enforces the same rule on every request from the team</td>
<td>$0.10 per 1,000 billed requests</td>
</tr>
<tr>
<td>Provider or model restriction, team-wide</td>
<td>Allows or blocks named providers or models for everyone</td>
<td>$0.10 per 1,000 billed requests</td>
</tr>
<tr>
<td><code>only</code> filter, per request</td>
<td>Restricts one request to named providers</td>
<td>✓ No extra cost</td>
</tr>
<tr>
<td>Regional endpoint (EU or US)</td>
<td>Receives your requests in the EU or the US</td>
<td>5% of the request's inference cost (Pro and Enterprise plans only)</td>
</tr>
<tr>
<td>BYOK with "No Fallback to Vercel Keys"</td>
<td>Never falls back to Vercel's keys if yours fail</td>
<td>$0.20 per 1,000 BYOK requests</td>
</tr>
</tbody>
</table></div></section>

<section class="card" id="what-does-a-chatbot-actually-pay-through-the-gateway"><div class="pill">Worked example</div><h2>What does a chatbot actually pay through the gateway?</h2><p>For the same tokens, the gateway bill equals the provider bill until you switch on add-ons. In the example below, team-wide zero data retention adds 15% to a small bot's monthly bill, while the per-request version of the same protection adds nothing.</p>
<p>Take a doubt-solving chatbot for a Bengaluru coaching institute. It handles 3,00,000 requests a month, and at the model's list price its tokens cost $200 a month. The rupee figures use an assumed rate of ₹90 per US dollar; use the rate on your card statement.</p>
<div class="tbl"><table>
<thead>
<tr>
<th>Set-up</th>
<th>Monthly bill</th>
<th>Approx. in ₹</th>
</tr>
</thead>
<tbody>
<tr>
<td>Provider's own API, direct</td>
<td>$200</td>
<td>₹18,000</td>
</tr>
<tr>
<td>AI Gateway, default settings</td>
<td>$200 (plus any card processing fee)</td>
<td>₹18,000</td>
</tr>
<tr>
<td>AI Gateway + zero data retention per request</td>
<td>$200</td>
<td>₹18,000</td>
</tr>
<tr>
<td>AI Gateway + regional EU endpoint (5%, Pro or Enterprise plan)</td>
<td>$200 + $10 = $210</td>
<td>₹18,900</td>
</tr>
<tr>
<td>OpenRouter, for comparison (5.5% fee on credit purchases)</td>
<td>$200 + $11 = $211</td>
<td>₹18,990</td>
</tr>
<tr>
<td>AI Gateway + team-wide zero data retention (300 × $0.10)</td>
<td>$200 + $30 = $230</td>
<td>₹20,700</td>
</tr>
</tbody>
</table></div>

<p>The gateway is free on tokens; you pay for the controls you switch on. A team-wide switch is billed on every request, so if only one part of your app handles sensitive data, set zero data retention on those requests instead. Look up per-model token prices on the AI Gateway model list before you estimate.</p></section>

<section class="card" id="how-do-you-call-the-ai-gateway-with-the-ai-sdk"><div class="pill">Hands-on: TypeScript</div><h2>How do you call the AI Gateway with the AI SDK?</h2><p>Install the <code>ai</code> package on Node.js 22 or later, set the <code>AI_GATEWAY_API_KEY</code> environment variable, and pass a model string such as <code>'google/gemini-3.6-flash'</code> to <code>generateText</code>. The AI SDK sends plain model strings through the AI Gateway by default, so there is no provider set-up.</p>
<p><strong>Step 1: get a key.</strong> In the Vercel dashboard, open <strong>AI Gateway</strong>, create an API key, and add a payment method so the free credit activates.</p>
<p><strong>Step 2: set up a project.</strong> AI SDK 7 needs Node.js 22 or later and ES modules. <code>tsx</code> runs TypeScript files directly.</p>
<div class="code"><div class="fname">Terminal (macOS or Linux)</div><pre><code>node --version            # must print v22 or later
mkdir vercel-ai-demo &amp;&amp; cd vercel-ai-demo
npm init -y
npm pkg set type=module
npm install ai@7 zod
npm install -D tsx
export AI_GATEWAY_API_KEY=&quot;paste-your-key-here&quot;</code></pre></div>

<div class="code"><div class="fname">PowerShell (Windows)</div><pre><code>node --version
mkdir vercel-ai-demo; cd vercel-ai-demo
npm init -y
npm pkg set type=module
npm install ai@7 zod
npm install -D tsx
$env:AI_GATEWAY_API_KEY = &quot;paste-your-key-here&quot;</code></pre></div>

<p><strong>Step 3: make your first call.</strong> The script asks one question and prints the answer, the token counts and the cost the gateway reports.</p>
<div class="code"><div class="fname">first_call.ts</div><pre><code>import { generateText } from 'ai';

const result = await generateText({
  model: 'google/gemini-3.6-flash',
  prompt:
    'In two sentences, explain what a GST invoice is to a first-year commerce student.',
});

console.log(result.text);
console.log('Input tokens:', result.usage.inputTokens);
console.log('Output tokens:', result.usage.outputTokens);
console.log('Gateway cost (USD):', result.providerMetadata?.gateway?.cost ?? 'not reported');</code></pre></div>

<p>Run it with <code>npx tsx first_call.ts</code>. Expected output (the wording and numbers will differ):</p>
<div class="code"><div class="fname">Output</div><pre><code>A GST invoice is a bill that records a sale and the GST charged on it. ...
Input tokens: ...
Output tokens: ...
Gateway cost (USD): ...</code></pre></div>

<p>If you get an error that names the free tier, that model is not in the free subset. Pick any model from the free-tier list on the AI Gateway models page and change the <code>model</code> line.</p>
<p><strong>Step 4: get structured data, with fallbacks.</strong> Real apps rarely want a paragraph back; they want fields they can store. This script sorts support tickets into a fixed set of categories using a Zod schema, a small TypeScript library that describes the shape the answer must have. The <code>providerOptions.gateway.models</code> list names backup models that the gateway tries, in order, if the first model fails.</p>
<div class="code"><div class="fname">classify_tickets.ts</div><pre><code>import { generateText, Output } from 'ai';
import { z } from 'zod';

const Ticket = z.object({
  category: z.enum(['refund', 'batch-change', 'certificate', 'technical', 'other']),
  urgency: z.enum(['low', 'medium', 'high']),
  summary: z.string().describe('One line, under 15 words'),
});

const tickets = [
  'Paid ₹45,000 yesterday but the payment page showed an error. Money is debited. Please help urgently.',
  'Can I move from the weekday evening batch to the Saturday batch from next month?',
  'My course certificate has my name spelt wrong. Need it corrected before my interview on Friday.',
];

for (const message of tickets) {
  const result = await generateText({
    model: 'google/gemini-3.6-flash',
    instructions: 'You sort support tickets for an Indian training institute.',
    prompt: message,
    output: Output.object({ schema: Ticket }),
    providerOptions: {
      gateway: { models: ['anthropic/claude-sonnet-5', 'openai/gpt-6-astra'] },
    },
  });

  console.log(result.output);
}</code></pre></div>

<p>Expected output (summaries will be worded differently, but categories should match):</p>
<div class="code"><div class="fname">Output</div><pre><code>{ category: 'refund', urgency: 'high', summary: '...' }
{ category: 'batch-change', urgency: 'low', summary: '...' }
{ category: 'certificate', urgency: 'high', summary: '...' }</code></pre></div>

<p>A backup model can sort tickets differently from your first choice, so run your test tickets through every model in the list before you rely on it. Our guide to <a href="/aihelpcenter/genai-llm/how-to-evaluate-llm-applications">evaluating LLM applications</a> shows how. For the next step after structured output, letting the model call tools in a loop, see <a href="/aihelpcenter/genai-llm/build-your-first-ai-agent-python-langgraph">how to build your first AI agent</a>.</p>
<div class="callout warning"><div class="eyebrow">Avoid</div><p>Most AI SDK tutorials online were written for version 5 or 6. In AI SDK 7, <code>system</code> became <code>instructions</code> and <code>stepCountIs</code> became <code>isStepCount</code>. On AI SDK 6, the top-level <code>reasoning</code> option is silently ignored: no error, and no reasoning happens. Check which version a tutorial uses before you copy it.</p></div>

<p>AI SDK 5 is now deprecated on the gateway. It keeps working only with models and providers available before 8 January 2027, and teams that started using the gateway on or after 4 November 2026 cannot use it at all.</p></section>

<section class="card" id="how-do-you-use-the-vercel-ai-gateway-from-python"><div class="pill">Hands-on: Python</div><h2>How do you use the Vercel AI Gateway from Python?</h2><p>Use the standard OpenAI Python library with <code>base_url="https://ai-gateway.vercel.sh/v1"</code> and your AI Gateway key. Gateway-only options such as fallback models go in <code>extra_body</code>, and <code>response.model</code> tells you which model actually answered.</p>
<p>Run <code>pip install openai</code> and set <code>AI_GATEWAY_API_KEY</code> as in Step 2. This script asks one question with two fallback models and turns the gateway's error codes into plain instructions.</p>
<div class="code"><div class="fname">gateway_fallback.py</div><pre><code>import os

import openai
from openai import OpenAI

client = OpenAI(
    api_key=os.environ[&quot;AI_GATEWAY_API_KEY&quot;],
    base_url=&quot;https://ai-gateway.vercel.sh/v1&quot;,
)

WHAT_TO_DO = {
    401: &quot;Key missing or revoked. Create a new AI Gateway key.&quot;,
    402: &quot;No credit balance, or a budget limit was hit. Top up or raise the budget.&quot;,
    403: &quot;Model not on the free tier, team restriction, or card verification pending.&quot;,
    429: &quot;Rate limited. Wait a few seconds and retry.&quot;,
}

try:
    response = client.chat.completions.create(
        model=&quot;google/gemini-3.6-flash&quot;,
        messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;Give one tip for a mock interview.&quot;}],
        extra_body={&quot;models&quot;: [&quot;anthropic/claude-sonnet-5&quot;, &quot;openai/gpt-6-astra&quot;]},
    )
    print(response.choices[0].message.content)
    print(&quot;Answered by:&quot;, response.model)
    print(&quot;Tokens:&quot;, response.usage.prompt_tokens, &quot;in,&quot;, response.usage.completion_tokens, &quot;out&quot;)
except openai.APIStatusError as err:
    print(f&quot;HTTP {err.status_code}:&quot;, WHAT_TO_DO.get(err.status_code, err.message))</code></pre></div>

<p>Expected output when the first model is healthy:</p>
<div class="code"><div class="fname">Output</div><pre><code>Practise your answers out loud and time each one. ...
Answered by: google/gemini-3.6-flash
Tokens: ... in, ... out</code></pre></div>

<p>If the first model fails, "Answered by" shows the backup that served the request instead. Expected output when the account has no credit left:</p>
<div class="code"><div class="fname">Output</div><pre><code>HTTP 402: No credit balance, or a budget limit was hit. Top up or raise the budget.</code></pre></div>

<p>The OpenAI library already retries a 429 twice with a short wait before raising the error, so by the time you see one, slow down. Vercel also has an AI SDK for Python, which needs Python 3.12 or later, but it is in public beta, so the OpenAI library is the safer choice for production code today.</p></section>

<section class="card" id="what-happens-to-your-data-on-the-vercel-ai-gateway"><div class="pill">Privacy</div><h2>What happens to your data on the Vercel AI Gateway?</h2><p>The AI Gateway does not store your prompts or responses: they are deleted once the request completes, and Vercel does not train on them. It does keep metadata about each request, such as model, provider, tokens, cost and routing attempts, and the provider that runs the model has its own retention policy.</p>
<p>Vercel's no-retention promise covers the gateway hop, not the provider's servers. To cover the whole path, use the gateway's controls:</p>
<ul>
<li><strong>Zero data retention (ZDR)</strong> sends requests only to providers that have agreed not to retain or train on prompt data. Per request it costs nothing extra; team-wide it costs $0.10 per 1,000 requests. Hobby teams need purchased credits for ZDR, because free credits do not count.</li>
<li><strong>Disallow prompt training</strong> routes only to providers that will not train on your data.</li>
<li><strong>Regional inference</strong> pins requests to the US, the EU, Australia or Japan where a model supports it, at the provider's regional price, which can be higher. Vercel lists no India region, which matters if your contract or the DPDP Act review at your company says data must be processed in India.</li>
<li><strong>Logs</strong> show routing details for 30 days, without prompt content.</li>
</ul>
<div class="callout best-practice"><div class="eyebrow">Best practice</div><p>Before sending learner or customer data through any gateway, remove names, phone numbers, Aadhaar and PAN numbers from the prompt. Then turn on zero data retention for the requests that still carry personal data.</p></div></section>

<section class="card" id="should-you-use-vercel-ai-gateway-openrouter-or-a-provider-di"><div class="pill">Decision guide</div><h2>Should you use Vercel AI Gateway, OpenRouter or a provider directly?</h2><p>Use the Vercel AI Gateway when you build in TypeScript with the AI SDK or want list prices with no fee on top; use <a href="https://openrouter.ai" target="_blank" rel="noopener">OpenRouter</a> when you want free models to experiment with; call a provider directly when you only ever use that one company's models.</p>
<div class="tbl"><table>
<thead>
<tr>
<th>Criterion</th>
<th>Vercel AI Gateway</th>
<th>OpenRouter</th>
<th>Provider directly</th>
</tr>
</thead>
<tbody>
<tr>
<td>Token price</td>
<td>✓ List price, no markup</td>
<td>List price plus 5.5% on credit purchases</td>
<td>✓ List price</td>
</tr>
<tr>
<td>Free use</td>
<td>$5 monthly credit, subset of models, payment method required</td>
<td>Free model variants with daily caps</td>
<td>Varies by provider</td>
</tr>
<tr>
<td>OpenAI-compatible base URL</td>
<td>✓ <code>https://ai-gateway.vercel.sh/v1</code></td>
<td>✓ <code>https://openrouter.ai/api/v1</code></td>
<td>Only on that provider's own address</td>
</tr>
<tr>
<td>Automatic switch to another provider of the same model</td>
<td>✓ Yes</td>
<td>✓ Yes</td>
<td>✗ You build it</td>
</tr>
<tr>
<td>Backup models in one request</td>
<td>✓ <code>models</code> list</td>
<td>✓ <code>models</code> list</td>
<td>✗ You build it</td>
</tr>
<tr>
<td>Default provider in the AI SDK</td>
<td>✓ Yes</td>
<td>✗ No</td>
<td>✗ No</td>
</tr>
<tr>
<td>One bill across companies</td>
<td>✓ Yes</td>
<td>✓ Yes</td>
<td>✗ One bill per company</td>
</tr>
</tbody>
</table></div>

<div class="callout strong-opinion"><div class="eyebrow">Strong opinion</div><p>For a TypeScript team, the AI Gateway is the default choice because it costs nothing on tokens and the AI SDK already points at it. The decision flips if you need a free sandbox of many models for students or hackathons, where OpenRouter's free variants go further.</p></div></section>

<section class="card" id="when-should-you-not-use-vercel-ai"><div class="pill">Limits</div><h2>When should you not use Vercel AI?</h2><p>Skip the AI Gateway when you use one provider and already have its key and credits, when your data must be processed in India, or when nobody on the team can add an international payment method. Skip the AI SDK when your team writes Python and needs a stable library today.</p>
<ul>
<li><strong>One model company only.</strong> If your app calls only Claude and you already have an Anthropic contract, the gateway adds a network hop and a second bill for little gain. Use the AI SDK with <code>@ai-sdk/anthropic</code>.</li>
<li><strong>India data residency.</strong> The gateway's regional inference covers the US, the EU, Australia and Japan. If you must keep processing in India, you need a provider or cloud region that offers it, or a local model.</li>
<li><strong>No international card.</strong> Even the free credit needs a valid payment method on file. Indian cards often need international online payments switched on in the bank's app first.</li>
<li><strong>Python teams wanting a native SDK.</strong> The AI SDK for Python is still in public beta; use the gateway through the OpenAI library instead.</li>
<li><strong>Offline or fully private work.</strong> If prompts must never leave your machine, no cloud gateway fits. Run a model locally with <a href="https://ollama.com" target="_blank" rel="noopener">Ollama</a> or <a href="https://lmstudio.ai" target="_blank" rel="noopener">LM Studio</a>.</li>
<li><strong>Free classroom experiments.</strong> The free tier covers only part of the catalogue, with low per-model limits.</li>
</ul></section>

<section class="card" id="summary"><div class="pill">Summary</div><h2>Summary</h2><div class="check"><ul>
<li>"Vercel AI" usually means two products: the AI SDK (a free TypeScript library) and the AI Gateway (a hosted router for 400+ models)</li>
<li>Each works alone; together, a plain model string in the AI SDK routes through the gateway by default</li>
<li>The gateway charges list price per token with no markup; you pay from prepaid credits that expire after one year</li>
<li>The free credit ($5 a month) covers a subset of models, needs a payment method on file, and stops once you buy credits</li>
<li>Add-ons cost extra: team-wide ZDR or restrictions at $0.10 per 1,000 requests, regional endpoints at 5%</li>
<li>Use AI SDK 7 on Node.js 22+; tutorials written for AI SDK 5 or 6 use different option names</li>
<li>From Python, use the OpenAI library with base URL <code>https://ai-gateway.vercel.sh/v1</code> and put fallbacks in <code>extra_body</code></li>
<li>The gateway keeps no prompts, but the model provider might: turn on ZDR for requests carrying personal data</li>
</ul></div></section>

<div class="cta">
<p><strong>Find your knowledge gaps on this topic.</strong> Start your PrepAI Diagnose. It takes a few minutes and tells you which generative AI concepts to revisit before your next interview or project.</p>
<a class="btn" href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">Start your PrepAI Diagnose</a>
<p style="margin-top:14px">This article gets you calling models through one gateway. Our <strong>Advanced Generative AI Course</strong> is where you build complete applications on top: retrieval over your own documents, agents with tools, and evaluation, with a trainer reviewing what you build.</p>
<a class="btn alt" href="/courses/generative-ai-course">See the course modules</a>
</div>

<section class="card" id="faq"><div class="pill">FAQ</div><h2>Frequently asked questions</h2><h3>Is the Vercel AI SDK free?</h3><p>Yes. The AI SDK is open source under the Apache 2.0 licence and free to use. You pay only for the models you call, either through the Vercel AI Gateway or directly to a provider such as OpenAI or Anthropic.</p>
<h3>Is the Vercel AI Gateway free?</h3><p>Partly. Every Vercel team gets $5 of free credit a month, which covers a subset of models with lower rate limits, after adding a valid payment method. Beyond that you buy credits, and tokens are charged at the provider's list price with no markup.</p>
<h3>Do I need to host my app on Vercel to use the AI Gateway?</h3><p>No. An AI Gateway API key works from local development, CI or any cloud. You need a Vercel account to create the key and manage billing, but not a Vercel project or deployment.</p>
<h3>Can I use the Vercel AI Gateway with Python?</h3><p>Yes. Use the OpenAI or Anthropic Python library and change the base URL to <code>https://ai-gateway.vercel.sh/v1</code> (OpenAI) or <code>https://ai-gateway.vercel.sh</code> (Anthropic). Vercel's own AI SDK for Python exists but is in public beta.</p>
<h3>Does the Vercel AI Gateway store my prompts?</h3><p>No. The gateway deletes prompt and response content once the request completes and Vercel does not train on it. The model provider has its own policy, so use per-request zero data retention when the request carries sensitive data.</p>
<h3>What is the difference between Vercel AI Gateway and OpenRouter?</h3><p>Both give you one key and one bill for models from many companies, with automatic failover. The Vercel AI Gateway charges list price with no fee on top and is the AI SDK's default; OpenRouter adds 5.5% when you buy credits but offers free model variants for experimenting.</p>
</section>

<section class="card" id="sources"><div class="pill">Sources</div><h2>Sources</h2><ul>
<li>Vercel. AI Gateway pricing (no markup, free and paid tiers, BYOK, add-on surcharges, auto top-up). <a href="https://vercel.com/docs/ai-gateway/pricing" target="_blank" rel="noopener">vercel.com/docs/ai-gateway/pricing</a></li>
<li>Vercel. AI Gateway FAQ (error codes, use outside Vercel, credit expiry, data retention, logs, caching, failover). <a href="https://vercel.com/docs/ai-gateway/faq" target="_blank" rel="noopener">vercel.com/docs/ai-gateway/faq</a></li>
<li>Vercel. AI Gateway product page (400+ models, regional inference regions). <a href="https://vercel.com/ai-gateway" target="_blank" rel="noopener">vercel.com/ai-gateway</a></li>
<li>Vercel. AI SDK with AI Gateway (AI SDK 6 and 7 differences, Node.js 22 requirement, AI SDK 5 deprecation dates). <a href="https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk" target="_blank" rel="noopener">vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk</a></li>
<li>Vercel. OpenAI Chat Completions configuration (model fallbacks, provider order, BYOK, caching). <a href="https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions/advanced" target="_blank" rel="noopener">vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions/advanced</a></li>
<li>Vercel. Python with AI Gateway (OpenAI and Anthropic SDK base URLs). <a href="https://vercel.com/docs/ai-gateway/sdks-and-apis/python" target="_blank" rel="noopener">vercel.com/docs/ai-gateway/sdks-and-apis/python</a></li>
<li>Vercel. AI SDK for Python (public beta, Python 3.12+). <a href="https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk-python" target="_blank" rel="noopener">vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk-python</a></li>
<li>Vercel. AI SDK repository and README. <a href="https://github.com/vercel/ai" target="_blank" rel="noopener">github.com/vercel/ai</a></li>
<li>npm. <code>ai</code> package (licence, Node.js version, release dates). <a href="https://www.npmjs.com/package/ai" target="_blank" rel="noopener">npmjs.com/package/ai</a></li>
<li>OpenRouter. Pricing (5.5% fee on standard credit purchases, free models). <a href="https://openrouter.ai/pricing" target="_blank" rel="noopener">openrouter.ai/pricing</a></li>
</ul></section>

<section class="card" id="related"><div class="pill">Keep reading</div><h2>Related articles</h2><ul>
<li><a href="/aihelpcenter/genai-llm/what-is-hugging-face">What is Hugging Face?</a></li>
<li><a href="/aihelpcenter/genai-llm/build-your-first-ai-agent-python-langgraph">Build your first AI agent in Python with LangGraph</a></li>
<li><a href="/aihelpcenter/genai-llm/how-to-evaluate-llm-applications">How to evaluate LLM applications</a></li>
<li><a href="/aihelpcenter/genai-llm/what-is-model-context-protocol-mcp">What is MCP (Model Context Protocol)?</a></li>
</ul>
<p>More in <a href="/aihelpcenter/ai-platforms-ecosystem">AI Platforms &amp; Ecosystem</a>.</p></section>
</main>
<aside><div class="stick"><nav class="box" aria-label="Article roadmap"><div class="lbl">ROADMAP</div><a href="#what-is-vercel-ai">What is Vercel AI?</a><a href="#do-you-need-both-the-ai-sdk-and-the-ai-gateway">Do you need both?</a><a href="#how-much-does-the-vercel-ai-gateway-cost">What the gateway costs</a><a href="#what-does-a-chatbot-actually-pay-through-the-gateway">Worked example: a chatbot bill</a><a href="#how-do-you-call-the-ai-gateway-with-the-ai-sdk">Call it with the AI SDK</a><a href="#how-do-you-use-the-vercel-ai-gateway-from-python">Call it from Python</a><a href="#what-happens-to-your-data-on-the-vercel-ai-gateway">What happens to your data</a><a href="#should-you-use-vercel-ai-gateway-openrouter-or-a-provider-di">Gateway vs OpenRouter vs direct</a><a href="#when-should-you-not-use-vercel-ai">When not to use it</a><a href="#summary">Summary</a><a href="#faq">Frequently asked questions</a><a href="#sources">Sources</a><a href="#related">Related articles</a></nav><div class="box author"><div class="lbl">WRITTEN BY</div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a><p>Founder · AI/ML Leader</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer" aria-label="Prateek Agrawal on LinkedIn">${linkedinIcon}</a></div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a><p>Co-founder · Data/AI Consultant</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer" aria-label="Eeshani Agrawal on LinkedIn">${linkedinIcon}</a></div></div></div></aside>
</div>
`;
