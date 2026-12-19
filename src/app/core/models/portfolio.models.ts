export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  techStack: string[];
  category: 'ai' | 'web' | 'mobile' | 'backend' | 'tool';
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  achievements: string[];
  stats?: {
    users?: string;
    performance?: string;
    scale?: string;
  };
  image?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  current: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
  impact: string;
}

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

export type SkillCategory = 'frontend' | 'backend' | 'database' | 'devops' | 'ai';

export interface SkillGroup {
  category: SkillCategory;
  title: string;
  icon: string;
  skills: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  tags: string[];
  readTime: string;
  slug: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  updated_at: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
