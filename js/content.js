/* content.js — every word on the site lives here. kOS (js/phone.js) renders it. */
window.KOS = {
  person: {
    name: 'Kaushal Shukla',
    first: 'Kaushal',
    role: 'AI Engineer',
    org: 'KPMG India',
    location: 'India · GMT+5:30',
    tz: 'Asia/Kolkata',
    email: 'kaushal-shukla@outlook.com',
    resume: '/images/Kaushal_Resume_AiMl.pdf',
    photo: '/images/mine_snap_1-removebg-preview.jpeg',
    links: {
      github: 'https://github.com/kaushvl',
      linkedin: 'https://www.linkedin.com/in/kaushal-shukla-ai/',
      leetcode: 'https://leetcode.com/kaushvl',
      x: 'https://twitter.com/kaushvl'
    }
  },

  tagline: 'AI engineer building LLM, RAG and audio-ML systems that actually ship.',

  now: [
    { k: 'working', v: 'Building AI & GenAI solutions for enterprise use cases at KPMG India.' },
    { k: 'learning', v: 'Agentic patterns with LangGraph & the Model Context Protocol.' },
    { k: 'reading', v: 'Papers on test-time compute and small reasoning models.' },
    { k: 'tinkering', v: 'On-device inference with llama.cpp on an M-series laptop.' }
  ],

  bio: [
    'I\'m Kaushal — an AI engineer with over two years of building production AI systems. I recently joined <a href="https://www.linkedin.com/company/kpmg-india" rel="noopener" target="_blank">KPMG India</a> as an AI engineer. Before that I was a data scientist at <a href="https://www.linkedin.com/company/nexuslink-services" rel="noopener" target="_blank">NexusLink Services</a>, where I worked across LLM applications, RAG, and audio ML.',
    'Most of what I do sits between research and infrastructure. I like the part of the job where a model finally meets real users, with all the latency, cost and reliability constraints that come with it. I write a lot of FastAPI, a lot of evaluation harnesses, and a healthy amount of glue code.',
    'Earlier, I interned at <a href="https://www.linkedin.com/company/riveredge-analytics-pvt-ltd" rel="noopener" target="_blank">RiverEdge Analytics</a>, where I built a multimodal invoice-extraction pipeline. I\'ve also shipped a handful of personal projects — they\'re in the Projects app.',
    'Outside of work I solve <a href="https://leetcode.com/kaushvl" rel="noopener" target="_blank">LeetCode</a> for fun (530-ish so far), read more ML papers than I can keep up with, and tinker with on-device inference.'
  ],

  values: [
    ['Ship measurable impact, not demos.', 'A working notebook is a third of the job.'],
    ['Production from day one.', 'Versioning, monitoring, fallbacks — built in, not bolted on.'],
    ['Smallest model that meets the bar.', 'Cost and latency are first-class metrics, not afterthoughts.'],
    ['Prompts and evals are code.', 'They get reviewed, versioned and tested like everything else.'],
    ['Write things down.', 'Future-me is the most common reader of any system I build.']
  ],

  stack: [
    ['languages', ['Python', 'SQL', 'JavaScript', 'Bash']],
    ['ml / dl', ['PyTorch', 'Transformers', 'scikit-learn', 'XGBoost']],
    ['llm / rag', ['vLLM', 'LangChain', 'LlamaIndex', 'Qdrant', 'Pinecone']],
    ['audio', ['Whisper', 'NVIDIA NeMo', 'DeepFilterNet']],
    ['backend', ['FastAPI', 'PostgreSQL', 'MongoDB', 'Redis']],
    ['infra', ['Docker', 'Kubernetes', 'AWS', 'Oracle Cloud']]
  ],

  jobs: [
    {
      org: 'KPMG India', role: 'AI Engineer', when: 'Dec 2026 — now', short: 'NOW', place: 'India',
      colors: ['#1d3fbf', '#0b1f6e'],
      summary: 'Building AI and GenAI solutions for enterprise use cases.',
      tx: [['Joined as AI Engineer', 'Dec 2026', 'new'], ['Enterprise GenAI solutions', 'in progress', 'wip']]
    },
    {
      org: 'NexusLink Services', role: 'Data Scientist', when: 'Jun 2024 — Nov 2026', short: '11/26', place: 'India',
      colors: ['#8b3dff', '#3a137a'],
      summary: 'Work spanned RAG, agents, audio ML and automation. Most projects shipped to production behind FastAPI services.',
      tx: [
        ['Enterprise RAG · hybrid search + reranking', 'query latency', '−50%'],
        ['Retrieval efficiency', 'same RAG stack', '+35%'],
        ['LLaMA Maverick on Oracle Cloud · vLLM', 'private inference', 'live'],
        ['Text-to-SQL/NoSQL chatbot', 'natural-language data access', 'shipped'],
        ['Real-time noise reduction · DeepFilterNet', 'call clarity', '+40%'],
        ['Transcription + diarization · NeMo, Whisper', 'speaker-attributed', 'shipped'],
        ['LinkedIn classification + AI outreach', 'manual BDE effort', '−70%'],
        ['Productivity assistant · email, calendar, Trello', 'internal tool', 'shipped']
      ]
    },
    {
      org: 'RiverEdge Analytics', role: 'AI/ML Intern', when: 'Jan — Apr 2024', short: '04/24', place: 'India',
      colors: ['#0fb39a', '#07574d'],
      summary: 'Built a multimodal document-processing pipeline end-to-end.',
      tx: [
        ['Invoice extraction · OCR + GPT-4 Vision', 'manual entry', '−80%'],
        ['FastAPI + MySQL backend', 'real-time processing', 'shipped'],
        ['Prompt-engineering framework', 'hard invoice layouts', '↑ acc']
      ]
    }
  ],

  projects: [
    {
      slug: 'enterprise-rag', glyph: '🔎', colors: ['#ff9a5a', '#ff3d7f'],
      title: 'Enterprise RAG & Text-to-SQL', year: '2025', role: 'Data Scientist · NexusLink', status: 'Shipped',
      tags: ['llm', 'rag', 'backend'],
      short: 'Hybrid search + reranking over messy enterprise data, with a natural-language query layer.',
      lede: 'A retrieval system over a messy enterprise corpus, with a natural-language layer that knows when to read documents and when to talk to a database.',
      stack: ['Python', 'FastAPI', 'vLLM', 'LLaMA', 'Qdrant', 'PostgreSQL', 'Oracle Cloud'],
      outcomes: [['~50%', 'lower query latency'], ['~35%', 'retrieval efficiency lift'], ['100%', 'on-prem inference']],
      quote: 'The most useful thing a RAG system can do is admit when it shouldn\'t be doing RAG.',
      body: `
<h3>The problem</h3>
<p>Teams across the business were sitting on years of documents, dashboards and operational data in different shapes — PDFs, Confluence pages, ticket histories, structured tables. Answering even a simple question often meant pinging three people and grepping a wiki. The existing search was keyword-based and routinely missed the right document, and nobody wanted to write SQL just to look up a customer.</p>
<h3>Goals</h3>
<ul>
<li>One natural-language entry point for both unstructured and structured data.</li>
<li>Privacy-compliant — no enterprise data leaving our infra.</li>
<li>Latency under a second for typical questions, well under five for the heavy ones.</li>
<li>Measurable retrieval quality, not just vibes.</li>
</ul>
<h3>Approach</h3>
<p>I built the system in three layers — a retrieval layer, a query router, and an inference layer — each one observable and individually swappable.</p>
<p>For retrieval I used <strong>hybrid search</strong>: dense embeddings in Qdrant for semantic recall, BM25 for exact-match precision, and a reranker on the top 50 candidates to compress that into the final context. Chunking was tuned per source — long-form PDFs into ~700-token overlapping windows with metadata, tickets into single conversations, and tables ingested with column-aware summaries instead of raw rows.</p>
<p>The <strong>query router</strong> is a small classifier in front of the LLM. It decides, given a question, whether to (a) run RAG over documents, (b) route to the Text-to-SQL/NoSQL path, or (c) do both and merge. This sounds simple but it was the highest-leverage decision in the whole system — most failure modes upstream became "we tried to answer a structured question with documents."</p>
<p>For inference I deployed <strong>LLaMA Maverick on Oracle Cloud with vLLM</strong>. Self-hosted gave us the privacy guarantees we needed and a predictable cost ceiling. vLLM's paged attention and continuous batching held latency steady as concurrency grew.</p>
<h3>The boring infrastructure that made it real</h3>
<ul>
<li><strong>FastAPI microservices</strong> for retrieval, routing, SQL generation and inference — each independently scalable.</li>
<li>Token-aware streaming so the UI starts rendering before the model finishes.</li>
<li>A <strong>caching layer</strong> keyed on question fingerprint + corpus version — the same question twice in five minutes costs us almost nothing.</li>
<li>Structured logs going to a small evaluation harness so we can watch retrieval quality drift over time.</li>
</ul>
<h3>What I'd do differently</h3>
<p>I'd build the query router first and the RAG pipeline second. Routing is the load-bearing piece, and skipping it forces you to make retrieval do work it was never designed for. I'd also invest in evaluation infrastructure before I felt like I needed to — by the time retrieval quality starts drifting, you want a week of historical data, not a fresh notebook.</p>`
    },
    {
      slug: 'audio-noise-reduction', glyph: '🎧', colors: ['#38d9ff', '#4b4bff'],
      title: 'Audio noise reduction & diarization', year: '2024', role: 'Data Scientist · NexusLink', status: 'Shipped',
      tags: ['audio', 'ml', 'backend'],
      short: 'Real-time pipeline that cleans noisy calls and produces speaker-attributed transcripts at scale.',
      lede: 'A real-time pipeline that cleans noisy phone calls and produces speaker-attributed transcripts at scale — built for support workflows where every word matters.',
      stack: ['Python', 'DeepFilterNet', 'NVIDIA NeMo', 'Whisper', 'FastAPI'],
      outcomes: [['~40%', 'call-clarity improvement'], ['real-time', 'concurrent streams'], ['3 stages', 'independently scalable']],
      quote: 'Most of the work in real-time ML isn\'t the model. It\'s the queueing, the backpressure, and the boring decisions about which thing waits when something else is slow.',
      body: `
<h3>The problem</h3>
<p>Call transcripts were unusable. Most of our recordings were noisy — background chatter, low-quality codecs, multiple speakers talking over each other — and the downstream NLP that depended on them (intent classification, summarisation, action extraction) was producing garbage in proportion to the garbage going in. The team needed clean audio and accurate speaker attribution, both in close to real time, across many concurrent streams.</p>
<h3>Goals</h3>
<ul>
<li>Noticeable, measurable improvement in audio quality on real calls.</li>
<li>Speaker-attributed transcripts, not just plain text.</li>
<li>Pipeline that can handle many concurrent streams without falling over.</li>
<li>Latency low enough that downstream systems can act while the call is still happening.</li>
</ul>
<h3>Approach</h3>
<p>The pipeline is three stages — enhance, transcribe, diarize — running as separate workers and stitched together with a small orchestrator. Splitting them up made each one independently debuggable and let us scale them on different schedules.</p>
<p>For <strong>noise reduction</strong> I used DeepFilterNet, a low-latency speech-enhancement model that runs well on CPU. The lift in subjective and objective quality was significant — about a ~40% improvement in call clarity by our internal scoring.</p>
<p>For <strong>transcription</strong> I ran <a href="https://github.com/openai/whisper" rel="noopener" target="_blank">OpenAI Whisper</a> with small decoding tweaks for our domain vocabulary. For <strong>diarization</strong> I used NVIDIA NeMo, which gave us reliable speaker boundaries even on overlapping speech.</p>
<p>The orchestrator pairs Whisper segments with NeMo speaker turns, resolves the edges (Whisper and NeMo disagree on segment boundaries roughly 5–8% of the time), and emits a clean stream of <code>{speaker, start, end, text}</code> events that downstream services subscribe to.</p>
<h3>Scaling decisions</h3>
<ul>
<li>Enhancement runs on CPU workers because DeepFilterNet is light enough that GPUs are wasted on it.</li>
<li>Transcription and diarization share a pool of GPU workers with priority queues — short calls jump ahead of long ones so latency stays predictable.</li>
<li>Backpressure flows the other way: when GPU workers slow down, the enhancement queue holds rather than drops audio.</li>
<li>Everything goes through FastAPI services so it's all one auth model and one observability stack.</li>
</ul>
<h3>What I'd do differently</h3>
<p>I'd invest in a small in-house quality metric earlier. We leaned on standard speech-quality metrics (PESQ, STOI) for too long when what we actually cared about was downstream task accuracy. A simple "did the intent classifier get this one right?" was a more honest signal than any signal-processing score.</p>`
    },
    {
      slug: 'smart-voicemail-llm', glyph: '📨', colors: ['#ffd25e', '#ff7a45'],
      title: 'Smart voicemail with LLM', year: '2024', role: 'Personal project', status: 'Open source',
      tags: ['llm', 'audio'], repo: 'https://github.com/Kaushvl/SmartVoiceMailUsingLLM',
      short: 'Transcribes, categorises and surfaces action items from voicemail you\'d rather skip.',
      lede: 'A weekend project that turned into something I actually use — transcribes a voicemail, classifies what it\'s about, and surfaces the action items so I don\'t have to listen.',
      stack: ['Python', 'Whisper', 'OpenAI'],
      outcomes: [],
      body: `
<p>The setup is simple: Whisper transcribes the audio, an LLM does a structured pass to extract category, urgency, sender intent and a one-line summary, and the result lands in a small inbox view. The interesting bit was the prompt — a short JSON-schema-style template that hallucinated badly until I added two in-context examples of edge cases (silent messages, multilingual snippets).</p>
<p>Mostly a reminder to myself that the unsexy 30 lines of prompt and post-processing usually do more work than the model choice.</p>`
    },
    {
      slug: 'employee-churn-predictor', glyph: '📉', colors: ['#7cf29a', '#0f9b6e'],
      title: 'Employee churn predictor', year: '2023', role: 'Personal project', status: 'Open source',
      tags: ['ml'], repo: 'https://github.com/Kaushvl/employee_churn_predictor',
      short: 'Tabular model that surfaces attrition risk before people quietly leave.',
      lede: 'A tabular model that scores attrition risk per employee so HR teams can act before someone quietly checks out.',
      stack: ['Python', 'XGBoost', 'MongoDB', 'Flask'],
      outcomes: [['87.3%', 'test accuracy'], ['top 3', 'explainers per prediction']],
      body: `
<p>Classic supervised problem — predict whether an employee leaves in the next N months from tenure, role, comp, manager and engagement features. Most of the work was feature engineering and dealing with leakage; a few seemingly innocent fields were essentially the label in disguise.</p>
<p>XGBoost landed at <strong>87.3% test accuracy</strong>, with a precision/recall trade-off tuned for HR's actual use case (false positives are cheap, false negatives miss the people you cared about). A small Flask app wraps the model with a per-employee risk view and the top three contributing features per prediction.</p>`
    },
    {
      slug: 'ai-productivity-assistant', glyph: '🎙️', colors: ['#c58bff', '#6b2bd9'],
      title: 'Voice-first productivity assistant', year: '2023', role: 'Personal project', status: 'Open source',
      tags: ['llm', 'audio'], repo: 'https://github.com/Kaushvl/AIBasedTodoAssistant',
      short: 'Voice-activated GPT-4 assistant for natural-language tasks, scheduling and small workflows.',
      lede: 'A small CLI/voice assistant that turns spoken commands into tasks, calendar events and quick lookups — built to scratch my own itch.',
      stack: ['Python', 'OpenAI', 'SpeechRecognition', 'FastAPI', 'PostgreSQL'],
      outcomes: [],
      body: `
<p>Speech goes in via the local mic, an intent classifier figures out what kind of command it is, and the right handler runs — usually a single small function with a tight prompt. Everything persists to a tiny FastAPI + Postgres backend so the same tasks show up across devices.</p>
<p>The interesting failure mode was the obvious one: a model that's a little too willing to interpret ambient noise as a command. The fix wasn't smarter — it was adding a confidence floor and an "I didn't catch that, try again" affordance. Worth remembering: knowing when not to act is half of acting well.</p>`
    },
    {
      slug: 'invoice-extraction', glyph: '🧾', colors: ['#ff8ad8', '#b4237a'], noPage: true,
      title: 'Invoice extraction with GPT-4 Vision', year: '2024', role: 'AI/ML Intern · RiverEdge Analytics', status: 'Shipped',
      tags: ['llm', 'ml', 'backend'],
      short: 'Multimodal pipeline that reads PDFs and images of invoices and outputs structured rows.',
      lede: 'Multimodal pipeline that reads PDFs and images of invoices and produces structured rows ready for the database.',
      stack: ['Python', 'GPT-4 Vision', 'OCR', 'FastAPI', 'MySQL'],
      outcomes: [['~80%', 'less manual entry']],
      body: ''
    },
    {
      slug: 'linkedin-bde-automation', glyph: '🤝', colors: ['#5ec8ff', '#1a6fd1'], noPage: true,
      title: 'LinkedIn classification & outreach automation', year: '2024', role: 'Data Scientist · NexusLink', status: 'Shipped',
      tags: ['llm', 'automation'],
      short: 'Classifies posts, extracts hiring signals, drafts personalised outreach inside a BDE workflow.',
      lede: 'Classifies LinkedIn posts, extracts hiring signals, and drafts personalised outreach — wrapped in a small BDE workflow.',
      stack: ['Python', 'Phantombuster', 'OpenAI', 'FastAPI'],
      outcomes: [['~70%', 'less manual outreach']],
      body: ''
    }
  ],

  posts: [
    { title: 'Notes on evaluating RAG systems in production', year: '2025', read: '~8 min' },
    { title: 'Shipping vLLM on Oracle Cloud — a quiet how-to', year: '2025', read: '~12 min' },
    { title: 'When not to use RAG', year: '2026', read: '~5 min' }
  ],

  uses: [
    ['Editor', [['VS Code', 'Daily driver. Vim mode on.'], ['Theme', 'Whichever isn\'t tiring my eyes this week'], ['Font', 'Geist Mono · sometimes JetBrains Mono'], ['Copilot', 'On for boilerplate, off for the load-bearing bits']]],
    ['Terminal', [['Shell', 'zsh + starship + a handful of aliases'], ['Multiplexer', 'tmux, for anything that lasts more than a coffee'], ['CLI tools', 'ripgrep, fd, fzf, bat, jq, httpie']]],
    ['ML & AI', [['Frameworks', 'PyTorch · Transformers · scikit-learn'], ['LLM serving', 'vLLM · llama.cpp on-device'], ['Retrieval', 'Qdrant for prod · Pinecone for prototypes'], ['Experiments', 'MLflow · Weights & Biases when the project asks for it'], ['Local models', 'LLaMA, Mistral, Qwen via Ollama / llama.cpp']]],
    ['Backend & infra', [['API', 'FastAPI · Uvicorn'], ['Databases', 'PostgreSQL · MongoDB · Redis'], ['Containers', 'Docker · Kubernetes when scale forces it'], ['Cloud', 'AWS · Oracle Cloud · the occasional GCP']]]
  ],

  tracks: [
    ['Gradient Descent (Slowed + Reverb)', 'Lo-Fi Llama', '3:14'],
    ['Attention Is All You Need (Acoustic)', 'The Transformers', '4:05'],
    ['Overfit — Live at the Validation Set', 'Vanishing Gradients', '2:58'],
    ['Lost in the Latent Space', 'Embedding Dimension', '3:47'],
    ['Context Window Shopping', 'Token Limit', '3:21'],
    ['Backprop Ballad', 'The Learning Rates', '4:12'],
    ['404: Sleep Not Found', 'Kaushal & the On-Call Pager', '2:31']
  ],

  jokes: [
    'I told my model a joke about overfitting. It only laughs at that one.',
    'My RAG system and I have a lot in common. We both say "according to the documents…" when we\'re not sure.',
    'Why did the neural net go to therapy? Too many unresolved layers.',
    'I asked the LLM for a shorter answer. It wrote a 600-word apology first.',
    'There are two hard problems in ML: cache invalidation, naming things, and off-by-one errors.'
  ],

  chat: [
    { q: 'What do you do?', a: ['I\'m an AI engineer at KPMG India 👋', 'I build LLM, RAG and audio-ML systems — plus the boring infrastructure that makes them survive real users.'] },
    { q: 'Show me your best work', a: ['Probably the enterprise RAG + Text-to-SQL system. ~50% lower latency, ~35% better retrieval, all on-prem.', { go: 'work', sub: 'enterprise-rag', label: 'Enterprise RAG & Text-to-SQL', meta: 'case study · 2025' }] },
    { q: 'Where have you worked?', a: ['KPMG India (now) ← NexusLink Services, 2.5 yrs as a data scientist ← RiverEdge Analytics as an intern.', 'It\'s all in my wallet. Don\'t ask.', { go: 'career', label: 'Career', meta: '3 cards · tap to open' }] },
    { q: 'What\'s your stack?', a: ['Python, PyTorch, vLLM, Qdrant, FastAPI, Postgres, Docker. The usual suspects.', 'The full list lives in Settings, like any sane phone.', { go: 'settings', label: 'Settings › Stack', meta: 'what I actually use' }] },
    { q: 'Can I see your resume?', a: ['of course — one page, no fluff.', { href: '/images/Kaushal_Resume_AiMl.pdf', label: 'Kaushal_Resume.pdf', meta: 'PDF · download', download: true }] },
    { q: 'Tell me a joke', joke: true, repeat: true },
    { q: 'Let\'s talk!', a: ['love that. email is the fastest way to reach me:', { href: 'mailto:kaushal-shukla@outlook.com', label: 'kaushal-shukla@outlook.com', meta: 'I reply within a day' }], repeat: true }
  ]
};
