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

const synkliUrl = 'https://synkli.com.au/'
const aalimsUrl = 'https://apps.microsoft.com/detail/9n6jn3qbnk3d'
const dealWheelsUrl = 'https://dealwheels-client.vercel.app/'
const taxBerryUrl = 'https://taxberry.co.uk/'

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
      context: 'Project: DealWheels, Car Auction & Bidding Platform.',
      link: { label: 'Live demo', url: dealWheelsUrl },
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
      context: 'Project: TaxBerry, a Pre-MTD Self Assessment application integrated with HMRC.',
      link: { label: 'taxberry.co.uk', url: taxBerryUrl },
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
      context:
        'Project: AALIMS, an Offline-First Lab Management System (Electron), live on the Microsoft Store.',
      link: { label: 'AALIMS on the Microsoft Store', url: aalimsUrl },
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

export interface ProjectImage {
  /** File in /public. */
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  title: string
  kind: string
  icon: ProjectIcon
  tags: string[]
  description?: string
  /** Rendered as a full-width case study. Architecture only: no client data or code. */
  caseStudy?: { heading: string; points: string[] }[]
  /** Real screenshots, main one first. A generated card is shown when there are none. */
  images?: ProjectImage[]
  /** Shows the "Live" badge. */
  isLive?: boolean
  /** Leave out when there is no public link: no button is rendered. */
  link?: { label: string; url: string }
}

export const projects: { heading: string; liveLabel: string; items: Project[] } = {
  heading: 'Featured Projects',
  liveLabel: 'Live',
  items: [
    {
      title: 'Synkli Audit & Activity Logging Engine',
      kind: 'Work project · The Kalculators',
      icon: 'audit',
      isLive: true,
      // Public homepage only. Never add screenshots of the private portals.
      images: [
        {
          src: '/projects/synkli-home.png',
          alt: 'Synkli public homepage headlined "Practice Management Software For Accountants"',
          width: 1600,
          height: 1000,
        },
      ],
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
      link: { label: 'Product site', url: synkliUrl },
    },
    {
      title: 'AALIMS: Offline-First Lab Management System',
      kind: 'Work project · AA Solutions',
      icon: 'sync',
      isLive: true,
      description:
        'Windows desktop LIMS for medical labs: patients, tests, samples, results, reports and billing; works offline on a local database with real-time cloud sync between devices; multi-branch, roles and permissions, audit log.',
      images: [
        {
          src: '/projects/aalims-dashboard.webp',
          alt: 'AALIMS admin dashboard showing new patients, cases, appointments and revenue',
          width: 1600,
          height: 977,
        },
        {
          src: '/projects/aalims-report.webp',
          alt: 'AALIMS summary report showing billing, discounts, collections and expenses',
          width: 1600,
          height: 974,
        },
        {
          src: '/projects/aalims-login.webp',
          alt: 'AALIMS sign-in screen for the laboratory management system',
          width: 1600,
          height: 980,
        },
      ],
      tags: ['Electron', 'React', 'Node.js', 'SQLite', 'MongoDB', 'Socket.IO'],
      link: { label: 'Microsoft Store', url: aalimsUrl },
    },
    {
      title: 'DealWheels: Car Marketplace & Live Auctions',
      kind: 'Contract work',
      icon: 'auction',
      isLive: true,
      description:
        'Car marketplace for Pakistan with verified sellers, live auctions and offers. I built the backend: NestJS + PostgreSQL modular architecture, role-based auth, dealer verification workflow, Cloudflare R2 pre-signed uploads, and a Redis + BullMQ pipeline with ClamAV virus scanning.',
      images: [
        {
          src: '/projects/dealwheels-home.png',
          alt: 'DealWheels homepage with a featured car listing and search filters',
          width: 1600,
          height: 1000,
        },
        {
          src: '/projects/dealwheels-cars.png',
          alt: 'DealWheels used car listings with filters for make, model, city and price',
          width: 1600,
          height: 1000,
        },
      ],
      tags: ['NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Cloudflare R2', 'ClamAV'],
      link: { label: 'Live demo', url: dealWheelsUrl },
    },
    {
      title: 'TaxBerry: UK Self Assessment Tax Filing Platform',
      kind: 'Contract work · DigiTeam Solutions',
      icon: 'tax',
      isLive: true,
      description:
        'Tax filing tool for UK individuals, sole traders and landlords, integrated with HMRC. I built the dynamic tax forms (SA100, SA102, SA103, SA110), the reusable questionnaire system and the section-driven workflow engine.',
      images: [
        {
          src: '/projects/taxberry-home.png',
          alt: 'TaxBerry homepage: file your UK tax return accurately, quickly and with confidence',
          width: 1600,
          height: 1000,
        },
      ],
      tags: ['React', 'Node.js', 'BullMQ', 'PDF generation', 'HMRC APIs'],
      link: { label: 'Live site', url: taxBerryUrl },
    },
    {
      title: 'Social Lab: AI-Powered English Communication Platform',
      kind: 'Personal project',
      icon: 'voice',
      description:
        'Real-time voice conversations with an AI using the OpenAI Realtime API with live transcripts; AI feedback on strengths and areas to improve; admin portal to create communication labs; Supabase auth, database and realtime.',
      // TODO: add public/projects/social-lab-home.png and an `images` entry here.
      tags: ['Next.js', 'React', 'Supabase', 'OpenAI Realtime API'],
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

const linkedInPost = (activityId: string) =>
  `https://www.linkedin.com/feed/update/urn:li:activity:${activityId}/`

export interface Post {
  title: string
  summary: string
  /** Short format label shown on the card. */
  tag?: string
  url: string
}

export const writing: { heading: string; intro: string; linkLabel: string; posts: Post[] } = {
  heading: 'Writing',
  intro: 'Guides I’ve published on LinkedIn.',
  linkLabel: 'Read on LinkedIn',
  posts: [
    {
      title: 'Bloom Filters Explained: Zero to Production',
      summary: '43-page visual guide',
      url: linkedInPost('7484727374484393984'),
    },
    {
      title: 'Both Store 0s & 1s: So Why Graph Databases Exist?',
      summary: '26-page guide',
      url: linkedInPost('7493047303549755392'),
    },
    {
      title: 'If AI Writes Code, What Makes You an Engineer?',
      summary: 'SLI, SLO and SLA explained',
      url: linkedInPost('7504765994456948736'),
    },
    {
      title: 'I Was Wrong About SameSite, CSRF & CORS for Years',
      summary: 
        'The myths I believed about SameSite cookies, CSRF and CORS, and how the three actually work together.',
      tag: '8-page carousel',
      url: linkedInPost('7483825308723425280'),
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
