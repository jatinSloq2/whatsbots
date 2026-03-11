export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  linkedin?: string;
  twitter?: string;
}

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Vikram Malhotra",
    role: "Founder & CEO",
    avatar: "VM",
    bio: "Visionary leader with 15+ years in messaging and automation. Previously led product at a major chat platform.",
    linkedin: "#",
    twitter: "#",
  },
  {
    id: "2",
    name: "Sarah Chen",
    role: "CTO",
    avatar: "SC",
    bio: "Tech genius specializing in AI and ML. Built systems handling millions of messages daily.",
    linkedin: "#",
    twitter: "#",
  },
  {
    id: "3",
    name: "Arjun Sharma",
    role: "VP of Product",
    avatar: "AS",
    bio: "Product strategist focused on user experience. Helped scale 3 startups from zero to millions of users.",
    linkedin: "#",
  },
  {
    id: "4",
    name: "Meera Patel",
    role: "Head of Customer Success",
    avatar: "MP",
    bio: "Customer champion ensuring satisfaction. Built support systems serving 10,000+ businesses.",
    linkedin: "#",
    twitter: "#",
  },
  {
    id: "5",
    name: "Kunal Reddy",
    role: "Head of Engineering",
    avatar: "KR",
    bio: "Engineering leader with expertise in distributed systems and real-time messaging infrastructure.",
    linkedin: "#",
  },
  {
    id: "6",
    name: "Priya Nair",
    role: "Head of Marketing",
    avatar: "PN",
    bio: "Growth marketer with a track record of scaling B2B SaaS companies. Expert in digital marketing.",
    linkedin: "#",
    twitter: "#",
  },
];

export const companyStats = [
  { value: "10,000+", label: "Active Users" },
  { value: "50M+", label: "Messages Sent" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Support" },
  { value: "50+", label: "Team Members" },
  { value: "2021", label: "Founded" },
];

export const companyValues = [
  {
    title: "Customer First",
    description: "Every decision we make is guided by what's best for our customers.",
    icon: "heart",
  },
  {
    title: "Innovation",
    description: "We constantly push boundaries to create better solutions.",
    icon: "lightbulb",
  },
  {
    title: "Transparency",
    description: "Open communication and honest practices in everything we do.",
    icon: "shield",
  },
  {
    title: "Excellence",
    description: "We strive for excellence in product, service, and support.",
    icon: "star",
  },
];

export const timeline = [
  { year: "2021", title: "Founded", description: "WhatsBot was born from a vision to revolutionize business communication." },
  { year: "2022", title: "First 1,000 Users", description: "Reached our first major milestone of 1,000 active businesses." },
  { year: "2023", title: "AI Launch", description: "Introduced AI-powered chatbot capabilities to the platform." },
  { year: "2024", title: "10,000+ Users", description: "Crossed 10,000 active users milestone. Expanded to serve global customers." },
];