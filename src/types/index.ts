export interface NavItem {
  name: string;
  href: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  yearlyPrice: number;
  credits: number;
  features: string[];
  highlighted?: boolean;
  buttonText: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  color: string;
}

export interface Story {
  id: string;
  company: string;
  industry: string;
  logo: string;
  quote: string;
  author: string;
  role: string;
  metrics: {
    label: string;
    value: string;
    change: string;
  }[];
  image?: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: "tips" | "guides" | "news" | "case-studies" | "updates";
  tags: string[];
  publishedAt: string;
  readTime: number;
  image?: string;
  featured?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  linkedin?: string;
  twitter?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}