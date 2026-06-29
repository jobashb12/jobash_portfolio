export const portfolioData = {
  personal: {
    name: 'Jobash Ali',
    title: 'Full Stack Software Engineer',
    subtitle: 'Building scalable web applications with modern technologies',
    location: 'Pakistan',
    email: 'jobashb12@gmail.com',
    phone: '+92 312 1400044',
    whatsapp: '+923121400044',
    resumeUrl: '/Jobash_Resume.pdf',
  },
  
  social: [
    {
      name: 'GitHub',
      url: 'https://github.com/jobashb12',
      icon: 'Github',
      label: 'GitHub',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/jobashbutt/',
      icon: 'Linkedin',
      label: 'LinkedIn',
    },
    {
      name: 'Email',
      url: 'mailto:jobashb12@gmail.com',
      icon: 'Mail',
      label: 'Email',
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/923121400044',
      icon: 'Whatsapp',
      label: 'WhatsApp',
    },
  ],

  about: {
    title: 'About Me',
    description: `I am a Full Stack Developer with 2+ years of professional experience specializing in the MERN stack. I enjoy building scalable web applications, SaaS products, offline-first distributed systems, and real-time applications.

    My experience includes designing backend architectures, REST API synchronization systems, AI integrations, and user-focused frontend applications using React.js, Node.js, Express.js, TypeScript, MongoDB, PostgreSQL, and modern web technologies.

    I am passionate about writing clean, maintainable code, solving complex engineering problems, and continuously learning new technologies.`,
  },

  stats: [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects', value: '4+' },
    { label: 'Companies', value: '3' },
    { label: 'Core Technologies', value: '20+' },
  ],

  skills: {
    title: 'Technical Skills',
    categories: [
      {
        name: 'Frontend',
        skills: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js', 'Redux Toolkit', 'TanStack Query'],
      },
      {
        name: 'Backend',
        skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'GraphQL', 'Apollo', 'BullMQ', 'Socket.IO', 'Webhooks'],
      },
      {
        name: 'Databases',
        skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Redis'],
      },
      {
        name: 'Cloud & Tools',
        skills: ['Vercel', 'Heroku', 'Cloudinary', 'Git', 'GitHub', 'Docker', 'CI/CD', 'Postman'],
      },
    ],
  },

  experience: [
    {
      id: 1,
      company: 'Trio Tech Software',
      position: 'React Developer',
      startDate: 'Aug 2024',
      endDate: 'Mar 2025',
      description: 'Worked on an e-commerce platform developing Admin Panel and User Panel with dynamic features.',
      achievements: [
        'Built Admin Panel and User Panel',
        'Developed a dynamic Mega Menu',
        'Implemented category management',
        'Integrated categories with the user website',
      ],
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
      liveUrl: 'https://www.sundialhome.com',
    },
    {
      id: 2,
      company: 'AA Solutions',
      position: 'Full Stack Developer',
      startDate: 'Apr 2025',
      endDate: 'Oct 2025',
      description: 'Designed and built a Medical Lab Management System with offline-first architecture and real-time synchronization.',
      achievements: [
        'Designed an offline-first distributed architecture',
        'Built real-time synchronization using Socket.IO',
        'Implemented role-based access control',
        'Built backend services using Node.js',
        'Implemented Observer Pattern and custom Sync Service',
        'Worked on an event-driven architecture',
      ],
      technologies: ['React', 'Node.js', 'Socket.IO', 'SQLite', 'MongoDB', 'Express.js'],
    },
    {
      id: 3,
      company: 'DigiTeam Solutions',
      position: 'Full Stack Developer (Remote)',
      startDate: 'Nov 2025',
      endDate: 'Feb 2026',
      description: 'Developed a UK HMRC Self Assessment Platform with dynamic forms and scalable backend architecture.',
      achievements: [
        'Developed dynamic tax forms',
        'Built reusable React questionnaire system',
        'Implemented conditional validation',
        'Created workflow engine',
        'Integrated BullMQ',
        'Implemented PDF generation',
        'Integrated Calendly',
      ],
      technologies: ['React.js', 'Node.js', 'BullMQ', 'PostgreSQL', 'Express.js'],
    },
  ],

  currentProject: {
    title: 'Car Auction & Bidding Platform',
    subtitle: 'Current Part-time Project',
    description: 'Developing backend APIs for a comprehensive car auction and bidding platform with scalable architecture.',
    backend: {
      technologies: ['NestJS', 'PostgreSQL'],
    },
    responsibilities: [
      'Developing backend APIs',
      'Business workflows',
      'Auction engine',
      'Bidding system',
      'Database architecture',
      'Scalable backend services',
    ],
  },

  projects: [
    {
      id: 1,
      title: 'Medical Lab Management System',
      description: 'A full-stack distributed system with offline-first architecture and real-time synchronization for medical lab management.',
      longDescription: 'Designed and built an offline-first distributed architecture with real-time synchronization using Socket.IO. Implemented role-based access control, Observer Pattern, and custom Sync Service for seamless data synchronization between SQLite and MongoDB.',
      image: '/projects/task-manager.png',
      technologies: ['React.js', 'Node.js', 'Socket.IO', 'SQLite', 'MongoDB', 'Express.js'],
      features: [
        'Offline-first architecture',
        'Real-time synchronization',
        'Role-based access control',
        'Event-driven architecture',
        'Custom Sync Service',
      ],
      featured: true,
    },
    {
      id: 2,
      title: 'UK HMRC Self Assessment Platform',
      description: 'A dynamic tax forms platform with reusable React questionnaire system and scalable backend architecture.',
      longDescription: 'Developed dynamic tax forms with reusable React questionnaire system, conditional validation, and workflow engine. Built backend APIs with BullMQ integration, PDF generation, and Calendly integration for a seamless tax assessment experience.',
      image: '/projects/ecommerce.png',
      technologies: ['React.js', 'Node.js', 'BullMQ', 'PostgreSQL', 'Express.js'],
      features: [
        'Dynamic tax forms',
        'Reusable questionnaire system',
        'Conditional validation',
        'Workflow engine',
        'PDF generation',
        'Calendly integration',
      ],
      featured: true,
    },
    {
      id: 3,
      title: 'Car Auction & Bidding Platform',
      description: 'Backend services for a car auction and bidding platform with scalable architecture and auction engine.',
      longDescription: 'Developing backend APIs for a comprehensive car auction and bidding platform. Implementing business workflows, auction engine, bidding system, and scalable database architecture using NestJS and PostgreSQL.',
      image: '/projects/analytics.jpg',
      technologies: ['NestJS', 'PostgreSQL', 'REST APIs', 'TypeScript'],
      features: [
        'Backend APIs',
        'Business workflows',
        'Auction engine',
        'Bidding system',
        'Scalable architecture',
      ],
      featured: true,
      status: 'In Progress',
    },
    {
      id: 4,
      title: 'AI Social Communication Lab',
      description: 'A real-time AI-powered communication platform with voice conversation and personalized feedback.',
      longDescription: 'Built an innovative platform where admins create communication labs and users join to have voice conversations with AI. Features live transcription, AI-generated communication feedback, and personalized improvement suggestions using OpenAI Realtime API.',
      image: '/projects/cms.jpg',
      technologies: ['Next.js', 'Supabase', 'OpenAI Realtime API', 'TypeScript'],
      features: [
        'Admin creates communication labs',
        'Users join labs',
        'Voice conversation with AI',
        'Live transcription',
        'AI-generated feedback',
        'Personalized suggestions',
      ],
      featured: true,
    },
  ],

  contact: {
    title: 'Let\'s Connect',
    description: 'I\'m always interested in hearing about new opportunities and projects. Feel free to reach out!',
    methods: [
      {
        label: 'Email',
        value: 'jobashb12@gmail.com',
        icon: 'Mail',
        href: 'mailto:jobashb12@gmail.com',
      },
      {
        label: 'Phone',
        value: '+92 312 1400044',
        icon: 'Phone',
        href: 'tel:+923121400044',
      },
      {
        label: 'WhatsApp',
        value: '+92 312 1400044',
        icon: 'Whatsapp',
        href: 'https://wa.me/923121400044',
      },
    ],
  },

  navigation: [
    { label: 'About', href: '#about', icon: 'User' },
    { label: 'Skills', href: '#skills', icon: 'Code2' },
    { label: 'Experience', href: '#experience', icon: 'Briefcase' },
    { label: 'Projects', href: '#projects', icon: 'Folder' },
    { label: 'Contact', href: '#contact', icon: 'Mail' },
  ],
}

export type PortfolioData = typeof portfolioData
