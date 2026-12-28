
export interface NavigationItem {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface NavigationGroup {
  label: string;
  href: string;
  items?: NavigationItem[];
}

export const navigation: NavigationGroup[] = [
  {
    label: "Platform",
    href: "/platform",
    items: [
      {
        title: "Cold-chain Intelligence",
        description: "Monitor critical storage conditions.",
        href: "/platform/cold-chain",
        icon: "thermometer",
      },
      {
        title: "Batch Traceability",
        description: "Trace medicine batches across the supply chain.",
        href: "/platform/batch-traceability",
        icon: "barcode",
      },
      {
        title: "Expiry Intelligence",
        description: "Identify expiry risks and reduce waste.",
        href: "/platform/expiry-intelligence",
        icon: "calendar",
      },
      {
        title: "Recall Management",
        description: "Coordinate pharmaceutical recall workflows.",
        href: "/platform/recall-management",
        icon: "alert",
      },
      {
        title: "Shipment Intelligence",
        description: "Gain visibility across pharmaceutical distribution.",
        href: "/platform/shipment-intelligence",
        icon: "truck",
      },
      {
        title: "Product Verification",
        description: "Identify inconsistencies in product records.",
        href: "/platform/product-verification",
        icon: "shield",
      },
      {
        title: "Predictive Intelligence",
        description: "Anticipate pharmaceutical operational risks.",
        href: "/platform/predictive-intelligence",
        icon: "brain",
      },
      {
        title: "Compliance Management",
        description: "Organise quality and inspection records.",
        href: "/platform/compliance",
        icon: "clipboard",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    items: [
      {
        title: "Medicine Integrity",
        description: "Protect pharmaceutical product quality.",
        href: "/solutions/medicine-integrity",
        icon: "shield",
      },
      {
        title: "Loss Prevention",
        description: "Reduce preventable pharmaceutical losses.",
        href: "/solutions/loss-prevention",
        icon: "chart",
      },
      {
        title: "Supply Chain Visibility",
        description: "Connect fragmented distribution data.",
        href: "/solutions/supply-chain",
        icon: "network",
      },
      {
        title: "Quality Management",
        description: "Strengthen quality assurance workflows.",
        href: "/solutions/quality-management",
        icon: "clipboard",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    items: [
      {
        title: "Pharmaceutical Manufacturers",
        description: "Intelligence from production to distribution.",
        href: "/industries/manufacturers",
        icon: "factory",
      },
      {
        title: "Pharmaceutical Distributors",
        description: "Visibility across storage and logistics.",
        href: "/industries/distributors",
        icon: "truck",
      },
      {
        title: "Pharmacy Networks",
        description: "Connected pharmaceutical inventory intelligence.",
        href: "/industries/pharmacies",
        icon: "pill",
      },
      {
        title: "Hospitals & Healthcare",
        description: "Support safer medicine management.",
        href: "/industries/healthcare",
        icon: "hospital",
      },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      {
        title: "Insights",
        description: "Pharmaceutical intelligence and industry articles.",
        href: "/resources/insights",
        icon: "book",
      },
      {
        title: "Documentation",
        description: "Explore platform guides and documentation.",
        href: "/resources/documentation",
        icon: "file",
      },
    ],
  },
  {
    label: "Company",
    href: "/company",
    items: [
      {
        title: "About Us",
        description: "Discover our mission and vision.",
        href: "/company/about",
        icon: "building",
      },
      {
        title: "Leadership",
        description: "Meet the founders of Pharmavexis.",
        href: "/company/leadership",
        icon: "users",
      },
      {
        title: "Our Work",
        description: "Explore pharmaceutical implementation scenarios.",
        href: "/company/our-work",
        icon: "chart",
      },
      {
        title: "Contact",
        description: "Connect with Pharmavexis.",
        href: "/contact",
        icon: "mail",
      },
    ],
  },
];
