export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export const generalFAQ: FAQ[] = [
  {
    question: "What is WhatsBot?",
    answer: "WhatsBot is an advanced WhatsApp automation platform that helps businesses send bulk messages, create AI-powered chatbots, schedule campaigns, and manage customer communications at scale.",
  },
  {
    question: "How does WhatsBot work?",
    answer: "WhatsBot connects with your WhatsApp Business account and provides a powerful dashboard to manage all your communications. You can send bulk messages, set up automated responses, schedule campaigns, and analyze results - all from one place.",
  },
  {
    question: "Is WhatsBot compliant with WhatsApp policies?",
    answer: "Yes, WhatsBot is fully compliant with WhatsApp Business policies. We follow all guidelines and best practices to ensure your account stays in good standing.",
  },
  {
    question: "Can I use WhatsBot for personal accounts?",
    answer: "WhatsBot is designed for businesses and requires a WhatsApp Business account. We don't support personal WhatsApp accounts.",
  },
  {
    question: "How many messages can I send?",
    answer: "The number of messages you can send depends on your plan. Our Free plan includes 200 credits/month, while higher plans offer thousands of credits. You can also purchase additional credits anytime.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! Our STARTER and PRO plans come with a 7-day free trial. No credit card required to start. You can explore all features before committing.",
  },
  {
    question: "What support do you offer?",
    answer: "We offer multiple support channels: live chat (24/7), email support, comprehensive documentation, video tutorials, and a community forum. Enterprise customers get dedicated support.",
  },
];

export const featureFAQ: FAQ[] = [
  {
    question: "What is bulk messaging?",
    answer: "Bulk messaging allows you to send messages to thousands of contacts simultaneously. You can personalize each message using variables like name, company, or custom fields.",
  },
  {
    question: "How does the AI chatbot work?",
    answer: "Our AI chatbot uses natural language processing to understand customer queries and provide relevant responses. You can create conversation flows, upload knowledge base articles, and the bot will learn from interactions over time.",
  },
  {
    question: "Can I schedule messages?",
    answer: "Absolutely! You can schedule campaigns to send at specific dates and times. We also suggest optimal send times based on your audience's activity patterns.",
  },
  {
    question: "Do you offer integrations?",
    answer: "Yes! We offer REST API access, webhooks, Google Sheets integration, and Zapier connectivity. Our API documentation makes it easy to build custom integrations.",
  },
  {
    question: "Can I import contacts from other sources?",
    answer: "Yes, you can import contacts from CSV/Excel files, sync from Google Sheets, or use our API to import from your CRM or other databases.",
  },
];

export const contactFAQ: FAQ[] = [
  {
    question: "How can I get help quickly?",
    answer: "Our live chat is available 24/7 for instant support. For complex issues, email us at support@whatsbot.com and we'll respond within 24 hours.",
  },
  {
    question: "Do you offer phone support?",
    answer: "Phone support is available for Enterprise customers. For other plans, we provide chat and email support to resolve all your queries.",
  },
  {
    question: "Where are you located?",
    answer: "We're a fully remote company with team members across India. Our support team operates 24/7 to serve customers worldwide.",
  },
  {
    question: "Can I request a demo?",
    answer: "Yes! Contact our sales team to schedule a personalized demo. We'll show you how WhatsBot can solve your specific business challenges.",
  },
];