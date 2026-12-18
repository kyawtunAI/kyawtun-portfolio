export const EMAIL = 'tunktkyaw@gmail.com'
export const GITHUB = 'https://github.com/kyawtunAI'
export const LINKEDIN = 'https://www.linkedin.com/in/kyaw-tun27'
export const CV = '/Kyaw_Tun_Resume.pdf'

export type Metric = { value: number; decimals?: number; prefix?: string; suffix?: string; text?: string; label: string }

export type Project = {
  id: string
  name: string
  kicker: string
  tagline: string
  desc: string
  shot: string
  url: string
  host: string
  flow?: string[]
  metrics?: Metric[]
  points: string[]
  tech: string[]
  links: { label: string; href: string; primary?: boolean }[]
}

export const projects: Project[] = [
  {
    id: 'subscription',
    name: 'K-Era SubscriptionAI',
    kicker: 'n8n · Automation',
    tagline: 'Subscription & expense automation SaaS, with n8n as the scheduler',
    desc: "Teams lose money on forgotten subscriptions and surprise renewals. This multi-tenant app tracks every SaaS, cloud and AI-API subscription. Scheduled n8n workflows send automatic budget, renewal and monthly-report alerts to each user's own Telegram bot and email.",
    shot: '/shots/subscription.jpg',
    url: 'https://subcheckai.k-era.dev',
    host: 'subcheckai.k-era.dev',
    flow: ['n8n schedule', 'secret webhook', 'Next.js API', 'Neon', 'Telegram + Email'],
    points: [
      '3 n8n workflows: daily budget check, daily renewal check (30/7/1-day buckets) and monthly spend report with month-over-month change',
      'n8n only schedules; all logic stays in the backend behind secret-protected cron endpoints',
      "Each user's Telegram bot token is encrypted at rest with AES-256-GCM; JWT auth in an httpOnly cookie",
      'The app and n8n share one Neon Postgres database in separate schemas, so persistence costs nothing extra',
    ],
    tech: ['n8n', 'Next.js 16', 'TypeScript', 'Prisma', 'Neon Postgres', 'Telegram Bot API', 'Resend', 'Vercel', 'Railway'],
    links: [
      { label: 'Live demo', href: 'https://subcheckai.k-era.dev', primary: true },
      { label: 'Source code', href: 'https://github.com/kyawtunAI/kera-n8n' },
    ],
  },
  {
    id: 'mlbb',
    name: 'K-Era MLBB Automation Platform',
    kicker: 'Automation · AI Agent',
    tagline: 'Turns account screenshots into AI-written listings and runs a Telegram bot that answers buyers 24/7',
    desc: 'Automates the whole workflow of reselling game accounts. Sellers upload screenshots. OCR and computer vision read the stats and owned skins, an LLM writes a Burmese sales listing, the seller publishes it to Telegram in one click, and a per-seller chatbot answers buyers from live inventory.',
    shot: '/shots/mlbb.jpg',
    url: 'https://mlbbautomation.k-era.dev',
    host: 'mlbbautomation.k-era.dev',
    flow: ['Screenshots', 'OCR + CV', 'Gemini listing', 'Telegram post', '24/7 buyer bot'],
    points: [
      'Multi-tenant: a supervisor process runs one isolated Telegram bot per seller and starts or stops bots automatically when tokens change',
      'A guardrail in code means the chatbot answers only from the live database and never shows Reserved or Sold accounts',
      "Hands the conversation to the human seller when it can't answer or the buyer is ready to buy",
      'Live in production: Next.js on Vercel, a Dockerized FastAPI backend and bot worker on Railway, Neon Postgres',
    ],
    tech: ['FastAPI', 'Gemini', 'Telegram Bot API', 'RapidOCR', 'OpenCV', 'Next.js', 'PostgreSQL', 'Docker', 'Railway'],
    links: [
      { label: 'Live demo', href: 'https://mlbbautomation.k-era.dev', primary: true },
      { label: 'API docs', href: 'https://api.mlbbautomation.k-era.dev/docs' },
      { label: 'Source code', href: 'https://github.com/kyawtunAI/mlbb-automation-platform' },
    ],
  },
  {
    id: 'enterprise',
    name: 'K-Era EnterpriseAI',
    kicker: 'Multi-agent · RAG',
    tagline: 'A multi-tenant AI workspace for companies',
    desc: 'Companies chat with their own documents and get a source citation on every answer. AI also plans marketing campaigns and scores and ranks job applicants through an ATS pipeline, alongside team tools for leave, messaging and announcements.',
    shot: '/shots/enterprise.jpg',
    url: 'https://enterpriseai.k-era.dev',
    host: 'enterpriseai.k-era.dev',
    flow: ['Guardrail', 'Orchestrator', 'Specialist agent', 'Verifier'],
    points: [
      "Rule-based guardrail blocks prompt injection, prompt leaks and cross-tenant requests; a verifier declines answers the documents don't support",
      'RAG pipeline: an LLM cleaning agent reformats documents without changing facts, then overlapping chunks, local embeddings, re-ranking and streamed (SSE) answers',
      "LLM scoring of applicants' CVs for the ATS pipeline",
      "Google Sign-In only; Admin/HR/Marketing/Staff roles enforced on the server; each company's data isolated",
    ],
    tech: ['LangGraph', 'FastAPI', 'Groq', 'Chroma', 'Neon Postgres', 'Google OAuth', 'Docker', 'Railway'],
    links: [
      { label: 'Live demo', href: 'https://enterpriseai.k-era.dev', primary: true },
      { label: 'Source code', href: 'https://github.com/kyawtunAI/k-era-enterpriseai' },
    ],
  },
  {
    id: 'research',
    name: 'K-Era ResearchPilot',
    kicker: 'IEEE InCIT 2026 · Multi-agent',
    tagline: 'A multi-agent RAG research assistant, backed by a peer-reviewed paper',
    desc: 'Upload papers, chat with them with citations, compare them side by side and find research gaps. Five LangGraph agents (retrieve → summarize → compare → detect gaps → report) work together. It is the reference implementation of my paper accepted at IEEE InCIT 2026.',
    shot: '/shots/research.jpg',
    url: 'https://researchpilot.k-era.dev',
    host: 'researchpilot.k-era.dev',
    flow: ['Retrieve', 'Summarize', 'Compare', 'Detect gaps', 'Report'],
    metrics: [
      { value: 0.88, decimals: 2, label: 'faithfulness' },
      { value: 0.8, decimals: 2, label: 'Recall@5' },
      { value: 0.6, decimals: 2, suffix: ' vs 0.40', label: 'multi-agent vs single prompt' },
    ],
    points: [
      'Parallel per-paper fan-out with LangGraph Send, then fan-in to a literature-review report',
      'Evaluated on 15 papers and a 45-question benchmark with an independent LLM judge',
      'Bring your own key: Groq by default, or OpenAI / OpenRouter / Gemini',
    ],
    tech: ['LangGraph', 'FastAPI', 'React', 'ChromaDB', 'PostgreSQL', 'LangSmith', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'Live demo', href: 'https://researchpilot.k-era.dev', primary: true },
      { label: 'Source code', href: 'https://github.com/kyawtunAI/k-era-researchpilot' },
    ],
  },
  {
    id: 'facelog',
    name: 'K-Era FaceLog',
    kicker: 'Computer Vision · Tool-calling AI',
    tagline: 'Face-recognition attendance with a liveness check and a bilingual AI assistant',
    desc: "Staff register with a short liveness video (blink and head turns) and then scan to check in. The owner's AI assistant answers attendance questions in English or Burmese by calling 6 fixed read-only tools. It never writes SQL and never sees faces.",
    shot: '/shots/facelog.jpg',
    url: 'https://facelogaidemo.k-era.dev',
    host: 'facelogaidemo.k-era.dev',
    flow: ['Liveness video', 'YuNet + SFace', 'pgvector match', 'Check-in', 'AI assistant'],
    metrics: [
      { value: 0.9, decimals: 1, prefix: '~', suffix: ' s', label: 'warm scan on Vercel' },
      { value: 10, suffix: ' / 10', label: 'assistant eval score' },
      { value: 7, suffix: ' days', label: 'automatic data deletion' },
    ],
    points: [
      'MediaPipe liveness runs in the browser; OpenCV YuNet + SFace embeddings matched in pgvector on the server',
      'Secured API: row-level security on all tables, signed demo sessions, Postgres-backed rate limits; 88 unit tests in CI',
      'Full version in progress: multi-tenant SaaS with HMAC-signed rotating QR codes, MiniFASNet anti-spoofing and a LangGraph assistant',
    ],
    tech: ['OpenCV', 'MediaPipe', 'pgvector', 'Groq tool calling', 'FastAPI', 'Next.js 16', 'Supabase', 'Vercel'],
    links: [
      { label: 'Live demo', href: 'https://facelogaidemo.k-era.dev', primary: true },
      { label: 'Source code', href: 'https://github.com/kyawtunAI/k-era-facelog-demo' },
    ],
  },
]

export const skills: { title: string; blurb: string; items: string[]; span?: 'wide' }[] = [
  {
    title: 'AI Automation',
    blurb: 'Workflows and bots that run without me.',
    items: ['n8n', 'low-code / no-code workflows', 'Telegram Bot API', 'webhooks', 'scheduled jobs / cron', 'Resend email', 'background workers', 'multi-tenant bot supervisors'],
    span: 'wide',
  },
  {
    title: 'AI Agents & LLMs',
    blurb: 'Agents that use tools, and checks that keep them honest.',
    items: ['LangGraph', 'LangChain', 'CrewAI', 'MCP', 'tool calling', 'guardrails & verifiers', 'prompt engineering', 'LLM evaluation', 'Groq', 'Gemini', 'OpenAI API', 'Ollama'],
    span: 'wide',
  },
  { title: 'RAG & Data', blurb: 'Answers grounded in sources.', items: ['ChromaDB', 'pgvector', 'embeddings', 're-ranking', 'citation-grounded answers', 'PostgreSQL', 'Neon', 'Supabase', 'Redis', 'Prisma', 'SQLAlchemy'] },
  { title: 'Computer Vision', blurb: 'Faces, liveness and screenshots.', items: ['OpenCV (YuNet, SFace)', 'MediaPipe', 'MiniFASNet anti-spoofing', 'RapidOCR', 'liveness detection'] },
  { title: 'Full-stack', blurb: 'The app around the model.', items: ['Python', 'FastAPI', 'Pydantic', 'pytest', 'TypeScript', 'Node.js', 'Next.js', 'React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'REST APIs', 'JWT / OAuth'] },
  { title: 'Deploy & DevOps', blurb: 'Shipped, on real domains.', items: ['Docker', 'Vercel', 'Railway', 'Render', 'Cloudflare DNS', 'GitHub Actions CI/CD', 'LangSmith tracing', 'custom domains & SSL'] },
  { title: 'ML & Deep Learning', blurb: 'The foundations.', items: ['scikit-learn', 'TensorFlow', 'PyTorch', 'Hugging Face Transformers'], span: 'wide' },
  { title: 'AI Coding Agents', blurb: 'I use them to ship faster, and I review and test what they write.', items: ['Claude Code', 'Cursor', 'Codex'], span: 'wide' },
]

export const marquee = ['n8n', 'LangGraph', 'FastAPI', 'Telegram Bot API', 'Next.js', 'pgvector', 'Gemini', 'Groq', 'OpenCV', 'MediaPipe', 'ChromaDB', 'Neon Postgres', 'Docker', 'Railway', 'Vercel', 'LangSmith', 'Supabase', 'Prisma']
