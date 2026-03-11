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

export const plans: Plan[] = [
  {
    id: "free",
    name: "FREE",
    description: "Perfect for trying out WhatsBot",
    price: 0,
    yearlyPrice: 0,
    credits: 200,
    features: [
      "200 credits/month",
      "1 chatbot",
      "10 campaigns",
      "Basic templates",
      "Email support",
    ],
    buttonText: "Get Started Free",
  },
  {
    id: "starter",
    name: "STARTER",
    description: "For small businesses starting out",
    price: 39,
    yearlyPrice: 29,
    credits: 2000,
    features: [
      "2,000 credits/month",
      "3 chatbots",
      "75 campaigns",
      "Advanced templates",
      "Priority support",
      "Basic analytics",
      "Contact groups",
    ],
    buttonText: "Start Free Trial",
  },
  {
    id: "pro",
    name: "PRO",
    description: "For growing businesses and agencies",
    price: 89,
    yearlyPrice: 69,
    credits: 8000,
    highlighted: true,
    features: [
      "8,000 credits/month",
      "10 chatbots",
      "300 campaigns",
      "Custom templates",
      "24/7 priority support",
      "Advanced analytics",
      "API access",
      "Team collaboration",
      "Integrations",
    ],
    buttonText: "Start Free Trial",
  },
  {
    id: "enterprise",
    name: "ENTERPRISE",
    description: "For large organizations",
    price: 199,
    yearlyPrice: 159,
    credits: 25000,
    features: [
      "25,000 credits/month",
      "Unlimited chatbots",
      "Unlimited campaigns",
      "Custom solutions",
      "Dedicated support",
      "Full analytics suite",
      "Custom integrations",
      "SSO & advanced security",
      "SLA guarantee",
    ],
    buttonText: "Contact Sales",
  },
];

export const creditPackages = [
  { credits: 500, price: 49 },
  { credits: 1000, price: 89 },
  { credits: 5000, price: 349 },
  { credits: 10000, price: 599 },
  { credits: 25000, price: 1299 },
  { credits: 50000, price: 2199 },
];

export const pricingFAQ = [
  {
    question: "What are credits?",
    answer: "Credits are the currency used to send messages. Each message sent costs 1 credit. Media messages may use more credits depending on file size.",
  },
  {
    question: "Can I switch plans anytime?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any differences.",
  },
  {
    question: "What happens if I exceed my credit limit?",
    answer: "You'll receive notifications as you approach your limit. You can purchase additional credits or upgrade your plan to get more monthly credits.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! Our STARTER and PRO plans come with a 7-day free trial. No credit card required to start.",
  },
  {
    question: "Do unused credits roll over?",
    answer: "Credits don't roll over to the next month. We recommend choosing a plan that matches your monthly usage.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, UPI, net banking, and bank transfers for Indian customers.",
  },
];