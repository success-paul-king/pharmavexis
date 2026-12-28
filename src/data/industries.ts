
import {
  Truck,
  Factory,
  Pill,
  Hospital,
} from "lucide-react";

export const industries = [
  {
    id: "distributors",
    label: "Distributors",
    category: "Pharmaceutical distribution",
    icon: Truck,
    title: "Intelligence across every distribution network.",
    description:
      "Connect warehouses, inventory, pharmaceutical batches and distribution records through one intelligent workspace designed to improve visibility and reduce operational blind spots.",
    image: "/images/industries/distributors.jpg",
    alt: "Modern pharmaceutical distribution warehouse",
    features: [
      "Multi-warehouse inventory visibility",
      "Shipment condition monitoring",
      "Batch-level traceability",
      "Expiry risk identification",
    ],
    metric: "Connected distribution",
    metricLabel: "Operational intelligence",
    href: "/industries/distributors",
  },
  {
    id: "manufacturers",
    label: "Manufacturers",
    category: "Pharmaceutical manufacturing",
    icon: Factory,
    title: "Protect product integrity from production.",
    description:
      "Connect pharmaceutical production records, batch histories, storage conditions and distribution information to support structured quality management and product investigations.",
    image: "/images/industries/manufacturers.jpg",
    alt: "Modern pharmaceutical manufacturing facility",
    features: [
      "Batch lifecycle visibility",
      "Storage condition monitoring",
      "Quality investigation workflows",
      "Product recall coordination",
    ],
    metric: "Connected production",
    metricLabel: "Product intelligence",
    href: "/industries/manufacturers",
  },
  {
    id: "pharmacies",
    label: "Pharmacies",
    category: "Retail and community pharmacies",
    icon: Pill,
    title: "Protect every medicine on your shelves.",
    description:
      "Improve visibility across pharmacy locations, monitor critical storage conditions and identify upcoming expiry risks before they become preventable inventory losses.",
    image: "/images/industries/pharmacies.jpg",
    alt: "Pharmacist working in a modern pharmacy",
    features: [
      "Multi-location inventory visibility",
      "Upcoming expiry monitoring",
      "Storage condition alerts",
      "Pharmaceutical batch records",
    ],
    metric: "Connected pharmacies",
    metricLabel: "Inventory intelligence",
    href: "/industries/pharmacies",
  },
  {
    id: "hospitals",
    label: "Hospitals",
    category: "Hospitals and healthcare networks",
    icon: Hospital,
    title: "Support safer pharmaceutical operations.",
    description:
      "Give healthcare teams clearer visibility into critical medicine supplies, pharmaceutical storage conditions and inventory risks across departments and healthcare facilities.",
    image: "/images/industries/hospitals.jpg",
    alt: "Hospital pharmaceutical storage facility",
    features: [
      "Critical medicine monitoring",
      "Department-level visibility",
      "Storage condition records",
      "Structured quality review workflows",
    ],
    metric: "Connected healthcare",
    metricLabel: "Medicine intelligence",
    href: "/industries/hospitals",
  },
];
