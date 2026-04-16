// ✓ Production-ready — Pitara Filmz

export interface Service {
  id: string;
  title: string;
  description: string;
  /** Logical icon identifier (e.g. lucide-style name) */
  icon: string;
  slug: string;
}

export interface WorkItem {
  id: string;
  title: string;
  client: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  tags: string[];
}

export interface BTSItem {
  id: string;
  type: "video" | "image" | "reel";  
  title: string;
  thumbnail: string;
  videoUrl: string;
  projectRef: string;
  categoryId: string;
}
 

export interface Testimonial {
  id: string;
  clientName: string;
  company?: string;
  quote: string;
  avatar: string;
  rating?: number;
}

export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle?: string;
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  service: string;
}

export interface SeoMeta {
  title: string;
  description: string;
  ogImage: string;
  keywords: string[];
  twitterCard?: "summary" | "summary_large_image" | "app" | "player";
}
