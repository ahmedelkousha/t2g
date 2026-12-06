export type CollectionName = "projects" | "posts" | "services" | "inquiries" | "settings";

export interface BaseDoc {
  _id?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Project extends BaseDoc {
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  year: string;
  featured: boolean;
  order: number;
}

export interface Post extends BaseDoc {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  readTime: string;
  published: boolean;
}

export interface Service extends BaseDoc {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  features: string[];
  order: number;
}

export type InquiryStatus = "new" | "contacted" | "won" | "archived";

export interface Inquiry extends BaseDoc {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  status: InquiryStatus;
}

export interface Socials {
  linkedin: string;
  x: string;
  instagram: string;
  github: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SiteSettings extends BaseDoc {
  company: string;
  shortName: string;
  email: string;
  phone: string;
  location: string;
  heroTitle: string;
  heroText: string;
  aboutTitle: string;
  aboutText: string;
  stats: Stat[];
  socials: Socials;
}

export interface DocMap {
  projects: Project;
  posts: Post;
  services: Service;
  inquiries: Inquiry;
  settings: SiteSettings;
}
