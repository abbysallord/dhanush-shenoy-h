export const PROFILE = {
  name: { first: 'Dhanush', last: 'Shenoy H' },
  role: 'Software Engineer & Independent Builder',
  resumeRole: 'Software Engineer',
  email: 'dshenoyh@gmail.com',
  phone: '+91 6360869590',
  github: 'https://github.com/abbysallord',
  linkedin: 'https://linkedin.com/in/dhanush-shenoy-h',
  website: 'https://www.dshenoyh.in',
  location: 'Mangaluru, India',
  tagline: 'Full-stack web apps, developer tools & LLM systems',
  resumeUrl: '/Dhanush_Shenoy_H_Resume.pdf',
  resumeUpdated: 'December 2026',
  summary:
    'Software engineer who ships to real users: Shenoy, an AI assistant people message and call; two developer CLIs with 2,500+ npm downloads; and a clinic website generator at NxtWave. Full-stack TypeScript, Python and LLM systems.',
  bio: 'I take ideas from first commit to real users. Right now: an AI assistant you can message or call, and a clinic website generator at NxtWave.',
  about: [
    'I study CSE (AI) at YSET, work as a software engineer at NxtWave, and run Anvaya, a small studio where I build Shenoy.',
    'I like the moment an idea meets real users. I measure what I ship, and I would rather send you a live link than a slide.',
  ],
};

export const STATS = [
  { value: '2,500+', label: 'npm downloads across two CLIs' },
  { value: '26', label: 'people using Shenoy' },
  { value: 'Top 90', label: 'of 75,000 teams, OpenAI Buildathon' },
];

export const SKILLS_CATEGORIZED = [
  { cat: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { cat: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { cat: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'AWS Lambda'] },
  { cat: 'Databases', items: ['PostgreSQL (Supabase)', 'MongoDB'] },
  { cat: 'AI & LLM', items: ['LangGraph', 'LangChain', 'LangSmith', 'RAG', 'ChromaDB', 'Amazon Bedrock AgentCore'] },
  { cat: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Vercel'] },
];

export const EXPERIENCES = [
  {
    period: 'Sep 2026 – Present',
    role: 'Software Engineering Intern',
    company: 'NxtWave Disruptive Technologies Pvt. Ltd.',
    companyNote: 'MINT Program',
    type: 'Internship',
    stack: ['TypeScript', 'React', 'AWS Lambda', 'Amazon Bedrock AgentCore', 'Playwright'],
    bullets: [
      'Building an AI website generator for clinics: a clinic\'s profile becomes a multi-page site that staff edit by chat, with version restore.',
      'Unlike general vibe-coding tools, it builds only from the clinic\'s verified profile data and checks each version before release.',
      'Added guardrails and per-site cost tracking; built a benchmark that tests each release in three browsers with Lighthouse and axe.',
    ],
  },
  {
    period: 'Sep 2026 – Present',
    role: 'Founder',
    company: 'Anvaya',
    companyNote: 'websites, 3D walkthroughs, AI products',
    type: 'Founder',
    stack: ['Next.js', 'Three.js', 'Node.js', 'Gemini API'],
    bullets: [
      'Started a studio that builds websites and 3D architectural walkthroughs for businesses; designed and built its Next.js and Three.js site.',
      'Built Shenoy, the studio\'s AI assistant (see Projects). It can build a working website from a single message.',
      'Own the whole loop: product, design, engineering, deployment and outreach.',
    ],
    resumeBullets: [
      'Started a studio building websites and 3D architectural walkthroughs; built its Next.js and Three.js site.',
      'Built Shenoy, its AI assistant (see Projects); own product, design, engineering and outreach.',
    ],
  },
];

export const PROJECTS = [
  {
    id: '00',
    title: 'Shenoy',
    image: '/projects/shenoy.jpg',
    subtitle: 'Voice and chat assistant',
    summary: '“Remind me at nine to submit my assignment.” Say it on a call and Shenoy follows up in the chat you already use.',
    users: '26 users · Dec 2026',
    problem:
      'Students live in their DMs, not in productivity apps. So Shenoy lives there too.',
    bullets: [
      'Message it on Instagram, WhatsApp or Telegram, or call it: voice calls set reminders and hand tasks back to chat. 26 users.',
      'Reminders, daily briefs, follow-ups and research reports with checked sources.',
      'Gemini routing with failover and a Claude fallback; a durable queue cut p95 latency from 192s to 41s at 150 simulated users.',
    ],
    tags: ['Node.js', 'Gemini Live', 'Claude API', 'SQLite', 'Vercel'],
    live: 'https://shenoy.anvaya.agency/',
    featured: true,
    accent: '#3b5bdb',
  },
  {
    id: '01',
    title: 'CheckDk',
    package: '@checkdk/cli',
    summary: 'I built the CLI and rules engine for this team project. It flags Docker and Kubernetes configuration errors before deployment.',
    image: '/projects/checkdk.jpg',
    subtitle: 'Docker & Kubernetes validator',
    problem:
      'Broken Docker Compose and Kubernetes configs usually fail only at deploy time. CheckDk catches those mistakes before anything runs.',
    bullets: [
      'Team project that validates Docker Compose and Kubernetes configs for port conflicts, missing health probes and privilege escalation, with LLM-suggested fixes.',
      'Built the CLI and its rule-evaluation engine; published to npm (@checkdk/cli, 1,300+ downloads) and PyPI.',
      'Web app runs on AWS (S3, CloudFront, App Runner, DynamoDB). Entry for the AWS AI for Bharat Hackathon.',
    ],
    tags: ['Python', 'TypeScript', 'Node.js', 'AWS'],
    github: 'https://github.com/radheshpai87/checkDK',
    live: 'https://checkdk.app/',
    featured: true,
    accent: '#c8f542',
  },
  {
    id: '02',
    title: 'Oppy',
    package: '@dshenoyh/oppy-cli',
    summary: 'I built a terminal tool that collects internships and hackathons and ranks them against your résumé.',
    image: '/projects/oppy.jpg',
    subtitle: 'Internship & hackathon finder',
    problem:
      'Paid internships and prize hackathons are scattered across many sites. Oppy collects them in one place and ranks them against your resume.',
    bullets: [
      'Scrapes paid remote internships and prize hackathons from Unstop, Devpost, RemoteOK and We Work Remotely.',
      'Caches listings in SQLite (WAL mode) and exports a linked Markdown dashboard to any folder or Obsidian vault.',
      'Scores each listing against your resume; published on npm (@dshenoyh/oppy-cli, 1,250+ downloads) and PyPI.',
    ],
    tags: ['Python', 'SQLite', 'Node.js'],
    github: 'https://github.com/abbysallord/oppy',
    live: 'https://oppy.dshenoyh.in/',
    featured: true,
    accent: '#64c8ff',
  },
  {
    id: '03',
    title: 'Kestrel',
    summary: 'I built a research assistant that checks claims against source documents. For example, it can flag conflicting evidence in two reports.',
    image: '/projects/kestrel.jpg',
    subtitle: 'Multi-agent research assistant',
    problem:
      'Chatbots over internal docs often make up answers. Kestrel checks every claim against the source documents before it replies.',
    bullets: [
      'Four-agent LangGraph pipeline (Planner, Retriever, Verifier, Synthesizer) that answers over internal docs with citations.',
      'The Verifier labels each claim supported, partial, conflicting or unsupported, so out-of-scope questions are declined.',
      'Evaluation suite with public LangSmith traces; the Streamlit UI shows each agent working live.',
    ],
    tags: ['Python', 'LangGraph', 'ChromaDB', 'LangSmith', 'Streamlit'],
    github: 'https://github.com/abbysallord/kestrel-assistant',
    live: 'https://kestrel-assistant-qe3zplvancrfomuwrfzrs3.streamlit.app/',
    liveLabel: 'kestrel-assistant.streamlit.app',
    featured: false,
    accent: '#b642f5',
  },
];

export const EDUCATION = [
  {
    period: 'Aug 2025 – May 2029 (expected)',
    degree: 'B.Tech, Computer Science & Engineering (AI)',
    institution: 'Yenepoya School of Engineering & Technology (YSET), Mangaluru',
    note: 'CGPA: 9.05 / 10',
  },
  {
    period: '2023 – 2025',
    degree: 'Intermediate (12th)',
    institution: 'Udupi Jnanasudha PU College',
    note: 'Percentage: 91%',
  },
  {
    period: 'Completed 2023',
    degree: 'Secondary School (10th)',
    institution: 'Little Rock Indian School',
    note: 'Percentage: 91%',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Organising Committee, Code4Change National 24-Hour Hackathon',
    org: 'Project Sankalp, NSS · Yenepoya (Deemed to be University)',
    year: '2026',
    link: '/certificates/code4change-organiser.jpg',
  },
  {
    title: 'Vector Search in Practice: Semantic Search with LLMs',
    org: 'NIAT Masterclass, NxtWave',
    year: '2026',
    link: '/certificates/vector-search-masterclass.jpg',
  },
  {
    title: 'Build to Ship AI Workshop',
    org: 'NxtWave Institute of Advanced Technologies',
    year: '2026',
    link: '/certificates/build-to-ship-ai-workshop.jpg',
  },
  {
    title: 'Generative AI Mastery Workshop',
    org: 'OpenAI Academy × NxtWave',
    year: '2025',
    link: '/certificates/genai-mastery-workshop.jpg',
  },
];

export const ACHIEVEMENTS = [
  {
    id: '01',
    title: 'National Finalist, GenAI Buildathon',
    org: 'OpenAI Academy × NxtWave',
    year: '2026',
    desc: 'Top 90 of 75,000 teams; Grand Finale at the India AI Impact Summit pre-summit.',
    badge: 'Top 90 / 75,000',
    figure: '90',
    figureNote: 'of 75,000 teams',
    link: '/certificates/openai-buildathon-finalist.jpg',
    accent: '#c8f542',
  },
  {
    id: '02',
    title: 'Student of the Year',
    org: 'NIAT GRIT Awards, NxtWave',
    year: '2026',
    desc: 'Recognised for technical work, community building and hackathons.',
    badge: 'Award',
    figure: '2026',
    figureNote: 'NIAT annual award',
    photo: '/achievements/student-of-the-year.jpg',
    photoAlt: 'Dhanush receiving the Student of the Year award on stage at the NIAT GRIT Awards 2026',
    accent: '#64c8ff',
  },
  {
    id: '03',
    title: '2nd Place, Computer Science Track',
    org: 'Srinathon 2.0, Srinivas Institute of Technology',
    year: '2025',
    desc: '24-hour hackathon.',
    badge: '2nd Place',
    figure: '2nd',
    figureNote: 'CS track, 24 hours',
    link: '/certificates/srinathon-2nd-place.jpg',
    accent: '#ff9564',
  },
];

export const LEADERSHIP = [
  {
    role: 'Head, AI/ML Department',
    org: "YenTech (YSET's tech club)",
    period: 'Jan 2026 – Present',
    desc: 'Organised Openloop and Code4Change, two 24-hour national hackathons (160+ developers), and built their sites.',
  },
  {
    role: 'Technical Head',
    org: 'AWS Student Builder Group, YSET',
    period: 'Aug 2026 – Present',
    desc: 'Built TechQuest, a live challenge portal used by 200+ students; ran Git and cloud workshops for 40+.',
  },
];

export const STORY_STAGES = [
  { num: '01', title: 'Education', text: 'Second-year B.Tech CSE (AI) at Yenepoya School of Engineering & Technology, CGPA 9.05.' },
  { num: '02', title: 'Currently', text: 'Software Engineering Intern at NxtWave, building an AI website generator on AWS.' },
  { num: '03', title: 'Looking for', text: 'An interior design studio to pilot WhatsApp bookings.' },
];

export const MILESTONES = [
  {
    title: 'Small Village Roots',
    desc: 'Began journey from a small village with limited access to programming infrastructure, driven purely by technical curiosity.',
    year: '2022 & prior'
  },
  {
    title: 'Began Programming',
    desc: 'Self-taught programming fundamentals through experimentation, local scripts, and early open source tutorials.',
    year: '2023'
  },
  {
    title: 'Joined NIAT',
    desc: 'Enrolled in Yenepoya University (YSET) under Nxtwave NIAT program specializing in Computer Science (Artificial Intelligence).',
    year: '2024'
  },
  {
    title: 'First Hackathon',
    desc: 'Participated in Vibeathon by Polaris & Replit, experiencing the thrill of building prototypes under a tight 24-hour limit.',
    year: '2024'
  },
  {
    title: 'First Client Project',
    desc: 'Engineered high-performance websites for clients (such as Indhulya Website), entering the world of professional contracting.',
    year: '2025'
  },
  {
    title: 'National Hackathons',
    desc: 'Competed in 7+ major hackathons nationwide. Built several prototypes and solved coding assignments on the fly.',
    year: '2025'
  },
  {
    title: 'Organized OpenLoop',
    desc: 'Co-founded and organized OpenLoop, a technical community developer meet and hack event to nurture regional builder cultures.',
    year: '2025'
  },
  {
    title: 'Organized CODE4CHANGE',
    desc: 'Organized and managed CODE4CHANGE, a state-level hackathon bringing tech builders together for social impact projects.',
    year: '2025'
  },
  {
    title: 'OpenAI Buildathon Finalist',
    desc: 'Traveled to Delhi for the AI Impact Summit, selected as a finalist (Top 90 of 75,000 teams) pitching AgroNova.',
    year: '2026'
  },
  {
    title: 'Student of the Year',
    desc: 'Recognized as Student of the Year at NIAT for exceptional contributions to technical development, community building, and hackathons.',
    year: '2026'
  },
  {
    title: 'Currently Building AI Systems',
    desc: 'Developing scalable agentic frameworks, multi-agent systems, and developer infrastructure for real-world products.',
    year: 'Present'
  }
];

export const EXPLORING = [
  {
    title: 'AI Agents',
    desc: 'Autonomous software systems that utilize LLMs to reason, plan, and invoke actions using tools and APIs.',
    sub: 'Reasoning loops, tool-calling, reflection architectures'
  },
  {
    title: 'Multi-Agent Systems',
    desc: 'Distributed systems of specialist agents that cooperate, debate, and partition complex tasks to deliver production-grade outputs.',
    sub: 'CrewAI, LangGraph, swarm behaviors, state sharing'
  },
  {
    title: 'Developer Infrastructure',
    desc: 'Building high-performance CLI utilities, custom parsers, and sandboxed runtimes that improve local and remote engineering workflows.',
    sub: 'CLI tooling, API gateways, custom compilers'
  },
  {
    title: 'Automation',
    desc: 'Creating robust pipelines that bridge systems, automate repetitive operations, and manage web browser routing programmatically.',
    sub: 'Playwright, scraping, schedule systems, headless workflows'
  },
  {
    title: 'Backend Systems',
    desc: 'Architecting scalable backend services with ultra-low latency, focusing on thread-safety, connection pooling, and message queues.',
    sub: 'Node.js, FastAPI, PostgreSQL, Redis connection lifecycle'
  },
  {
    title: 'AI Video Generation',
    desc: 'Investigating programmatic text-to-video generation, prompt scheduling, and AI-driven asset generation pipelines.',
    sub: 'Diffusers, video synthesis APIs, frame manipulation'
  },
  {
    title: 'Open Source',
    desc: 'Contributing to packages, maintaining library packages in npm/pypi, and publishing codebases for the developer community.',
    sub: 'Npm/pypi distribution, package maintenance, public forks'
  }
];

export const HOMELAB = {
  hardware: [
    { k: 'CPU', v: 'Intel Pentium G3220', note: '2 cores at 3.0 GHz, a 2013 Haswell desktop chip' },
    { k: 'Memory', v: '8 GB', note: 'plus 8 GB compressed zram swap' },
    { k: 'Storage', v: '2 SSDs + 1 TB HDD', note: 'system on SSD, cold backups on the HDD' },
    { k: 'OS', v: 'Fedora Linux', note: 'SELinux enforcing, automatic security updates' },
    { k: 'Network', v: 'No open inbound ports', note: 'public traffic arrives through outbound-only tunnels; admin over a private mesh VPN, SSH keys only' },
  ],
  workloads: [
    { kind: 'Production', title: 'AI assistant backend', desc: 'The server behind Shenoy handles messages and calls. Hourly database snapshots, each integrity-checked before it is kept.' },
    { kind: 'Production', title: 'WhatsApp business agent', desc: 'An AI agent that answers customers on WhatsApp for Anvaya.' },
    { kind: 'Personal', title: 'Voice assistant', desc: 'Speech-to-text and text-to-speech run locally on the 2-core CPU, no cloud audio.' },
    { kind: 'Research', title: 'Public-records crawler', desc: 'A multi-day crawl for a research project, throttled to 1 request per second and capped at 30% CPU so production never notices.' },
    { kind: 'Research', title: '3D urban research API', desc: 'Backend for a 3D city research globe built on open building data.' },
    { kind: 'Automation', title: 'Scheduled jobs', desc: 'Market alerts, inbox and lead watchers, backups. Results land on my phone as push notifications.' },
    { kind: 'Self-hosted', title: 'Password vault, file sharing, sync', desc: 'Containers I would otherwise pay a subscription for.' },
  ],
  ops: ['Prometheus', 'Grafana', 'Alertmanager', 'Blackbox probes', 'node_exporter', 'SMART checks', 'Docker', 'systemd', 'SELinux'],
};
