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

export const stories: Story[] = [
  {
    id: "ecommerce-platform",
    company: "ShopEase",
    industry: "E-commerce",
    logo: "SE",
    quote: "WhatsBot transformed our customer communication. We saw a 3x increase in engagement and 50% reduction in support costs.",
    author: "Rajesh Kumar",
    role: "Head of Marketing",
    metrics: [
      { label: "Engagement", value: "3x", change: "+200%" },
      { label: "Cost Reduction", value: "50%", change: "-50%" },
      { label: "Response Time", value: "85%", change: "faster" },
    ],
  },
  {
    id: "marketing-agency",
    company: "DigitalPro",
    industry: "Marketing Agency",
    logo: "DP",
    quote: "We've onboarded 100+ clients using WhatsBot. It scaled our operations and helped us generate ₹50L in annual revenue.",
    author: "Priya Sharma",
    role: "Founder & CEO",
    metrics: [
      { label: "Clients", value: "100+", change: "+100" },
      { label: "Revenue", value: "₹50L", change: "annual" },
      { label: "ROI", value: "400%", change: "+400%" },
    ],
  },
  {
    id: "educational-institute",
    company: "EduWorld",
    industry: "Education",
    logo: "EW",
    quote: "Reaching 10,000+ students became effortless. Our campaign completion rate jumped to 85% with automated follow-ups.",
    author: "Dr. Amit Patel",
    role: "Director",
    metrics: [
      { label: "Students Reached", value: "10K+", change: "+10000" },
      { label: "Completion Rate", value: "85%", change: "+85%" },
      { label: "Time Saved", value: "40hrs", change: "/week" },
    ],
  },
  {
    id: "healthcare-clinic",
    company: "HealthFirst",
    industry: "Healthcare",
    logo: "HF",
    quote: "Patient communication improved dramatically. We now handle 5,000+ patient interactions monthly with personalized messages.",
    author: "Dr. Sunita Rao",
    role: "Clinic Manager",
    metrics: [
      { label: "Patients", value: "5K+", change: "/month" },
      { label: "Satisfaction", value: "95%", change: "+95%" },
      { label: "No-shows", value: "-70%", change: "-70%" },
    ],
  },
  {
    id: "saas-company",
    company: "CloudSoft",
    industry: "SaaS",
    logo: "CS",
    quote: "Our support team now resolves 90% of queries automatically through the AI chatbot. Game changer for our business.",
    author: "Vikram Singh",
    role: "VP of Customer Success",
    metrics: [
      { label: "Auto Resolution", value: "90%", change: "+90%" },
      { label: "Support Cost", value: "-60%", change: "-60%" },
      { label: "CSAT Score", value: "4.8/5", change: "high" },
    ],
  },
  {
    id: "retail-chain",
    company: "StyleHub",
    industry: "Retail",
    logo: "SH",
    quote: "Coordinating 500+ stores became seamless. Instant updates and consistent messaging across all locations.",
    author: "Anjali Menon",
    role: "Operations Head",
    metrics: [
      { label: "Stores", value: "500+", change: "coordinated" },
      { label: "Update Speed", value: "90%", change: "faster" },
      { label: "Message Reach", value: "100%", change: "complete" },
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    quote: "WhatsBot has completely revolutionized how we communicate with our customers. The automation features save us hours every day.",
    author: "Mahesh Reddy",
    role: "CEO, TechStart",
    avatar: "MR",
  },
  {
    id: 2,
    quote: "The AI chatbot is incredibly smart. It handles 80% of our customer queries without any human intervention.",
    author: "Kavita Iyer",
    role: "Support Lead, DataFlow",
    avatar: "KI",
  },
  {
    id: 3,
    quote: "Best investment we've made. The ROI was visible within the first month itself.",
    author: "Arjun Nair",
    role: "Marketing Director, BrandX",
    avatar: "AN",
  },
  {
    id: 4,
    quote: "The team collaboration features are a game-changer. Our entire marketing team works seamlessly on campaigns.",
    author: "Sonia Gupta",
    role: "Marketing Manager, ShopZone",
    avatar: "SG",
  },
  {
    id: 5,
    quote: "Outstanding support and a product that actually delivers on its promises. Highly recommended!",
    author: "Deepak Joshi",
    role: "Founder, EduPro",
    avatar: "DJ",
  },
];