import { Atom, Hexagon, Cross, Layers3, Snowflake, Boxes, type LucideIcon } from "lucide-react"

export interface Study {
  slug: string
  name: string
  category: string
  mark: LucideIcon
  color: string
  image: string
  title: string
  profile: string
  challenge: string
  implementation: string
  workflow: [string, string, string]
  lot: string
  product: string
  supplier: string
  route: [string, string, string]
  units: number
  short: number
  days: number
  readings: number[]
  investigation: string
  outcome: [string, number, number, string]
  capabilities: string[]
}

export const studies: Study[] = [
  {
    slug: "velquora", name: "Velquora Biologics", category: "Manufacturers",
    mark: Atom, color: "#9cf5c4", image: "industries/manufacturers",
    title: "Trace a production lot beyond the factory",
    profile: "A biologics manufacturer splits each production run between regional depots.",
    challenge: "Packing records used the production lot while depots logged pallet numbers. During a mock recall, quality staff had to reconstruct destinations by hand.",
    implementation: "A shared lot index maps pallet labels to dispatch records, temperature logs and signed receipts. Quality staff can narrow a recall search to the locations that received the lot.",
    workflow: ["Import production lots and map pallet identifiers.", "Pair dispatch scans with the depot receipt and sensor log.", "Run a mock recall and compare the destination list with signed receipts."],
    lot: "VQ-742", product: "Biologic vials", supplier: "VQ Fill Centre", route: ["Fill line 2","Packing hall","North depot"],
    units: 2400, short: 12, days: 186, readings: [4.2,4.6,5.1,5.8,4.9,4.4,4.2],
    investigation: "One pallet label appeared twice on the manifest. Compare the original packing list with the depot count.",
    outcome: ["Time to locate consignee records",95,18,"min"],
    capabilities: ["batch-traceability","recall-management","compliance"]
  },
  {
    slug: "arclume", name: "Arclume Distribution", category: "Distributors",
    mark: Hexagon, color: "#91ceff", image: "industries/distributors",
    title: "Close the gap between dispatch and receipt",
    profile: "A regional distributor consolidates refrigerated orders at a transfer hub before local delivery.",
    challenge: "Drivers recorded partial deliveries on paper. Dispatchers could see a completed trip while branches were still waiting for cartons.",
    implementation: "A shipment record connects the supplier manifest, transfer scans and branch counts. Partial receipts remain open and appear beside each route’s condition history.",
    workflow: ["Standardise supplier and route codes.", "Record quantities at each transfer and attach proof of delivery.", "Send unresolved differences to the route supervisor at shift close."],
    lot: "AL-318", product: "Refrigerated cartons", supplier: "Arclume Imports", route: ["East warehouse","River hub","Branch 14"],
    units: 640, short: 8, days: 72, readings: [4.1,4.7,5.2,7.4,6.8,5.1,4.8],
    investigation: "The last delivery was split across two vehicles. The second driver’s receipt is outstanding.",
    outcome: ["Unmatched receipts per 100 deliveries",14,4,""],
    capabilities: ["shipment-intelligence","batch-traceability","cold-chain"]
  },
  {
    slug: "orivane", name: "Orivane Hospitals", category: "Hospitals",
    mark: Cross, color: "#ffbfab", image: "industries/hospitals",
    title: "Account for transfers across hospital stores",
    profile: "A hospital network supplies satellite pharmacies from a central medicines store.",
    challenge: "Ward returns and internal transfers landed in different registers. The central team could not tell whether a missing pack was in transit or already returned.",
    implementation: "A transfer ledger pairs every issue with a receipt or return. The receiving pharmacist sees the original batch, remaining shelf life and logged storage conditions together.",
    workflow: ["Map department and pharmacy store codes.", "Connect internal issues and returns to the originating lot.", "Review open transfers and temperature flags at handover."],
    lot: "OR-206", product: "Injectable packs", supplier: "Orivane Central Stores", route: ["Central pharmacy","Campus courier","West pharmacy"],
    units: 320, short: 0, days: 26, readings: [4.4,5.1,6.8,8.6,7.2,5.3,4.7],
    investigation: "The count matches, but the courier logger crossed the example limit. The quality team has the transport log for review.",
    outcome: ["Open transfers at weekly close",31,6,""],
    capabilities: ["compliance","cold-chain","expiry-intelligence"]
  },
  {
    slug: "mintrellis", name: "Mintrellis Pharmacy", category: "Pharmacy Networks",
    mark: Layers3, color: "#ddbcff", image: "industries/pharmacies",
    title: "Find surplus stock before it expires",
    profile: "A pharmacy chain replenishes city and suburban branches with different demand patterns.",
    challenge: "Branch totals concealed short-dated packs at quieter sites. Buyers placed new orders before seeing available stock nearby.",
    implementation: "A shared expiry queue compares lot balances with local demand. Branch managers can review proposed transfers and reconcile the receiving branch’s count against the source.",
    workflow: ["Import shelf counts and expiry dates by branch.", "Compare remaining stock with recent local demand.", "Record approved transfers and verify branch receipts."],
    lot: "MT-581", product: "Refrigerated packs", supplier: "Mintrellis Stores", route: ["Garden branch","Local courier","Station branch"],
    units: 96, short: 0, days: 18, readings: [4.5,4.4,4.9,5.2,5.6,5.3,4.9],
    investigation: "Both sites confirmed the transfer. The receiving branch still has a short-dated lot on its weekly review list.",
    outcome: ["Packs projected to remain at expiry",84,19,""],
    capabilities: ["expiry-intelligence","predictive-intelligence","batch-traceability"]
  },
  {
    slug: "frostweir", name: "Frostweir Logistics", category: "Cold-chain Logistics",
    mark: Snowflake, color: "#78edff", image: "challenges/cold-chain",
    title: "Locate a temperature spike in transit",
    profile: "A refrigerated carrier moves temperature-sensitive consignments between airport facilities and regional stores.",
    challenge: "Sensor downloads arrived separately from vehicle handover notes. A reviewer could see an excursion but could not identify the responsible transfer point.",
    implementation: "A route timeline aligns logger timestamps with loading, transfer and receipt scans. Excursions retain the associated load, handler and review record after readings return to range.",
    workflow: ["Match logger IDs and shipment references.", "Align transfer timestamps and plot readings against the route.", "Build a review file with the route events and original sensor log."],
    lot: "FW-903", product: "Insulated cases", supplier: "Frostweir Airside", route: ["Cargo terminal","Dock C","Regional store"],
    units: 48, short: 0, days: 134, readings: [3.8,4.2,5.7,9.4,8.2,5.6,4.8],
    investigation: "The peak coincides with the Dock C handover. A reviewer requested the door log and the second sensor record.",
    outcome: ["Time to assemble an excursion report",70,12,"min"],
    capabilities: ["cold-chain","shipment-intelligence","compliance"]
  },
  {
    slug: "paxgrove", name: "Paxgrove Wholesale", category: "Wholesalers",
    mark: Boxes, color: "#f6d68b", image: "challenges/traceability",
    title: "Reconcile supplier lots at receiving",
    profile: "A pharmaceutical wholesaler receives mixed consignments from multiple suppliers at a shared warehouse.",
    challenge: "A matching order total could conceal a difference between individual batches. Staff repeatedly searched invoices to resolve supplier queries.",
    implementation: "The receiving desk compares supplier references, product codes and batch quantities line by line. Reviewers can open the associated delivery and storage history without leaving the discrepancy report.",
    workflow: ["Link supplier references to catalogue codes.", "Compare scanned lots with purchase order lines.", "Export unmatched quantities for the supplier review meeting."],
    lot: "PG-114", product: "Chilled multipacks", supplier: "Grove Lane Supply", route: ["Supplier bay","Inbound dock","Reserve store"],
    units: 1200, short: 24, days: 29, readings: [5.2,5.6,6.7,6.1,5.7,5.1,4.6],
    investigation: "Two cases carry a different lot code. Their quantities remain outside this lot balance pending supplier confirmation.",
    outcome: ["Supplier queries unresolved after a week",23,5,""],
    capabilities: ["product-verification","batch-traceability","expiry-intelligence"]
  }
]
