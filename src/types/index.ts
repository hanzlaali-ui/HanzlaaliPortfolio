export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'social-media' | 'print-packaging' | 'menus' | 'presentation' | 'resume-cv' | 'business-cards';
  shortDescription: string;
  description: string;
  image: string;
  images?: string[];
  client?: string;
  role: string;
  tools: string[];
  challenge: string;
  solution: string;
  results?: string;
  featured: boolean;
  publishedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  image?: string;
  logo?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}
