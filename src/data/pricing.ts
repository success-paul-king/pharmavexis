
import {
  Layers3,
  Zap,
  Building2,
} from "lucide-react";

export const plans = [
  {
    id: "essential",
    name: "Essential",
    icon: Layers3,
    tagline: "Build your intelligence foundation.",
    description:
      "Designed for smaller pharmaceutical businesses looking to improve operational visibility and inventory management.",
    featured: false,
    features: [
      "Core pharmaceutical dashboard",
      "Inventory visibility",
      "Expiry risk monitoring",
      "Cold-chain condition records",
      "Standard operational reporting",
      "Basic user access management",
      "Standard support",
    ],
    button: "Contact sales",
    href: "/contact?plan=essential",
  },
  {
    id: "professional",
    name: "Professional",
    icon: Zap,
    tagline: "Connect your growing operations.",
    description:
      "Designed for growing pharmaceutical businesses that require connected intelligence across products, facilities and distribution networks.",
    featured: true,
    features: [
      "Everything in Essential",
      "Batch-level traceability",
      "Advanced cold-chain monitoring",
      "Shipment intelligence",
      "Product recall workflows",
      "AI-assisted risk insights",
      "Multi-location visibility",
      "Advanced operational reporting",
    ],
    button: "Request a demo",
    href: "/request-demo?plan=professional",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    tagline: "Intelligence without boundaries.",
    description:
      "Designed for complex pharmaceutical organisations requiring flexible integrations, advanced governance and scalable operations.",
    featured: false,
    features: [
      "Everything in Professional",
      "Custom integration options",
      "Enterprise access management",
      "Advanced audit capabilities",
      "Custom reporting requirements",
      "Flexible deployment architecture",
      "Dedicated onboarding",
      "Tailored support arrangements",
    ],
    button: "Talk to sales",
    href: "/contact?plan=enterprise",
  },
];

export const comparisonGroups = [
  {
    category: "Core pharmaceutical intelligence",
    features: [
      {
        name: "Operational dashboard",
        essential: true,
        professional: true,
        enterprise: true,
      },
      {
        name: "Inventory visibility",
        essential: true,
        professional: true,
        enterprise: true,
      },
      {
        name: "Expiry risk monitoring",
        essential: true,
        professional: true,
        enterprise: true,
      },
      {
        name: "Cold-chain intelligence",
        essential: "Core",
        professional: "Advanced",
        enterprise: "Advanced",
      },
      {
        name: "Batch traceability",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "Shipment intelligence",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "Product recall workflows",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "Product record verification",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "AI-assisted risk insights",
        essential: false,
        professional: true,
        enterprise: true,
      },
    ],
  },
  {
    category: "Operations and reporting",
    features: [
      {
        name: "Multi-location visibility",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "Operational reporting",
        essential: "Standard",
        professional: "Advanced",
        enterprise: "Custom",
      },
      {
        name: "Quality review workflows",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "Integration options",
        essential: false,
        professional: "Standard",
        enterprise: "Custom",
      },
    ],
  },
  {
    category: "Security and governance",
    features: [
      {
        name: "User access management",
        essential: true,
        professional: true,
        enterprise: true,
      },
      {
        name: "Role-based permissions",
        essential: "Basic",
        professional: "Advanced",
        enterprise: "Custom",
      },
      {
        name: "Activity and audit records",
        essential: "Standard",
        professional: "Advanced",
        enterprise: "Advanced",
      },
      {
        name: "Enterprise identity integration",
        essential: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
  {
    category: "Support and onboarding",
    features: [
      {
        name: "Customer support",
        essential: "Standard",
        professional: "Priority",
        enterprise: "Tailored",
      },
      {
        name: "Guided onboarding",
        essential: false,
        professional: true,
        enterprise: true,
      },
      {
        name: "Dedicated onboarding",
        essential: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
];

export const pricingFAQs = [
  {
    question: "How are Pharmavexis plans priced?",
    answer:
      "Pricing is intended to reflect your organisation's operational requirements, selected capabilities, number of facilities and integration needs. Contact our sales team to discuss a suitable solution.",
  },
  {
    question: "Can our organisation upgrade its plan?",
    answer:
      "The proposed plan structure is designed to support organisations as their pharmaceutical operations grow and their intelligence requirements evolve.",
  },
  {
    question: "Can Pharmavexis integrate with existing systems?",
    answer:
      "The platform architecture is designed to accommodate integrations with inventory systems, environmental monitoring devices and pharmaceutical operational records. Integration requirements are assessed individually.",
  },
  {
    question: "Is Pharmavexis suitable for multiple facilities?",
    answer:
      "The Professional and Enterprise plans are designed around connected operations across multiple pharmaceutical facilities and distribution locations.",
  },
  {
    question: "Can we request a product demonstration?",
    answer:
      "Yes. You can submit a demonstration enquiry to explore the proposed platform capabilities and discuss your organisation's requirements.",
  },
];
