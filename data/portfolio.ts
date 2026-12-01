/**
 * Single source of truth for all site content.
 * Edit this file to update the portfolio. Keep it in sync with the CV.
 */

export const siteUrl = 'https://jobash-portfolio.vercel.app'

export const profile = {
  name: 'Jobash Ali',
  firstName: 'Jobash',
  title: 'Full Stack Engineer',
  positioning: 'Node.js · React · TypeScript · AI Integration',
  tagline:
    'I build production SaaS platforms with Node.js, React and TypeScript, and ship AI-powered features.',
  location: 'Lahore, Pakistan · Open to remote',
  availability: 'Open to Full Stack / Backend roles · Lahore or Remote',
  email: 'jobashb12@gmail.com',
  phone: '+92 312 1400044',
  phoneHref: 'tel:+923121400044',
  whatsappHref: 'https://wa.me/923121400044',
  // TODO: add the current CV as public/Jobash-Ali-Resume.pdf. The link 404s until then.
  resumeUrl: '/Jobash-Ali-Resume.pdf',
}

export const seo = {
  title: 'Jobash Ali · Full Stack Engineer (Node.js, React, TypeScript)',
  description:
    'Full Stack Engineer with 2+ years building production SaaS with Node.js, NestJS, React, TypeScript and PostgreSQL. Event-driven backends, audit logging systems and AI integration.',
  keywords: [
    'Full Stack Engineer',
    'Node.js',
    'NestJS',
    'React',
    'TypeScript',
    'PostgreSQL',
    'AI integration',
  ],
}

export type SocialId = 'github' | 'linkedin'

export const socialLinks: { id: SocialId; label: string; url: string }[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/jobashb12' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jobashbutt/' },
]

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  greeting: "Hi, I'm",
  primaryCta: 'Get in Touch',
  resumeCta: 'Download Resume',
  whatsappCta: 'WhatsApp',
}

export const about = {
  heading: 'About Me',
  paragraphs: [
    'Full Stack Engineer with 2+ years of experience building production SaaS platforms with Node.js, React and TypeScript, across both SQL (PostgreSQL) and NoSQL (MongoDB) databases. I’ve designed enterprise audit logging systems, event-driven background processing, offline-first distributed architectures, secure file pipelines and AI-powered applications. I care about clean architecture, SOLID principles and code that stays maintainable as products grow.',
  ],
  ai: {
    heading: 'How I work with AI',
    body: 'I use AI coding agents (Claude Code, Cursor) every day to ship faster, while I own the architecture, code review, testing and security decisions. AI writes code quickly; engineers make sure it’s the right code.',
  },
  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '5', label: 'Companies' },
    { value: '5+', label: 'Production Projects' },
    { value: 'AI', label: 'Integrated apps' },
  ],
}

export const skills = {
  heading: 'Technical Skills',
  groups: [
    {
      name: 'Languages & Frontend',
      items: [
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'Next.js',
        'Redux Toolkit',
        'TanStack Query',
        'Tailwind CSS',
        'HTML5',
        'CSS3',
      ],
    },
    {
      name: 'Backend & APIs',
      items: [
        'Node.js',
        'Express.js',
        'NestJS',
        'REST APIs',
        'GraphQL (Apollo)',
        'Socket.IO',
        'Webhooks',
        'BullMQ',
      ],
    },
    {
      name: 'Databases & ORMs',
      items: [
        'PostgreSQL',
        'MongoDB',
        'MySQL',
        'SQLite',
        'Redis',
        'Supabase',
        'Sequelize',
        'Prisma',
      ],
    },
    { name: 'Cloud & Storage', items: ['Cloudflare R2', 'Vercel', 'Heroku', 'Cloudinary'] },
    {
      name: 'AI Engineering',
      items: [
        'OpenAI API',
        'OpenAI Realtime API (voice)',
        'Prompt Engineering',
        'AI feedback pipelines',
      ],
    },
    {
      name: 'DevOps & Tools',
      items: ['Git', 'GitHub', 'Docker', 'CI/CD', 'Postman', 'Claude Code', 'Cursor'],
    },
  ],
}

export interface Role {
  role: string
  company: string
  workMode: string
  period: string
  context?: string
  stack?: string[]
  bullets: string[]
  link?: { label: string; url: string }
}

/** Newest first. */
export const experience: { heading: string; roles: Role[] } = {
  heading: 'Experience',
  roles: [
    {
      role: 'Full Stack Developer',
      company: 'The Kalculators',
      workMode: 'On-site, Lahore',
      period: 'Sep 2026 – Present',
      context:
        'Product: Synkli, a live practice management SaaS for Australian accounting firms (Employee Portal, Client Portal, Mobile App).',
      stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize'],
      bullets: [
        'Architecting an enterprise-grade audit & activity logging engine across core modules (Jobs, Tasks, Clients) and their nested sub-modules, with entity root & ancestry tracking (e.g. Task → Checklist → Checklist Item).',
        'Designed relationship-aware log propagation, so events reach every related entity’s timeline, including linked-client scenarios where related clients receive only scoped events.',
        'Introduced causation tracking (causation IDs) to chain cascading events, plus origin tracking (Client vs Employee).',
        'Write-time computation: summaries, attachment metadata, relationships and filter keys stored as structured JSON snapshots, keeping reads fast.',
        'Granular module/sub-module filtering with bulk create, update and delete support.',
      ],
    },
    {
      role: 'Full Stack Developer (Contract)',
      company: 'Confidential Client',
      workMode: 'Remote',
      period: 'Mar 2026 – Aug 2026',
      context: 'Project: Car Auction & Bidding Platform.',
      stack: ['NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Cloudflare R2'],
      bullets: [
        'Backend of a scalable car auction & bidding platform with a modular architecture: user management, dealer onboarding, auction workflows.',
        'Role-based authentication & authorization and a secure dealer verification workflow (Customer → Dealer via compliance documents).',
        'Cloudflare R2 pre-signed URLs for direct client-side uploads.',
        'Event-driven document pipeline with Redis and BullMQ: asynchronous ClamAV virus scanning, storage validation and metadata persistence; malicious files are rejected and deleted automatically.',
      ],
    },
    {
      role: 'Full Stack Developer (Contract)',
      company: 'DigiTeam Solutions',
      workMode: 'Remote',
      period: 'Nov 2025 – Feb 2026',
      context: 'Project: Pre-MTD Self Assessment application integrated with HMRC.',
      bullets: [
        'Supports dynamic UK tax forms (SA100, SA102, SA103, SA110) for employment, benefits and directorship.',
        'Reusable dynamic questionnaire system and section-driven workflow engine in React with conditional fields, validation and real-time computed fields.',
        'Custom React hooks for form state and submission; BullMQ background jobs for delayed HMRC API responses; PDF generation and Calendly scheduling.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'AA Solutions',
      workMode: 'On-site',
      period: 'Apr 2025 – Oct 2025',
      context: 'Project: Offline-First Lab Management System (Electron).',
      stack: ['Electron', 'React', 'Node.js', 'SQLite', 'MongoDB'],
      bullets: [
        'Offline-first distributed architecture: each Electron node keeps a fully replicated dataset, minimizing downtime and preventing data loss without internet.',
        'Real-time bi-directional sync engine (live-to-local, local-to-live) with Socket.IO, the Observer Pattern and a custom Syncer Service.',
        'Permission-based access control with data consistency across nodes.',
      ],
    },
    {
      role: 'React Developer',
      company: 'Trio_Tech Software',
      workMode: 'On-site',
      period: 'Aug 2024 – Mar 2025',
      bullets: [
        'Admin and User panels of a live e-commerce platform.',
        'Dynamic mega menu that lets admins manage product categories, reflected automatically in the user-facing header.',
      ],
      link: { label: 'sundialhome.com', url: 'https://www.sundialhome.com' },
    },
  ],
}

export const education = {
  heading: 'Education',
  degree: 'B.S. Computer Science',
  school: 'Government College University, Faisalabad',
  year: '2024',
}

export type ProjectIcon = 'audit' | 'voice' | 'auction' | 'tax' | 'sync'

export interface Project {
  title: string
  kind: 'Work project' | 'Personal project' | 'Contract work'
  icon: ProjectIcon
  tags: string[]
  description?: string
  /** Rendered as a full-width case study. Architecture only: no client data or code. */
  caseStudy?: { heading: string; points: string[] }[]
  /** Path to a real screenshot in /public (16:9). A generated card is shown without one. */
  image?: string
  link?: { label: string; url: string }
  /** Shows the "Private / NDA" label. */
  isPrivate?: boolean
}

export const projects: { heading: string; privateLabel: string; items: Project[] } = {
  heading: 'Featured Projects',
  privateLabel: 'Private / NDA',
  items: [
    {
      title: 'Synkli Audit & Activity Logging Engine',
      kind: 'Work project',
      icon: 'audit',
      tags: ['Node.js', 'Express.js', 'PostgreSQL', 'Sequelize', 'Event-driven design'],
      caseStudy: [
        {
          heading: 'Problem',
          points: [
            'Synkli is a live practice management SaaS for Australian accounting firms. Activity happens across core modules (Jobs, Tasks, Clients) and their nested sub-modules, and each event has to reach every related entity’s timeline, while linked clients see only the events scoped to them.',
          ],
        },
        {
          heading: 'Design',
          points: [
            'An audit & activity logging engine with entity root and ancestry tracking (e.g. Task → Checklist → Checklist Item).',
            'Relationship-aware log propagation to every related entity’s timeline, with scoped events for related clients in linked-client scenarios.',
          ],
        },
        {
          heading: 'Key decisions',
          points: [
            'Causation IDs chain cascading events; origin tracking records Client vs Employee.',
            'Write-time computation: summaries, attachment metadata, relationships and filter keys are stored as structured JSON snapshots.',
          ],
        },
        {
          heading: 'Result',
          points: [
            'Reads stay fast because the heavy computation happens at write time.',
            'Granular module and sub-module filtering, with support for bulk create, update and delete.',
          ],
        },
      ],
      link: { label: 'Product site', url: 'https://synkli.com.au/' },
    },
    {
      title: 'Social Lab: AI-Powered English Communication Platform',
      kind: 'Personal project',
      icon: 'voice',
      description:
        'Real-time voice conversations with an AI using the OpenAI Realtime API with live transcripts; AI feedback on strengths and areas to improve; admin portal to create communication labs; Supabase auth, database and realtime.',
      tags: ['Next.js', 'React', 'Supabase', 'OpenAI Realtime API'],
      // TODO: add `image` (real screenshot) and `link` (live demo or repository).
    },
    {
      title: 'Car Auction & Bidding Platform',
      kind: 'Contract work',
      icon: 'auction',
      description:
        'Modular backend for user management, dealer onboarding and auction workflows, with direct-to-storage uploads and an event-driven pipeline that virus-scans documents.',
      tags: ['NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Cloudflare R2', 'ClamAV'],
      isPrivate: true,
    },
    {
      title: 'HMRC Self Assessment Platform',
      kind: 'Contract work',
      icon: 'tax',
      description:
        'Pre-MTD Self Assessment application with dynamic UK tax forms, a reusable questionnaire and workflow engine, background jobs for delayed HMRC responses and PDF generation.',
      tags: ['React', 'Node.js', 'BullMQ', 'PDF generation'],
      isPrivate: true,
    },
    {
      title: 'Offline-First Lab Management System',
      kind: 'Work project',
      icon: 'sync',
      description:
        'Electron application where each node keeps a fully replicated dataset and syncs in both directions in real time, so work continues without internet.',
      tags: ['Electron', 'React', 'Node.js', 'Socket.IO', 'SQLite', 'MongoDB'],
      isPrivate: true,
    },
    // Not shown yet. Uncomment when it is ready (and add 'assistant' to ProjectIcon
    // plus an icon for it in components/Projects.tsx).
    // {
    //   title: 'AI Audit Log Assistant',
    //   kind: 'Personal project',
    //   icon: 'assistant',
    //   description:
    //     'Natural-language questions over audit logs using LLM tool calling + pgvector.',
    //   tags: [],
    // },
  ],
}

const linkedInActivity = 'https://www.linkedin.com/in/jobashbutt/recent-activity/all/'

export const writing = {
  heading: 'Writing',
  intro: 'Guides I’ve published on LinkedIn.',
  linkLabel: 'Read on LinkedIn',
  // TODO: replace each `url` with the exact LinkedIn post URL.
  posts: [
    {
      title: 'Bloom Filters Explained: Zero to Production',
      summary: '43-page visual guide',
      url: linkedInActivity,
    },
    {
      title: 'Both Store 0s & 1s: So Why Graph Databases Exist?',
      summary: '26-page guide',
      url: linkedInActivity,
    },
    {
      title: 'If AI Writes Code, What Makes You an Engineer?',
      summary: 'SLI, SLO and SLA explained',
      url: linkedInActivity,
    },
    {
      title: 'I Was Wrong About SameSite, CSRF & CORS for Years',
      // TODO: confirm or reword this one-line summary.
      summary: 'A guide to SameSite, CSRF and CORS',
      url: linkedInActivity,
    },
  ],
}

export const contact = {
  heading: 'Let’s Connect',
  intro:
    'I’m open to Full Stack and Backend roles. Send a message or reach me directly.',
  methods: [
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      action: 'Send email',
    },
    { id: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref, action: 'Call' },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: profile.phone,
      href: profile.whatsappHref,
      action: 'Open WhatsApp',
    },
  ] as const,
  form: {
    heading: 'Send me a message',
    submit: 'Send Message',
    sending: 'Sending…',
    success: 'Thanks, your message has been sent.',
    failure: 'Your message could not be sent. Please email me directly at',
  },
}

export const footer = {
  builtWith: 'Built with Next.js & Tailwind CSS.',
  linksHeading: 'Quick Links',
  contactHeading: 'Get in Touch',
}
