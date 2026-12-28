
import {
  Thermometer,
  CalendarClock,
  Network,
  ScanBarcode,
} from "lucide-react";

export const challenges = [
  {
    id: "cold-chain",
    number: "01",
    category: "Storage conditions",
    title: "Cold-chain failures.",
    description:
      "Temperature excursions, equipment failures and inconsistent storage conditions can compromise sensitive pharmaceutical products.",
    solution:
      "Monitor critical conditions and identify excursions requiring assessment.",
    image: "/images/challenges/cold-chain.jpg",
    alt: "Pharmaceutical refrigerated storage facility",
    icon: Thermometer,
    layout: "lg:col-span-7",
    gradient: "from-[#0D4239] to-[#061311]",
  },
  {
    id: "medicine-waste",
    number: "02",
    category: "Inventory management",
    title: "Preventable medicine wastage.",
    description:
      "Poor expiry visibility and inefficient inventory allocation can lead to avoidable pharmaceutical losses.",
    solution:
      "Identify upcoming expiry risks and prioritise inventory reviews.",
    image: "/images/challenges/medicine-waste.jpg",
    alt: "Pharmaceutical inventory and medicine packaging",
    icon: CalendarClock,
    layout: "lg:col-span-5",
    gradient: "from-[#30483B] to-[#061311]",
  },
  {
    id: "supply-chain",
    number: "03",
    category: "Distribution networks",
    title: "Fragmented supply chains.",
    description:
      "Disconnected records and limited shipment visibility make pharmaceutical distribution difficult to monitor.",
    solution:
      "Connect shipment, storage and distribution records in one workspace.",
    image: "/images/challenges/supply-chain.jpg",
    alt: "Pharmaceutical logistics distribution centre",
    icon: Network,
    layout: "lg:col-span-5",
    gradient: "from-[#123E40] to-[#061311]",
  },
  {
    id: "traceability",
    number: "04",
    category: "Product integrity",
    title: "Traceability blind spots.",
    description:
      "Incomplete batch histories and inconsistent supplier documentation make product investigations more challenging.",
    solution:
      "Connect batch histories and flag record inconsistencies for review.",
    image: "/images/challenges/traceability.jpg",
    alt: "Pharmaceutical quality-control specialist inspecting medicine",
    icon: ScanBarcode,
    layout: "lg:col-span-7",
    gradient: "from-[#15483D] to-[#061311]",
  },
];
