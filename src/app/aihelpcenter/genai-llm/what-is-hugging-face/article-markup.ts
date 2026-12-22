// Article body for /aihelpcenter/genai-llm/what-is-hugging-face. Styles: article.module.css.
const linkedinIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

export const articleMarkup = `
<div class="crumb"><a href="/aihelpcenter">AI Help Center</a> › <a href="/aihelpcenter/genai-llm">GenAI / LLM</a> › <b>What Is Hugging Face?</b></div>
<header class="hero"><div class="hero-in"><div>
<div class="pill">GenAI / LLM · Generative AI Beginner Guides</div>
<h1>What Is Hugging Face?</h1>
<p class="sub">The Hub, model cards, what it costs, who owns it after the Nvidia deal, and the checks worth running before you download anything.</p>
<div class="meta"><span class="byline"><img class="byline-avatar" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><img class="byline-avatar" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/>By <a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a> &amp; <a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a></span><span>10 min read</span><span>Published 15 Dec 2026</span><span>Last reviewed 15 Dec 2026</span></div></div>
<div class="hcard"><div class="top">Key insight</div><div class="in"><p>GitHub stores code that you run. Hugging Face stores models that have already learned something, and like GitHub, anyone can upload to it. That second half matters more than most introductions admit.</p></div></div></div></header>

<div class="wrap"><main>
<p class="answer">Hugging Face is a website and a set of free software libraries where people share trained AI models, the data used to train them, and small demo apps. Think of it as GitHub for AI: you download a model someone else has already trained instead of training your own. Its main site is called the Hub.</p>

<section class="card" id="what-is-hugging-face"><h2>What is Hugging Face, in one paragraph?</h2>
<p><strong>Hugging Face is a company, founded in 2016, that runs the largest public library of ready-made AI models.</strong> A <strong>model</strong> here means a file of learned numbers (the result of training) that can do a task such as classifying text, transcribing speech or generating images. You download it and use it, the same way you install a package rather than writing one.</p>
<p>The company name covers three things people mix up: the <strong>Hub</strong> (the website where the files live), the <strong>libraries</strong> (free Python tools for using those files), and the <strong>company</strong> itself. Most of the time when someone says "use Hugging Face", they mean download something from the Hub using one of the libraries.</p>
</section>

<section class="card" id="the-hub"><h2>What is the Hugging Face Hub?</h2>
<p><strong>The Hub is the website at <a href="https://huggingface.co" target="_blank" rel="noopener">huggingface.co</a> where models, datasets and demo apps are stored, each in its own versioned repository.</strong> In its Fall 2026 State of Open Source report, published on 30 November 2026, Hugging Face said the Hub hosts over three million public models, one million datasets and one and a half million Spaces, with roughly two million repositories added in the first ten months of 2026.</p>
<p>Those numbers are worth holding lightly. Three million models does not mean three million useful models. It means three million uploads, most of which are experiments, forks and abandoned fine-tunes. Scale is a sign of activity, not of quality, and the rest of this article is largely about telling the difference.</p>
<figure class="diagram"><svg viewBox="0 0 720 300" role="img" aria-label="The Hugging Face Hub holds three kinds of thing: models, which are trained weights, over three million of them; datasets, examples to train and test with, over one million; and Spaces, small demo apps that run in a browser, over 1.5 million. Beneath all three sit the free Python libraries transformers, datasets and tokenizers, which read all three. Figures from Hugging Face's State of Open Source report, 30 November 2026." style="width:100%;height:auto"><g font-family="Poppins,sans-serif" font-size="12" fill="#14202b">
<rect x="10" y="26" width="700" height="34" rx="6" fill="#0b5394"/>
<text x="360" y="48" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="700" font-size="14" fill="#ffffff">huggingface.co: the Hub</text>
<rect x="10" y="76" width="224" height="112" rx="8" fill="#ffffff" stroke="#1a98cb" stroke-width="2"/>
<text x="30" y="102" font-family="Montserrat,sans-serif" font-weight="700" font-size="14">Models</text>
<text x="30" y="124" font-size="11.5" fill="#3c4a57">trained weights</text>
<text x="30" y="146" font-size="15" font-weight="700" fill="#0b5394">over 3 million</text>
<text x="30" y="170" font-size="11" fill="#556">e.g. a speech-to-text model</text>
<rect x="248" y="76" width="224" height="112" rx="8" fill="#ffffff" stroke="#1a98cb" stroke-width="2"/>
<text x="268" y="102" font-family="Montserrat,sans-serif" font-weight="700" font-size="14">Datasets</text>
<text x="268" y="124" font-size="11.5" fill="#3c4a57">examples to train and test with</text>
<text x="268" y="146" font-size="15" font-weight="700" fill="#0b5394">over 1 million</text>
<text x="268" y="170" font-size="11" fill="#556">e.g. 50,000 labelled reviews</text>
<rect x="486" y="76" width="224" height="112" rx="8" fill="#ffffff" stroke="#1a98cb" stroke-width="2"/>
<text x="506" y="102" font-family="Montserrat,sans-serif" font-weight="700" font-size="14">Spaces</text>
<text x="506" y="124" font-size="11.5" fill="#3c4a57">demo apps that run in a browser</text>
<text x="506" y="146" font-size="15" font-weight="700" fill="#0b5394">over 1.5 million</text>
<text x="506" y="170" font-size="11" fill="#556">e.g. a background remover</text>
<rect x="10" y="202" width="700" height="56" rx="8" fill="#eeeeee"/>
<text x="30" y="226" font-family="Montserrat,sans-serif" font-weight="700" font-size="13">The libraries: free Python tools that read all three</text>
<rect x="30" y="234" width="104" height="18" rx="9" fill="#ffffff"/><text x="82" y="247" text-anchor="middle" font-size="11">transformers</text>
<rect x="144" y="234" width="80" height="18" rx="9" fill="#ffffff"/><text x="184" y="247" text-anchor="middle" font-size="11">datasets</text>
<rect x="234" y="234" width="88" height="18" rx="9" fill="#ffffff"/><text x="278" y="247" text-anchor="middle" font-size="11">tokenizers</text>
<line x1="10" y1="272" x2="710" y2="272" stroke="#f7a61b" stroke-width="2"/>
<text x="10" y="290" font-size="11" fill="#556">Figures: Hugging Face, State of Open Source, 30 November 2026.</text>
</g></svg><figcaption>The Hub stores three kinds of thing; the libraries are how your code reaches them. Counts are uploads, not a measure of quality.</figcaption></figure>
</section>

<section class="card" id="models-datasets-spaces"><h2>What are models, datasets and Spaces?</h2>
<p><strong>They are the three kinds of thing the Hub stores, and each answers a different question.</strong></p>
<div class="tbl"><table>
<thead><tr><th scope="col">Criterion</th><th scope="col">Models</th><th scope="col">Datasets</th><th scope="col">Spaces</th></tr></thead>
<tbody>
<tr><td>What it holds</td><td>Trained weights plus config files</td><td>Example records, often with labels</td><td>A small running web app</td></tr>
<tr><td>What you do with it</td><td>Download and run it</td><td>Train, fine-tune or test against it</td><td>Click it and try it in a browser</td></tr>
<tr><td>Needs you to write code</td><td>✓ Usually yes</td><td>✓ Usually yes</td><td>✗ No, it runs in the page</td></tr>
<tr><td>Typical size</td><td>Megabytes to hundreds of gigabytes</td><td>Kilobytes to terabytes</td><td>Small, as it calls a model</td></tr>
<tr><td>Good first use</td><td>Try a small model for one task</td><td>Find a benchmark to test against</td><td>See what a model does before committing</td></tr>
<tr><td>Browse them at</td><td><a href="https://huggingface.co/models" target="_blank" rel="noopener">huggingface.co/models</a></td><td><a href="https://huggingface.co/datasets" target="_blank" rel="noopener">huggingface.co/datasets</a></td><td><a href="https://huggingface.co/spaces" target="_blank" rel="noopener">huggingface.co/spaces</a></td></tr>
</tbody></table></div>
<p>All three are free to browse without an account. On the models page you can filter by task, library, language and licence before you open anything, which is the fastest way to narrow three million repositories down to the handful worth reading.</p>
<p>Spaces are the most underrated of the three for a beginner. Before you download anything, you can usually find a Space running a similar model and see what its output actually looks like on your own text. That takes two minutes and saves a wasted afternoon.</p>
</section>

<section class="card" id="model-cards"><h2>What is a model card, and why read it first?</h2>
<p><strong>A model card is the documentation page attached to a model repository, and it is the single most useful thing on the Hub.</strong> It is where the uploader is supposed to state what the model was trained on, what it is for, how it performs, what licence governs it, and where it fails.</p>
<p>Read four fields before anything else:</p>
<div class="tbl"><table>
<thead><tr><th scope="col">Field</th><th scope="col">The question it answers</th><th scope="col">What a bad answer looks like</th></tr></thead>
<tbody>
<tr><td>Licence</td><td>Can you legally use this at work?</td><td>Missing, or a licence that forbids commercial use</td></tr>
<tr><td>Training data</td><td>What has it actually seen?</td><td>"Various internet sources", or nothing</td></tr>
<tr><td>Intended use and limitations</td><td>Does it fit your task?</td><td>Absent, or a copy-paste of another model's card</td></tr>
<tr><td>Evaluation</td><td>How well does it do, and measured how?</td><td>A claim with no benchmark named</td></tr>
</tbody></table></div>
<p>An empty model card is information, not an absence of it. Someone who did not write down what their model was trained on usually did not check.</p>
<div class="callout warning"><div class="eyebrow">Avoid</div><p>"Open" does not mean "free to use however you like". Licences on the Hub range from fully permissive to ones that restrict commercial use or require you to accept terms before downloading. Check the licence field before you build anything on a model, not after.</p></div>
</section>

<section class="card" id="libraries"><h2>What are the Hugging Face libraries?</h2>
<p><strong>They are free Python packages that make every model on the Hub work the same way from your code.</strong> This is the quiet reason the platform won: without them, every model would need its own loading instructions.</p>
<div class="tbl"><table>
<thead><tr><th scope="col">Library</th><th scope="col">What it does</th></tr></thead>
<tbody>
<tr><td>transformers</td><td>Loads and runs models for text, vision and audio through one consistent interface</td></tr>
<tr><td>datasets</td><td>Downloads and streams datasets without filling your disk</td></tr>
<tr><td>tokenizers</td><td>Turns text into the numbers a model expects, quickly</td></tr>
<tr><td>diffusers</td><td>The same idea for image and video generation models</td></tr>
<tr><td>accelerate</td><td>Spreads training or inference across whatever hardware you have</td></tr>
</tbody></table></div>
<p>You do not need all of these. Most people start and stay with <a href="https://huggingface.co/docs/transformers" target="_blank" rel="noopener"><code>transformers</code></a>, and reach for the others when a specific problem demands it. If you want to see what these actually do in code, our <a href="/aihelpcenter/genai-llm/fine-tuning-llms-lora-qlora">guide to fine-tuning LLMs with LoRA and QLoRA</a> is the hands-on companion to this page.</p>
</section>

<section class="card" id="is-it-free"><h2>Is Hugging Face free?</h2>
<p><strong>Downloading public models and datasets is free, and so is hosting your own public repositories.</strong> You pay when you want Hugging Face's computers to do the work instead of your own.</p>
<div class="tbl"><table>
<thead><tr><th scope="col">Criterion</th><th scope="col">Free</th><th scope="col">Paid</th></tr></thead>
<tbody>
<tr><td>Downloading public models</td><td>✓ Yes</td><td>Not needed</td></tr>
<tr><td>Hosting public models and datasets</td><td>✓ Yes</td><td>Not needed</td></tr>
<tr><td>Running a basic Space</td><td>✓ Yes, on shared CPU</td><td>✓ Faster hardware is billed hourly</td></tr>
<tr><td>Private repositories</td><td>✓ Limited</td><td>✓ Team and enterprise plans</td></tr>
<tr><td>Running models on their infrastructure</td><td>✗ No</td><td>✓ Billed by usage</td></tr>
</tbody></table></div>
<p>The cost that catches people out is not the subscription. It is the GPU you rent, by the hour, once you decide to serve a model yourself rather than call someone's API. Work that number out before you commit to self-hosting, because it is usually the deciding factor and it rarely appears in a tutorial.</p>
</section>

<section class="card" id="who-owns-it"><h2>Who owns Hugging Face now?</h2>
<p><strong>Hugging Face was an independent company until September 2026, when NVIDIA agreed to buy it.</strong> NVIDIA's filing with the US Securities and Exchange Commission states that it entered into a definitive agreement to acquire Hugging Face, Inc. on 2 September 2026, with approximately $11.9 billion payable to Hugging Face stockholders and up to approximately $1.0 billion in equity-based retention for employees joining NVIDIA. NVIDIA's public announcement the following day put the total at $12,930,300,000.</p>
<p>In that announcement, NVIDIA said Hugging Face will remain an open platform for the entire AI ecosystem, that NVIDIA compute will not be required to build on or deploy through Hugging Face, and that it will continue to support open-source and open-weight models from every model builder across multiple clouds and accelerators. NVIDIA's SEC filing records a commitment to keep the platform open, consistent with Hugging Face's existing practices.</p>
<p>Two things a careful reader should hold alongside that. These are public commitments made at announcement, not terms you can inspect or enforce yourself. And an acquisition announcement is not a completed acquisition, so check the current status before you rely on it in a document.</p>
<div class="callout rule-of-thumb"><div class="eyebrow">Rule of thumb</div><p>Nothing about the deal changes what you do today: the Hub still works the same way and the libraries are still open source. Treat it as a reason to keep a second option open for anything business-critical, not as a reason to change tools this week.</p></div>
</section>

<section class="card" id="what-to-check"><h2>What should you check before using a model from the Hub?</h2>
<p><strong>Check the licence, the file format and who uploaded it, in that order.</strong> Anyone can upload to the Hub, which is its strength and its main risk.</p>
<p>The file format matters more than beginners expect. Hugging Face's own security documentation explains that pickle, the default format for PyTorch model weights, allows dangerous arbitrary code execution attacks when a file is loaded. In other words, loading a model can run code, not just read numbers. Hugging Face developed <strong>safetensors</strong> as a safer alternative that stores weights without that risk.</p>
<p>This is not theoretical. A 2025 study of the Hub found that 44.9% of popular models still use the insecure pickle format, and that repositories containing pickle models are downloaded over 2.1 billion times per month.</p>
<p>Hugging Face does run defences. Its documentation describes malware scanning, pickle scanning and secrets scanning, plus third-party scanners from Protect AI and JFrog whose results appear on the Hub interface. Scanning reduces the risk; it does not remove it, and a scanner that has not yet seen a new technique will pass a file that a later one would flag.</p>
<div class="check"><ul>
<li>The licence permits what you intend to do, commercially if that applies</li>
<li>The model card names its training data and its limitations</li>
<li>The weights are published as safetensors rather than pickle where you have the choice</li>
<li>The uploader is an organisation or person you can identify</li>
<li>The download count and recent activity suggest other people use it</li>
<li>You have tried it in a Space, or on a handful of your own examples, before integrating it</li>
<li>You know what you would switch to if this model were removed tomorrow</li>
</ul></div>
</section>

<section class="card" id="when-you-dont-need-it"><h2>When do you not need Hugging Face?</h2>
<p><strong>Three cases, and the first covers most business projects we see.</strong></p>
<p><strong>When a commercial API would do the job.</strong> If you need a capable general-purpose language model and you are not handling data that must stay on your own machines, calling a hosted API is simpler, needs no GPU, and gets you to a working prototype in an afternoon. Self-hosting an open model is the right answer when cost at scale, data residency or offline operation demands it, not by default. Our guide to <a href="/aihelpcenter/genai-llm/rag-vs-finetuning">RAG versus fine-tuning</a> covers the related question of whether you need to train anything at all.</p>
<p><strong>When the task is not a machine learning task.</strong> A surprising share of "we need an AI model" requests are solved by a database query, a rule, or a spreadsheet. Reach for a model when the rule cannot be written down.</p>
<p><strong>When you cannot run what you download.</strong> A model's size on the Hub is a hardware requirement in disguise. Large open-weight models need serious GPU memory, and a laptop will not load them. Read the file sizes before you plan around a model.</p>
<div class="callout strong-opinion"><div class="eyebrow">Strong opinion</div><p>For most Indian SMEs starting out, the honest sequence is: try a hosted API first, measure what it costs you per month, and only then evaluate whether a self-hosted model from the Hub is cheaper. Teams who start with self-hosting usually spend their first month on infrastructure rather than on the problem they were hired to solve.</p></div>
</section>

<section class="card" id="summary"><h2>Summary</h2>
<div class="check"><ul>
<li>Hugging Face is a library of ready-made models, the data behind them, and demo apps</li>
<li>The Hub holds all three; the Python libraries are how your code reaches them</li>
<li>Over three million public models as of November 2026: an upload count, not a quality signal</li>
<li>The model card is the first thing to read, and the licence is the first field</li>
<li>Downloading is free; renting the hardware to serve a model is not</li>
<li>NVIDIA agreed to acquire Hugging Face in September 2026, with public commitments to keep it open</li>
<li>Prefer safetensors over pickle, and treat an unknown uploader the way you would unknown code</li>
</ul></div>
</section>

<div class="cta">
<p><strong>Find your knowledge gaps on this topic.</strong> Start your PrepAI Diagnose. It takes a few minutes and tells you which generative AI concepts to revisit before your next interview or project.</p>
<a class="btn" href="https://prepai.ivyproschool.com" target="_blank" rel="noopener">Start your PrepAI Diagnose</a>
<p style="margin-top:14px">This article explains what the platform is. Our <strong>Advanced Generative AI Course</strong> is where you use it: loading models, fine-tuning them on your own data, and deploying the result, with a trainer reviewing what you build.</p>
<a class="btn alt" href="/courses/generative-ai-course">See the course modules</a>
</div>

<section class="card" id="frequently-asked-questions"><div class="pill">FAQ</div><h2>Frequently asked questions</h2>
<h3>What is Hugging Face used for?</h3>
<p>It is used to find and download AI models someone else has already trained, along with datasets to test them against and small demo apps that show what a model does. Developers use it to avoid training a model from scratch, which is slower and far more expensive.</p>
<h3>Is Hugging Face free to use?</h3>
<p>Downloading public models and datasets is free, and hosting your own public repositories is free. You pay for private repositories beyond a limited allowance, for faster hardware behind a Space, and for running models on Hugging Face's own infrastructure.</p>
<h3>Is Hugging Face safe?</h3>
<p>The platform runs malware, pickle and secrets scanning, and publishes third-party scanner results on model pages. The risk is that anyone can upload: model weights saved in the pickle format can execute code when loaded, so prefer models published as safetensors and uploaders you can identify.</p>
<h3>Who owns Hugging Face?</h3>
<p>NVIDIA entered into a definitive agreement to acquire Hugging Face on 2 September 2026, announced publicly the next day at $12,930,300,000. NVIDIA stated that Hugging Face will remain an open platform and that NVIDIA compute will not be required to use it. Check the current completion status before relying on this.</p>
<h3>What is the difference between Hugging Face and GitHub?</h3>
<p>GitHub stores source code that runs when you execute it. Hugging Face stores trained model weights (the numeric output of training), plus datasets and demos. Both are version-controlled repositories that anyone can publish to, which is why the same caution about unknown authors applies to each.</p>
<h3>Do I need to know Python to use Hugging Face?</h3>
<p>Not to explore it. You can browse model cards and try Spaces in a browser with no code at all. To load a model into your own application you will need Python, because that is what the libraries are written for.</p>
</section>

<section class="card" id="sources"><div class="pill">Sources</div><h2>Sources</h2><ul>
<li>Hugging Face. "State of Open Source on Hugging Face: Fall 2026." 30 November 2026. <a href="https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026" target="_blank" rel="noopener">huggingface.co/blog/huggingface/state-of-os-hf-fall-2026</a></li>
<li>Hugging Face. Hub documentation: Security. <a href="https://huggingface.co/docs/hub/en/security" target="_blank" rel="noopener">huggingface.co/docs/hub/en/security</a></li>
<li>Hugging Face. Hub documentation: Pickle Scanning. <a href="https://huggingface.co/docs/hub/en/security-pickle" target="_blank" rel="noopener">huggingface.co/docs/hub/en/security-pickle</a></li>
<li>NVIDIA. "NVIDIA to Acquire Hugging Face." Jensen Huang, 3 September 2026. <a href="https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/" target="_blank" rel="noopener">blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/</a></li>
<li>NVIDIA Corporation. Form 8-K, filed 2 September 2026. US Securities and Exchange Commission. <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000078/nvda-20260902.htm" target="_blank" rel="noopener">sec.gov: nvda-20260902</a></li>
<li>"PickleBall: Secure Deserialization of Pickle-based Machine Learning Models." arXiv:2508.15987, 2025. <a href="https://arxiv.org/abs/2508.15987" target="_blank" rel="noopener">arxiv.org/abs/2508.15987</a></li>
</ul></section>

<section class="card" id="related-articles"><div class="pill">Keep reading</div><h2>Related articles</h2><ul>
<li><a href="/aihelpcenter/genai-llm/fine-tuning-llms-lora-qlora">Fine-tuning LLMs with LoRA and QLoRA</a></li>
<li><a href="/aihelpcenter/genai-llm/what-an-embedding-actually-is">What an embedding actually is</a></li>
<li><a href="/aihelpcenter/genai-llm/rag-vs-finetuning">RAG vs fine-tuning: when to use which</a></li>
<li><a href="/aihelpcenter/genai-llm/how-are-llms-trained">How are LLMs trained?</a></li>
<li><a href="/aihelpcenter/ai-platforms-ecosystem/what-is-vercel-ai">What is Vercel AI?</a></li>
</ul>
<p>More in <a href="/aihelpcenter/genai-llm">GenAI / LLM</a>.</p></section>
</main>
<aside><div class="stick"><nav class="box" aria-label="Article roadmap"><div class="lbl">ROADMAP</div><a href="#what-is-hugging-face">What is Hugging Face?</a><a href="#the-hub">What is the Hub?</a><a href="#models-datasets-spaces">Models, datasets and Spaces</a><a href="#model-cards">What is a model card?</a><a href="#libraries">The libraries</a><a href="#is-it-free">Is it free?</a><a href="#who-owns-it">Who owns it now?</a><a href="#what-to-check">What to check before downloading</a><a href="#when-you-dont-need-it">When you don't need it</a><a href="#summary">Summary</a><a href="#frequently-asked-questions">Frequently asked questions</a><a href="#sources">Sources</a><a href="#related-articles">Related articles</a></nav><div class="box author"><div class="lbl">WRITTEN BY</div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/prateek-agrawal.webp" alt="Prateek Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer">Prateek Agrawal</a><p>Founder · AI/ML Leader</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/prateekagrawal" target="_blank" rel="noopener noreferrer" aria-label="Prateek Agrawal on LinkedIn">${linkedinIcon}</a></div><div class="author-person"><img class="author-photo" src="/images/aihelpcenter-authors/eeshani-agrawal.webp" alt="Eeshani Agrawal"/><div class="author-info"><a href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer">Eeshani Agrawal</a><p>Co-founder · Data/AI Consultant</p></div><a class="author-linkedin" href="https://www.linkedin.com/in/eeshani-agrawal-b674045" target="_blank" rel="noopener noreferrer" aria-label="Eeshani Agrawal on LinkedIn">${linkedinIcon}</a></div></div></div></aside>
</div>
`;
