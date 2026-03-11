export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  color: string;
}

export const features: Feature[] = [
  {
    id: "bulk-messaging",
    title: "Bulk Messaging",
    description: "Send messages to thousands of contacts instantly with our powerful bulk messaging engine.",
    icon: "send",
    details: [
      "Send to 100,000+ contacts instantly",
      "Personalized messages with variables",
      "Media support (images, videos, documents)",
      "Delivery status tracking",
      "Spam-safe sending limits",
    ],
    color: "green",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    description: "Intelligent conversational automation that understands context and responds naturally.",
    icon: "bot",
    details: [
      "Natural language processing",
      "Context-aware responses",
      "Custom conversation flows",
      "Multi-language support",
      "Learning from interactions",
    ],
    color: "emerald",
  },
  {
    id: "message-templates",
    title: "Message Templates",
    description: "Pre-built templates for common scenarios to save time and ensure consistency.",
    icon: "file-text",
    details: [
      "100+ ready-to-use templates",
      "Custom template creation",
      "Variable placeholders",
      "Template categories",
      "Team shared library",
    ],
    color: "cyan",
  },
  {
    id: "campaign-scheduler",
    title: "Campaign Scheduler",
    description: "Automate your campaigns to run at optimal times for maximum engagement.",
    icon: "calendar",
    details: [
      "Schedule campaigns in advance",
      "Optimal time suggestions",
      "Recurring campaigns",
      "Timezone support",
      "Campaign analytics",
    ],
    color: "mint",
  },
  {
    id: "contact-groups",
    title: "Contact Groups",
    description: "Organize and segment your contacts for targeted messaging campaigns.",
    icon: "users",
    details: [
      "Unlimited group creation",
      "Dynamic segmentation",
      "Import from CSV/Excel",
      "Duplicate detection",
      "Group analytics",
    ],
    color: "green",
  },
  {
    id: "analytics",
    title: "Analytics & Reporting",
    description: "Real-time metrics and insights to optimize your messaging strategy.",
    icon: "bar-chart",
    details: [
      "Delivery rate tracking",
      "Open rate analytics",
      "Response metrics",
      "ROI calculations",
      "Exportable reports",
    ],
    color: "emerald",
  },
  {
    id: "team-collaboration",
    title: "Team Collaboration",
    description: "Multi-user access with role-based permissions for your team.",
    icon: "user-check",
    details: [
      "Role-based access control",
      "Team activity logs",
      "Shared templates",
      "Approval workflows",
      "Team performance metrics",
    ],
    color: "cyan",
  },
  {
    id: "integrations",
    title: "Integration Hub",
    description: "Connect with your favorite tools through webhooks and APIs.",
    icon: "puzzle",
    details: [
      "REST API access",
      "Webhook notifications",
      "Google Sheets sync",
      "CRM integrations",
      "Zapier connection",
    ],
    color: "mint",
  },
  {
    id: "media-support",
    title: "Media Support",
    description: "Send rich media including images, videos, documents, and audio files.",
    icon: "image",
    details: [
      "High-quality image sending",
      "Video file support",
      "Document sharing",
      "Audio messages",
      "Media compression",
    ],
    color: "green",
  },
  {
    id: "api-access",
    title: "API Access",
    description: "Full REST API for developers to build custom integrations.",
    icon: "code",
    details: [
      "Complete API documentation",
      "SDK for popular languages",
      "Rate limiting handled",
      "Webhook events",
      "Sandbox environment",
    ],
    color: "emerald",
  },
];