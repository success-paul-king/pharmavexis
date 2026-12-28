
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Thermometer,
  ScanBarcode,
  CalendarClock,
  ShieldAlert,
  Truck,
  ShieldCheck,
  BrainCircuit,
  ClipboardCheck,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const modules = [
  {
    title: "ColdChain Intelligence",
    description:
      "Monitor temperature, humidity and critical pharmaceutical storage conditions.",
    icon: Thermometer,
    href: "/platform/cold-chain",
    color: "#A3F7BF",
  },
  {
    title: "BatchTrace Intelligence",
    description:
      "Connect pharmaceutical batch records across facilities and distribution networks.",
    icon: ScanBarcode,
    href: "/platform/batch-traceability",
    color: "#5EEAD4",
  },
  {
    title: "Expiry Intelligence",
    description:
      "Identify approaching expiry risks and support proactive inventory decisions.",
    icon: CalendarClock,
    href: "/platform/expiry-intelligence",
    color: "#FCD34D",
  },
  {
    title: "Recall Intelligence",
    description:
      "Coordinate product recall, quarantine and quality review workflows.",
    icon: ShieldAlert,
    href: "/platform/recall-management",
    color: "#FDA4AF",
  },
  {
    title: "Shipment Intelligence",
    description:
      "Connect shipment movements, transit conditions and distribution records.",
    icon: Truck,
    href: "/platform/shipment-intelligence",
    color: "#93C5FD",
  },
  {
    title: "Product Verification",
    description:
      "Compare product identifiers against available reference records.",
    icon: ShieldCheck,
    href: "/platform/product-verification",
    color: "#86EFAC",
  },
  {
    title: "AI Intelligence",
    description:
      "Surface operational patterns and potential risks for human assessment.",
    icon: BrainCircuit,
    href: "/platform/predictive-intelligence",
    color: "#C4B5FD",
  },
  {
    title: "Compliance Intelligence",
    description:
      "Organise quality records, inspections and operational documentation.",
    icon: ClipboardCheck,
    href: "/platform/compliance",
    color: "#67E8F9",
  },
];

export default function CompactModules() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="intelligence-modules"
      className="relative isolate overflow-hidden border-y border-mint/10 bg-midnight py-16 text-white lg:py-24"
    >
      {/* Background glow */}

      <div className="pointer-events-none absolute -right-40 top-0 h-100 w-100 rounded-full bg-brand/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              One connected platform
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Powerful intelligence.

              <span className="block text-mint">
                Purpose-built capabilities.
              </span>
            </h2>

            <p className="mt-4 max-w-150 text-sm leading-relaxed text-muted sm:text-base">
              Connected tools designed to support
              pharmaceutical visibility, product integrity
              and better operational decisions.
            </p>
          </div>

          <Link
            to="/platform"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-mint"
          >
            Explore all capabilities

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Compact module cards */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <motion.div
                key={module.title}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 18,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : (index % 4) * 0.07,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -4 }
                }
              >
                <Link
                  to={module.href}
                  className="group relative block h-full overflow-hidden rounded-2xl border border-mint/10 bg-[#0D2422] p-6 transition-all duration-300 hover:border-mint/40 hover:bg-[#102D28]"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />

                  <div className="relative mb-5 flex items-center justify-between">

                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${module.color}15`,
                        color: module.color,
                      }}
                    >
                      <Icon
                        size={23}
                        strokeWidth={1.7}
                      />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-muted/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint"
                    />
                  </div>

                  <h3 className="relative font-heading text-base font-semibold">
                    {module.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-relaxed text-muted">
                    {module.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
