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

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "whatsapp-marketing-best-practices-2024",
    title: "WhatsApp Marketing Best Practices for 2024",
    excerpt: "Discover the latest strategies and best practices for maximizing your WhatsApp marketing ROI in 2024.",
    content: `
## Introduction

WhatsApp has become one of the most powerful marketing channels in 2024. With over 2 billion active users, it offers unprecedented reach and engagement potential.

## Key Strategies

### 1. Personalization is Key
Personalized messages have 4x higher engagement rates. Use customer data to tailor your messages.

### 2. Timing Matters
Send messages at optimal times when your audience is most likely to engage. Typically, 10 AM to 12 PM and 6 PM to 8 PM work best.

### 3. Use Rich Media
Messages with images and videos have 2x higher engagement than text-only messages.

### 4. Automate Wisely
Set up chatbots for common queries but ensure human handoff for complex issues.

## Conclusion

Success in WhatsApp marketing requires a balance between automation and personalization. Start implementing these strategies today to see immediate results.
    `,
    author: {
      name: "Rohit Sharma",
      avatar: "RS",
      role: "Marketing Expert",
    },
    category: "tips",
    tags: ["marketing", "whatsapp", "strategy"],
    publishedAt: "2024-03-01",
    readTime: 8,
    featured: true,
  },
  {
    id: "2",
    slug: "how-to-set-up-whatsbot-in-5-minutes",
    title: "How to Set Up WhatsBot in 5 Minutes",
    excerpt: "A quick start guide to get your WhatsBot account up and running in no time.",
    content: `
## Quick Start Guide

Getting started with WhatsBot is easy. Follow these steps to set up your account in just 5 minutes.

### Step 1: Create Your Account
Sign up with your email and verify your account.

### Step 2: Connect Your WhatsApp
Scan the QR code from your WhatsApp Business app.

### Step 3: Import Contacts
Upload your contact list or integrate with your CRM.

### Step 4: Create Your First Campaign
Use our templates or create custom messages.

### Step 5: Launch & Monitor
Send your campaign and track results in real-time.

That's it! You're ready to start automating your WhatsApp marketing.
    `,
    author: {
      name: "Priya Patel",
      avatar: "PP",
      role: "Product Specialist",
    },
    category: "guides",
    tags: ["setup", "getting-started", "tutorial"],
    publishedAt: "2024-02-28",
    readTime: 5,
  },
  {
    id: "3",
    slug: "whatsbot-releases-ai-powered-responses",
    title: "WhatsBot Releases AI-Powered Smart Responses",
    excerpt: "Our latest update brings intelligent AI responses that understand context and nuance.",
    content: `
## New Feature Alert

We're excited to announce the release of our AI-powered smart responses feature.

### What's New

- Context-aware responses
- Natural language processing
- Multi-language support
- Learning capabilities

### How It Works

The AI analyzes incoming messages and provides relevant, contextual responses from your knowledge base.

Upgrade to Pro today to access this feature!
    `,
    author: {
      name: "WhatsBot Team",
      avatar: "WB",
      role: "Product Team",
    },
    category: "news",
    tags: ["product-update", "ai", "features"],
    publishedAt: "2024-02-25",
    readTime: 3,
  },
  {
    id: "4",
    slug: "ecommerce-success-story-shop-ease",
    title: "How ShopEase Increased Sales by 300%",
    excerpt: "Learn how one e-commerce brand used WhatsBot to triple their sales in 3 months.",
    content: `
## The Challenge

ShopEase needed a way to reach customers effectively and increase repeat purchases.

## The Solution

They implemented WhatsBot for:
- Order updates and notifications
- Abandoned cart recovery
- Personalized product recommendations
- Customer support automation

## The Results

- 300% increase in sales
- 50% reduction in support costs
- 85% customer satisfaction rate

Read the full case study to learn their secrets.
    `,
    author: {
      name: "Rajesh Kumar",
      avatar: "RK",
      role: "Marketing Head",
    },
    category: "case-studies",
    tags: ["ecommerce", "success-story", "case-study"],
    publishedAt: "2024-02-20",
    readTime: 6,
  },
  {
    id: "5",
    slug: "10-whatsapp-message-templates-that-convert",
    title: "10 WhatsApp Message Templates That Convert",
    excerpt: "Proven templates you can use right now to boost engagement and conversions.",
    content: `
## High-Converting Templates

Here are 10 templates that have shown exceptional conversion rates:

1. **Welcome Message** - Personal greeting for new contacts
2. **Order Confirmation** - Order details and next steps
3. **Shipping Update** - Tracking information
4. **Abandoned Cart** - Reminder with incentive
5. **Feedback Request** - Post-purchase survey
6. **Re-engagement** - Win-back campaign
7. **Promotional Offer** - Time-limited deal
8. **Appointment Reminder** - Calendar invite
9. **Birthday Wish** - Personalized greeting
10. **Feedback Thank You** - Appreciation message

Download the full templates guide now.
    `,
    author: {
      name: "Aisha Khan",
      avatar: "AK",
      role: "Content Writer",
    },
    category: "tips",
    tags: ["templates", "conversions", "marketing"],
    publishedAt: "2024-02-15",
    readTime: 7,
  },
  {
    id: "6",
    slug: "whatsapp-business-api-pricing-changes",
    title: "Important: WhatsApp Business API Pricing Update",
    excerpt: "Understanding the new WhatsApp Business API pricing structure and how it affects you.",
    content: `
## Pricing Update Notice

WhatsApp has recently updated their Business API pricing. Here's what you need to know:

### Key Changes

- Session message pricing adjusted
- Marketing messages have new rates
- Notification pricing remains similar

### What This Means for You

WhatsBot has absorbed most of these changes. Our pricing remains competitive and we continue to offer the best value in the market.

Contact support if you have any questions about your billing.
    `,
    author: {
      name: "WhatsBot Team",
      avatar: "WB",
      role: "Operations Team",
    },
    category: "updates",
    tags: ["pricing", "whatsapp", "business"],
    publishedAt: "2024-02-10",
    readTime: 4,
  },
];

export const blogCategories = [
  { id: "all", name: "All Posts", count: blogPosts.length },
  { id: "tips", name: "Tips & Tricks", count: blogPosts.filter((p) => p.category === "tips").length },
  { id: "guides", name: "Guides", count: blogPosts.filter((p) => p.category === "guides").length },
  { id: "news", name: "News", count: blogPosts.filter((p) => p.category === "news").length },
  { id: "case-studies", name: "Case Studies", count: blogPosts.filter((p) => p.category === "case-studies").length },
  { id: "updates", name: "Updates", count: blogPosts.filter((p) => p.category === "updates").length },
];