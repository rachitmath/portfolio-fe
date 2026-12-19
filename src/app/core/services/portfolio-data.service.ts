import { Injectable } from '@angular/core';
import { Project, Experience, SkillGroup, BlogPost } from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  
  readonly profile = {
    name: 'Rachit Mathur',
    title: 'Senior Full-Stack Engineer',
    tagline: 'Designing Resilient Backends, Thoughtful Interfaces & Production AI Systems',
    summary: `Senior full-stack engineer with 6+ years of experience building maintainable TypeScript products across Angular, React/Next.js, NestJS, and applied AI.`,
    email: 'rachitmath06@gmail.com',
    linkedin: 'https://www.linkedin.com/in/rachit-mathur23',
    github: 'https://github.com/rachitmath',
    location: 'Delhi, India',
    availableForWork: true,
    calendlyUrl: 'https://calendly.com/rachitmathur',
    whatsappNumber: '+918826535724'
  };

  get whatsappLink(): string {
    const digits = this.profile.whatsappNumber.replace(/\D/g, '');
    const message = encodeURIComponent('Hi Rachit, I saw your portfolio and would like to connect.');
    return `https://wa.me/${digits}?text=${message}`;
  }

  readonly services = [
    {
      id: 'fullstack',
      title: 'Full-Stack Product Engineering',
      icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>',
      problem: 'Shipping cohesive products from data model to polished UI.',
      solution: 'End-to-end TypeScript architecture across Angular, React/Next.js, Electron, and NestJS with clean state management and predictable APIs.',
      outcome: 'Maintainable codebases designed for fast iteration without sacrificing clarity.',
      stack: ['TypeScript', 'Angular', 'Next.js', 'React', 'NestJS', 'Tailwind CSS'],
      popular: false
    },
    {
      id: 'backend',
      title: 'Backend & Systems Architecture',
      icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>',
      problem: 'Keeping APIs, auth, queues, and storage reliable under real workloads.',
      solution: 'Modular NestJS services backed by PostgreSQL/Prisma, MongoDB, Redis/BullMQ queues, S3-compatible chunked storage, and containerized deployments.',
      outcome: 'Clear domain boundaries, secure auth flows, and systems built to evolve.',
      stack: ['NestJS', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'BullMQ', 'AWS S3', 'Docker'],
      popular: false
    },
    {
      id: 'ai-integration',
      title: 'Applied AI Engineering',
      icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>',
      problem: 'Turning LLM capabilities into dependable product workflows.',
      solution: 'Server-side prompt pipelines, structured JSON outputs, multimodal voice/screen experiences, usage guardrails, and multi-agent task orchestration.',
      outcome: 'Practical AI features with predictable contracts, cost controls, and real UX polish.',
      stack: ['Google Gemini', 'OpenAI API', 'Structured Outputs', 'AI Agents', 'Python', 'FastAPI'],
      popular: false
    }
  ];

  readonly caseStudies = [
    {
      id: 'prepulse',
      title: 'PrepPulse AI',
      client: 'AI Mock Interview & Career Prep SaaS',
      industry: 'Applied AI · SaaS',
      challenge: 'Traditional interview prep lacks realistic, adaptive pressure—candidates rarely get role-specific follow-ups or structured feedback.',
      solution: 'Built a full-viewport interview studio modeled on Meet/Zoom with resume parsing (PDF/DOCX/TXT), webcam & screen sharing, AI voice synthesis, live captions, hands-free silence auto-submit, and a scored transcript drawer.',
      techStack: ['Angular', 'NestJS', 'PostgreSQL', 'Google Gemini', 'TypeScript'],
      impact: [
        { metric: '0–100', description: 'Readiness scorecard' },
        { metric: '4', description: 'Evaluation categories' },
        { metric: '8+', description: 'Seeded role profiles' },
        { metric: 'Live', description: 'Voice & captions UX' }
      ],
      result: 'Ships JWT authentication, one-click demo access, custom role builders, and a prioritized post-interview study roadmap.',
      githubUrl: 'https://github.com/rachitmath/prepulse',
      liveUrl: 'https://prepulse-ten.vercel.app',
      featured: true
    },
    {
      id: 'bespoke',
      title: 'Bespoke',
      client: 'AI Resume Tailoring & LinkedIn Outreach SaaS',
      industry: 'Full-Stack · SaaS',
      challenge: 'Tailoring resumes and outreach messages for each role is repetitive, while naive browser-side LLM integrations leak keys and skip usage controls.',
      solution: 'Architected a Next.js 14 + NestJS platform with client-side PDF/TXT parsing, server-side Gemini 2.5 Flash prompts returning structured JSON, httpOnly JWT cookies, and a database-backed MonthlyUsageGuard.',
      techStack: ['Next.js 14', 'NestJS', 'Prisma', 'PostgreSQL', 'Gemini 2.5 Flash', 'Tailwind CSS'],
      impact: [
        { metric: 'httpOnly', description: 'JWT cookie auth' },
        { metric: '0', description: 'API keys in browser' },
        { metric: 'DB-backed', description: 'Monthly usage guard' },
        { metric: 'JSON', description: 'Structured AI outputs' }
      ],
      result: 'Persists full generation history in PostgreSQL and enforces free-tier rate limits cleanly at the API layer.',
      githubUrl: 'https://github.com/rachitmath/bespoke',
      liveUrl: 'https://bespoke-omega.vercel.app',
      featured: true
    },
    {
      id: 'nexisflow',
      title: 'NexisFlow',
      client: 'Autonomous AI-Run Company Desktop Platform',
      industry: 'Multi-Agent · Desktop',
      challenge: 'Single-prompt LLM tools struggle with multi-step missions that span planning, delegation, review cycles, and persistent state.',
      solution: 'Built a cross-platform Electron + React 19 desktop orchestrator where a CEO agent spawns department pods, recruits specialist agents, renders an interactive org chart, and drives tasks across a persistent SQLite Kanban board.',
      techStack: ['Electron', 'React 19', 'TypeScript', 'SQLite', 'Tailwind CSS'],
      impact: [
        { metric: '5', description: 'Task lifecycle states' },
        { metric: 'SQLite', description: 'Persistent local state' },
        { metric: 'Org Chart', description: 'Dynamic agent pods' },
        { metric: 'Review', description: 'Feedback & retry loops' }
      ],
      result: 'Supports full agent lifecycle management, task dependency tracking, CEO revision feedback, and one-click deliverable inspection.',
      githubUrl: 'https://github.com/rachitmath/NexisFlow',
      liveUrl: undefined,
      featured: true
    },
    {
      id: 'sendify',
      title: 'Sendify',
      client: 'Secure Large-File Sharing Platform',
      industry: 'Distributed Backend · Web',
      challenge: 'Uploading and sharing multi-gigabyte files reliably requires resumable chunking, strict access controls, and async notification delivery.',
      solution: 'Engineered a modular NestJS + Angular platform supporting chunked uploads up to 5GB, AWS S3/MinIO object storage, BullMQ/Redis background email jobs, password protection, expiry rules, and download limits.',
      techStack: ['Angular', 'NestJS', 'MongoDB', 'AWS S3', 'BullMQ', 'Redis', 'Docker'],
      impact: [
        { metric: '5GB', description: 'Chunked upload support' },
        { metric: 'BullMQ', description: 'Async job queues' },
        { metric: 'S3/MinIO', description: 'Object storage layer' },
        { metric: 'Docker', description: 'Containerized setup' }
      ],
      result: 'Tracks real-time upload progress with retry handling and packages backend, frontend, MongoDB, and Redis for reproducible deployment.',
      githubUrl: 'https://github.com/rachitmath/sendify',
      liveUrl: 'https://sendify-one.vercel.app',
      featured: true
    }
  ];

  readonly testimonials = [];

  readonly whyHireMe = [
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>',
      title: 'End-to-End Ownership',
      description: 'Comfortable taking features from schema and API contracts through polished, accessible frontend UX and deployment.'
    },
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>',
      title: 'Bias for Clarity',
      description: 'Strong TypeScript boundaries, predictable state, and readable modules that keep teams moving long after launch.'
    },
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',
      title: 'Systems Mindset',
      description: 'Thinks through auth security, queues, retries, rate limits, and data modeling before complexity compounds.'
    },
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>',
      title: 'Pragmatic AI',
      description: 'Server-side orchestration, structured outputs, and strict guardrails—shipping AI features that hold up in production.'
    }
  ];

  readonly projects: Project[] = [
    {
      id: 'prepulse',
      title: 'PrepPulse AI',
      description: 'Full-stack AI mock interview SaaS with a Meet/Zoom-style studio, resume parsing, voice synthesis, live captions, and scored readiness roadmaps.',
      detailedDescription: 'Built with Angular, NestJS, PostgreSQL, and Google Gemini. Candidates upload resumes (PDF/DOCX/TXT), pick from 8 seeded job profiles or build custom roles, join a webcam & screen-share studio with hands-free silence auto-submit, and receive a 0–100 scorecard across four categories.',
      techStack: ['Angular', 'NestJS', 'PostgreSQL', 'Google Gemini', 'TypeScript'],
      category: 'ai',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/prepulse',
      liveUrl: 'https://prepulse-ten.vercel.app',
      image: 'assets/projects/prepulse-room.png',
      achievements: [
        'Full-viewport interview room with pre-join green room, live captions, and voice auto-submit',
        'PDF/DOCX/TXT resume parsing with AI skill extraction and 8 seeded job profiles',
        'Readiness scorecard (0–100) across Technical Depth, Communication, Problem Solving, and Role Fit'
      ]
    },
    {
      id: 'bespoke',
      title: 'Bespoke',
      description: 'Full-stack AI resume tailoring and LinkedIn outreach SaaS with httpOnly JWT auth, Prisma/PostgreSQL persistence, and DB-backed usage limits.',
      detailedDescription: 'Transforms resumes into ATS-optimized drafts tailored to any job description and generates personalized LinkedIn outreach. Uses Next.js 14 App Router, NestJS, Prisma, PostgreSQL, and server-side Google Gemini 2.5 Flash prompts returning structured JSON.',
      techStack: ['Next.js 14', 'NestJS', 'Prisma', 'PostgreSQL', 'Gemini 2.5 Flash', 'Tailwind CSS'],
      category: 'ai',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/bespoke',
      liveUrl: 'https://bespoke-omega.vercel.app',
      achievements: [
        'Server-side Gemini 2.5 Flash orchestration with structured JSON outputs and zero keys in browser',
        'httpOnly JWT cookie authentication with bcrypt password hashing and persistent history',
        'Database-backed MonthlyUsageGuard enforcing per-month free-tier rate limits'
      ]
    },
    {
      id: 'nexisflow',
      title: 'NexisFlow',
      description: 'Cross-platform Electron + React 19 desktop platform that orchestrates multi-agent AI department pods with a persistent SQLite Kanban board.',
      detailedDescription: 'Give NexisFlow a business mission and an autonomous CEO agent establishes department pods (Engineering, Marketing, Sales, Operations), recruits specialists, tracks tasks through review loops, and visualizes the organization in an interactive org chart.',
      techStack: ['Electron', 'React 19', 'TypeScript', 'SQLite', 'Tailwind CSS'],
      category: 'ai',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/NexisFlow',
      achievements: [
        'Dynamic department formation with CEO review feedback, retries, and lifecycle controls',
        'Persistent SQLite Kanban board covering todo, in_progress, in_review, completed, and failed',
        'Interactive visual org chart and full task inspector with deliverable previews'
      ]
    },
    {
      id: 'sendify',
      title: 'Sendify',
      description: 'Secure large-file sharing platform with chunked uploads up to 5GB, AWS S3/MinIO storage, password/expiry controls, and BullMQ email jobs.',
      detailedDescription: 'WeTransfer-style application built with Angular 17 (standalone components, Signals), NestJS 10, MongoDB, Redis/BullMQ, AWS S3/MinIO, and Docker Compose.',
      techStack: ['Angular 17', 'NestJS 10', 'MongoDB', 'AWS S3', 'BullMQ', 'Redis', 'Docker'],
      category: 'web',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/sendify',
      liveUrl: 'https://sendify-one.vercel.app',
      achievements: [
        'Chunked drag-and-drop uploads up to 5GB with real-time progress and retry support',
        'Password protection, time-based expiry, download limits, and optional JWT auth',
        'Async recipient email notifications powered by BullMQ and Redis queues'
      ]
    },
    {
      id: 'collaborative-whiteboard',
      title: 'Collaborative Whiteboard',
      description: 'Real-time multi-user drawing whiteboard built with Angular and a dedicated Socket.io Node.js backend.',
      detailedDescription: 'Web-based collaborative canvas enabling simultaneous drawing and event syncing across connected clients over WebSockets.',
      techStack: ['Angular', 'TypeScript', 'Node.js', 'Socket.io'],
      category: 'web',
      featured: false,
      githubUrl: 'https://github.com/rachitmath/collaborative-whiteboard',
      achievements: [
        'Real-time event broadcasting over Socket.io with a separate Node.js backend service'
      ]
    },
    {
      id: 'tezos-blockchain',
      title: 'Tezos Blockchain Explorer',
      description: 'Angular operations explorer displaying live Tezos blockchain transactions powered by the tzstats API with virtual scrolling.',
      detailedDescription: 'Single-page web application focused on rendering large streams of blockchain operations efficiently using Angular virtual scroll.',
      techStack: ['Angular', 'TypeScript', 'tzstats API'],
      category: 'web',
      featured: false,
      githubUrl: 'https://github.com/rachitmath/tezos-blockchain',
      achievements: [
        'Virtual-scrolled table for smooth browsing of Tezos operation history from tzstats API'
      ]
    }
  ];
  
  readonly experiences: Experience[] = [
    {
      id: 'techcorp-senior',
      company: 'TechCorp Solutions',
      role: 'Senior Software Engineer',
      period: '2022 - Present',
      current: true,
      description: 'Leading development of AI-powered enterprise products and mentoring junior engineers.',
      highlights: [
        'Architected and led development of AI-powered resume builder serving 10K+ users',
        'Established frontend architecture standards adopted across 5 product teams',
        'Reduced system latency by 40% through performance optimization'
      ],
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'AWS', 'Docker', 'OpenAI'],
      impact: 'Increased team velocity by 35% and reduced production incidents by 60%'
    },
    {
      id: 'startup-ai-lead',
      company: 'AI Ventures',
      role: 'Full Stack Developer',
      period: '2020 - 2022',
      current: false,
      description: 'Built AI-powered products from scratch including chatbots and recommendation systems.',
      highlights: [
        'Built real-time chat application handling 1M+ concurrent connections',
        'Developed ML pipelines for product recommendations achieving 25% conversion lift',
        'Led migration from monolith to microservices with zero downtime'
      ],
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Redis', 'TensorFlow', 'Docker'],
      impact: 'Contributed to 3x revenue growth through product improvements'
    },
    {
      id: 'software-agency',
      company: 'Digital Agency Co',
      role: 'Software Developer',
      period: '2018 - 2020',
      current: false,
      description: 'Developed custom web applications for clients across various industries.',
      highlights: [
        'Delivered 15+ client projects on time and within budget',
        'Built reusable component library reducing development time by 30%',
        'Implemented CI/CD pipelines for automated testing and deployment'
      ],
      technologies: ['Angular', 'Node.js', 'MongoDB', 'MySQL', 'Git', 'Jenkins'],
      impact: 'Achieved 100% client satisfaction with 4 repeat clients'
    }
  ];
  
  readonly skillGroups: SkillGroup[] = [
    {
      category: 'frontend',
      title: 'Frontend',
      icon: '💻',
      skills: ['Angular', 'React', 'Next.js', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Electron']
    },
    {
      category: 'backend',
      title: 'Backend',
      icon: '⚙️',
      skills: ['NestJS', 'Node.js', 'Express', 'Prisma', 'BullMQ', 'Socket.io', 'Python', 'FastAPI']
    },
    {
      category: 'database',
      title: 'Databases & Storage',
      icon: '🗄️',
      skills: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'AWS S3', 'MinIO']
    },
    {
      category: 'devops',
      title: 'DevOps & Cloud',
      icon: '🚀',
      skills: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Nginx', 'Linux']
    },
    {
      category: 'ai',
      title: 'Applied AI',
      icon: '🤖',
      skills: ['Google Gemini', 'OpenAI API', 'Structured Outputs', 'AI Agents', 'Prompt Engineering', 'LLMs']
    }
  ];
  
  readonly blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Building Scalable Angular Applications',
      excerpt: 'Learn the best practices for architecting large-scale Angular applications with standalone components.',
      content: 'Detailed content here...',
      date: '2024-01-15',
      tags: ['Angular', 'Architecture', 'Best Practices'],
      readTime: '8 min read',
      slug: 'building-scalable-angular-apps'
    }
  ];

  readonly stats = [
    { value: '6+', label: 'Years Experience' },
    { value: 'Full-Stack', label: 'Angular · Next.js · NestJS' },
    { value: 'Applied AI', label: 'Gemini · Agents · Workflows' },
    { value: 'Systems', label: 'Postgres · Redis · S3' }
  ];
  
  getFeaturedProjects(): Project[] {
    return this.projects.filter(p => p.featured);
  }
  
  getProjectById(id: string): Project | undefined {
    return this.projects.find(p => p.id === id);
  }
  
  getSkillsByCategory(category: string): SkillGroup | undefined {
    return this.skillGroups.find(sg => sg.category === category);
  }
}
