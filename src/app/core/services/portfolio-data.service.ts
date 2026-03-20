import { Injectable } from '@angular/core';
import { Project, Experience, SkillGroup, BlogPost } from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  
  readonly profile = {
    name: 'Rachit Mathur',
    title: 'Senior Full-Stack Engineer',
    tagline: 'Building Scalable Backend Systems & AI-Powered Applications',
    summary: `I help startups and founders ship faster by building production-grade backend systems 
              and integrating AI capabilities that actually work.`,
    email: 'rachitmath06@gmail.com',
    linkedin: 'https://www.linkedin.com/in/rachit-mathur23',
    github: 'https://github.com/rachitmath',
    location: 'Delhi, India',
    availableForWork: true,
    calendlyUrl: 'https://calendly.com/rachitmathur',
    whatsappNumber: '+918826535724'
  };

  readonly services = [
    {
      id: 'fullstack',
      title: 'Full-Stack Development',
      icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>',
      problem: 'Your team is slowed down by legacy code and inconsistent tech stacks.',
      solution: 'I build modern, maintainable applications using Angular + NestJS that your team can actually work with.',
      outcome: 'Ship features 3x faster with clean, documented code that developers love.',
      stack: ['Angular', 'NestJS', 'TypeScript', 'PostgreSQL', 'MongoDB'],
      popular: false
    },
    {
      id: 'backend',
      title: 'Backend Architecture',
      icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>',
      problem: 'Your system can\'t handle growth. Databases are slow. Microservices feel broken.',
      solution: 'I architect scalable backend systems with proper API design, database optimization, and microservices patterns.',
      outcome: 'Systems that handle 10x traffic without breaking a sweat.',
      stack: ['NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS'],
      popular: true
    },
    {
      id: 'ai-integration',
      title: 'AI Integration',
      icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>',
      problem: 'You want AI features but don\'t know where to start. Chatbots and automations sound great but feel overwhelming.',
      solution: 'I integrate LLMs, build chatbots, and automate workflows that save your team hours every week.',
      outcome: 'AI that actually works and delivers ROI within weeks.',
      stack: ['OpenAI API', 'LangChain', 'Python', 'FastAPI', 'Vector Databases'],
      popular: false
    }
  ];

  readonly caseStudies = [
    {
      id: 'ai-resume-builder',
      title: 'AI Resume Builder',
      client: 'Recruitment Tech Startup',
      industry: 'HR Tech',
      challenge: 'Companies were spending hours screening resumes manually. ATS systems missed great candidates.',
      solution: 'Built an AI-powered resume builder that analyzes job descriptions and optimizes resumes for ATS compatibility.',
      techStack: ['Angular 19', 'NestJS', 'PostgreSQL', 'OpenAI API', 'AWS S3'],
      impact: [
        { metric: '95%', description: 'ATS compatibility rate' },
        { metric: '60%', description: 'Reduction in screening time' },
        { metric: '10K+', description: 'Monthly active users' },
        { metric: '<200ms', description: 'AI response time' }
      ],
      result: 'Helped recruiters find better candidates faster while helping job seekers get more callbacks.',
      featured: true
    },
    {
      id: 'realtime-chat',
      title: 'Real-time Chat Platform',
      client: 'Enterprise SaaS Company',
      industry: 'Customer Service',
      challenge: 'Support team overwhelmed with inquiries. Response times were 4+ hours. Customers frustrated.',
      solution: 'Built scalable real-time chat with AI chatbot for instant responses and human handoff.',
      techStack: ['Angular', 'Node.js', 'MongoDB', 'WebRTC', 'Socket.io', 'Redis'],
      impact: [
        { metric: '1M+', description: 'Concurrent connections' },
        { metric: '40%', description: 'Reduction in support tickets' },
        { metric: '<100ms', description: 'Message delivery' },
        { metric: '99.9%', description: 'Uptime achieved' }
      ],
      result: 'Customer satisfaction up 35%. Support team handles 3x more inquiries without adding headcount.',
      featured: true
    },
    {
      id: 'ecommerce-platform',
      title: 'High-Performance E-commerce',
      client: 'D2C Fashion Brand',
      industry: 'E-commerce',
      challenge: 'Website crashed during sales. Page load 8+ seconds. Cart abandonment 75%.',
      solution: 'Rebuilt with headless architecture, edge caching, and optimized database queries.',
      techStack: ['Angular', 'NestJS', 'PostgreSQL', 'Elasticsearch', 'Redis', 'CDN'],
      impact: [
        { metric: '60%', description: 'Faster page loads' },
        { metric: '35%', description: 'Higher conversion rate' },
        { metric: '10K+', description: 'Orders per hour peak' },
        { metric: '0', description: 'Crashes during sales' }
      ],
      result: 'Revenue increased 2.5x. Zero downtime during biggest sale day ever.',
      featured: false
    }
  ];

  readonly testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'CTO',
      company: 'TechVentures Inc.',
      content: 'Rachit transformed our backend architecture. We went from constant outages to handling 10x traffic seamlessly. His understanding of scalable systems is exceptional.',
      avatar: 'PS'
    },
    {
      id: 2,
      name: 'Arjun Mehta',
      role: 'Founder',
      company: 'AIStartup Labs',
      content: 'We needed AI integration fast. Rachit delivered a working chatbot in 3 weeks that automated 60% of our customer support. Exceptional execution speed.',
      avatar: 'AM'
    },
    {
      id: 3,
      name: 'Sarah Chen',
      role: 'VP Engineering',
      company: 'ScaleUp Corp',
      content: 'Best backend engineer I\'ve worked with. Clean code, great communication, and ships on time. He thinks about scalability from day one.',
      avatar: 'SC'
    }
  ];

  readonly whyHireMe = [
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>',
      title: 'Production-Grade Code',
      description: 'Built systems that handle millions of users. Not tutorials or pet projects.'
    },
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>',
      title: 'Fast Execution',
      description: 'Shipped AI chatbot in 3 weeks. Can start delivering value immediately.'
    },
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',
      title: 'Scale-First Thinking',
      description: 'Architecture decisions that save you from rewriting at 100K users.'
    },
    {
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>',
      title: 'AI Native',
      description: 'Working with LLMs since 2022. Know what works and what\'s hype.'
    }
  ];

  readonly projects: Project[] = [
    {
      id: 'ai-resume-builder',
      title: 'AI Resume Builder',
      description: 'Intelligent resume builder powered by LLMs that suggests improvements and optimizes content for ATS.',
      detailedDescription: 'A full-stack application that uses AI to analyze job descriptions and optimize resumes for better ATS scores.',
      techStack: ['Angular 19', 'NestJS', 'PostgreSQL', 'OpenAI API', 'Docker', 'AWS S3'],
      category: 'ai',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/ai-resume-builder',
      liveUrl: 'https://airesumebuilder.dev',
      achievements: [
        'Reduced resume screening time by 60% using AI-powered suggestions',
        'Achieved 95% ATS compatibility across major applicant tracking systems',
        'Processed over 50,000 resumes with 99.9% uptime'
      ],
      stats: {
        users: '10K+ monthly active users',
        performance: 'Sub-200ms response time for AI suggestions',
        scale: 'Handles 1000+ concurrent users'
      },
      image: 'assets/projects/ai-resume.png'
    },
    {
      id: 'project-management',
      title: 'Project Management System',
      description: 'Enterprise-grade project management platform with real-time collaboration and analytics.',
      detailedDescription: 'A comprehensive project management solution featuring Kanban boards, Gantt charts, time tracking, and advanced analytics.',
      techStack: ['Angular 18', 'NestJS', 'MongoDB', 'Socket.io', 'Redis', 'Kubernetes'],
      category: 'web',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/project-management',
      liveUrl: 'https://pmplatform.io',
      achievements: [
        'Scaled to support 500+ enterprise clients with 50,000+ active projects',
        'Implemented real-time updates reducing page refreshes by 80%',
        'Achieved 99.99% uptime with zero-downtime deployments'
      ],
      stats: {
        users: '100K+ registered users',
        performance: 'Real-time sync within 50ms',
        scale: '500+ enterprise deployments'
      },
      image: 'assets/projects/pm-system.png'
    },
    {
      id: 'realtime-chat',
      title: 'Real-time Chat Application',
      description: 'Scalable messaging platform with end-to-end encryption, video calls, and AI assistants.',
      detailedDescription: 'Feature-rich chat application supporting text, voice, video calls, screen sharing, and AI-powered bot assistants.',
      techStack: ['Angular 17', 'Node.js', 'MongoDB', 'WebRTC', 'Socket.io', 'TypeScript'],
      category: 'web',
      featured: true,
      githubUrl: 'https://github.com/rachitmath/chat-app',
      achievements: [
        'Handled 1M+ concurrent connections using WebSocket clustering',
        'Implemented E2E encryption achieving SOC2 compliance',
        'Integrated AI chatbot reducing support tickets by 40%'
      ],
      stats: {
        users: '5M+ messages daily',
        performance: 'Message delivery < 100ms',
        scale: '1M+ concurrent connections'
      },
      image: 'assets/projects/chat-app.png'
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
      skills: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'SCSS', 'HTML5', 'CSS3']
    },
    {
      category: 'backend',
      title: 'Backend',
      icon: '⚙️',
      skills: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'REST APIs', 'GraphQL']
    },
    {
      category: 'database',
      title: 'Databases',
      icon: '🗄️',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'DynamoDB']
    },
    {
      category: 'devops',
      title: 'DevOps & Cloud',
      icon: '🚀',
      skills: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Terraform', 'GitHub Actions', 'Nginx']
    },
    {
      category: 'ai',
      title: 'AI & ML',
      icon: '🤖',
      skills: ['OpenAI API', 'LangChain', 'TensorFlow', 'PyTorch', 'NLP', 'LLMs']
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
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '10M+', label: 'Users Served' }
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
