
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

import {
  Thermometer,
  ScanBarcode,
  CalendarClock,
  Truck,
  ShieldAlert,
  ScanLine,
  BrainCircuit,
  ClipboardCheck,
  ArrowUpRight,
  ArrowRight,
  Layers3,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Package,
  MapPin,
  Warehouse,
  Sparkles,
  FileCheck,
  ShieldCheck,
} from "lucide-react";

const modules = [
  {
    id: "cold-chain",
    number: "01",
    title: "Cold-chain intelligence",
    description:
      "Monitor critical storage conditions and identify temperature excursions requiring quality assessment.",
    icon: Thermometer,
    layout: "lg:col-span-7",
  },
  {
    id: "batch-trace",
    number: "02",
    title: "Batch traceability",
    description:
      "Connect pharmaceutical batch histories, supplier records and distribution activities.",
    icon: ScanBarcode,
    layout: "lg:col-span-5",
  },
  {
    id: "expiry",
    number: "03",
    title: "Expiry intelligence",
    description:
      "Identify upcoming expiry risks and prioritise inventory reviews before preventable losses occur.",
    icon: CalendarClock,
    layout: "lg:col-span-5",
  },
  {
    id: "shipments",
    number: "04",
    title: "Shipment intelligence",
    description:
      "Connect shipment movements, delivery milestones and recorded transport conditions.",
    icon: Truck,
    layout: "lg:col-span-7",
  },
  {
    id: "recalls",
    number: "05",
    title: "Recall intelligence",
    description:
      "Identify affected batches and coordinate quarantine, investigation and recall workflows.",
    icon: ShieldAlert,
    layout: "lg:col-span-6",
  },
  {
    id: "verification",
    number: "06",
    title: "Product verification",
    description:
      "Compare available product records and flag discrepancies for further investigation.",
    icon: ScanLine,
    layout: "lg:col-span-6",
  },
  {
    id: "ai",
    number: "07",
    title: "Pharmavexis AI",
    description:
      "Explore operational risk patterns and intelligent recommendations designed to support human decisions.",
    icon: BrainCircuit,
    layout: "lg:col-span-7",
  },
  {
    id: "compliance",
    number: "08",
    title: "Compliance intelligence",
    description:
      "Organise quality documentation, incident records and inspection preparation in one workspace.",
    icon: ClipboardCheck,
    layout: "lg:col-span-5",
  },
];

// Cold-chain visual

function ColdChainVisual() {
  const reduceMotion = useReducedMotion();

  const graphPath =
    "M0 72 L25 68 L50 76 L75 55 L100 61 L125 48 L150 64 L175 42 L200 55 L225 47 L250 58 L275 39 L300 48 L325 35 L350 44 L375 32 L400 41";

  return (
    <div className="rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted">
            Refrigerator A-04
          </p>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-heading text-4xl font-semibold text-mint">
              4.2°C
            </span>

            <span className="text-xs text-muted">
              Sample reading
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-mint/10 px-3 py-2 text-[10px] text-mint">
          <Activity size={13} />
          Within range
        </div>
      </div>

      <svg
        viewBox="0 0 400 110"
        className="w-full overflow-visible"
        aria-label="Illustrative temperature trend"
        role="img"
      >
        <defs>
          <linearGradient
            id="module-temperature-fill"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#14B8A6"
              stopOpacity="0.35"
            />
            <stop
              offset="100%"
              stopColor="#14B8A6"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {[20, 50, 80, 110].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="400"
            y2={y}
            stroke="#A3F7BF"
            strokeOpacity="0.12"
            strokeDasharray="5 5"
          />
        ))}

        <motion.path
          d={`${graphPath} L400 110 L0 110 Z`}
          fill="url(#module-temperature-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
          }}
        />

        <motion.path
          d={graphPath}
          fill="none"
          stroke="#A3F7BF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduceMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 2,
            ease: "easeInOut",
          }}
        />

        <motion.circle
          cx="400"
          cy="41"
          r="4"
          fill="#A3F7BF"
          animate={
            reduceMotion
              ? {}
              : { opacity: [1, 0.4, 1] }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </svg>

      <div className="mt-3 flex justify-between text-[10px] text-muted">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
        <span className="text-muted">
          Configured range
        </span>
        <span className="text-mint">2°C – 8°C</span>
      </div>
    </div>
  );
}

// Batch traceability visual

function BatchTraceVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs text-muted">
          Batch record
        </span>

        <ScanBarcode size={17} className="text-mint" />
      </div>

      <div className="relative overflow-hidden rounded-xl border border-mint/15 bg-mint/5 px-6 py-5">
        <div className="flex h-16 items-stretch justify-center gap-0.75">
          {Array.from({ length: 38 }, (_, index) => (
            <div
              key={index}
              className="rounded-[1px] bg-mint"
              style={{
                width: index % 3 === 0 ? 4 : 2,
                opacity: index % 4 === 0 ? 0.5 : 0.9,
              }}
            />
          ))}
        </div>

        <motion.div
          className="absolute inset-x-3 h-0.5 bg-brand shadow-[0_0_15px_#14B8A6]"
          animate={
            reduceMotion
              ? { top: "50%" }
              : { top: ["10%", "90%", "10%"] }
          }
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <p className="mt-4 text-center font-mono text-sm tracking-widest text-mint">
          BT-20481
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-mint">
        <CheckCircle2 size={15} />
        Sample record matched
      </div>

      <div className="mt-3 flex justify-between text-xs text-muted">
        <span>Distribution history</span>
        <span>4 recorded events</span>
      </div>
    </div>
  );
}

// Expiry intelligence visual

function ExpiryVisual() {
  const reduceMotion = useReducedMotion();

  const expiryData = [
    {
      label: "Within 30 days",
      value: 24,
      width: "82%",
      color: "bg-amber-400",
    },
    {
      label: "Within 60 days",
      value: 16,
      width: "55%",
      color: "bg-brand",
    },
    {
      label: "Within 90 days",
      value: 8,
      width: "28%",
      color: "bg-mint",
    },
  ];

  return (
    <div className="rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted">
            Expiry review
          </p>

          <p className="mt-1 font-heading text-3xl font-semibold text-white">
            48
            <span className="ml-2 text-sm font-normal text-muted">
              batches
            </span>
          </p>
        </div>

        <CalendarClock
          size={25}
          className="text-mint"
        />
      </div>

      <div className="space-y-4">
        {expiryData.map((item, index) => (
          <div key={item.label}>
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-muted">
                {item.label}
              </span>

              <span className="text-white">
                {item.value}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{
                  width: reduceMotion ? item.width : 0,
                }}
                whileInView={{ width: item.width }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 1.2,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className={`h-full rounded-full ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Shipment intelligence visual

function ShipmentVisual() {
  const reduceMotion = useReducedMotion();

  const stops = [
    { label: "Warehouse", icon: Warehouse },
    { label: "Dispatched", icon: Package },
    { label: "In transit", icon: Truck },
    { label: "Destination", icon: MapPin },
  ];

  return (
    <div className="rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted">
            Shipment PV-1082
          </p>

          <p className="mt-1 font-heading text-2xl font-semibold">
            In transit
          </p>
        </div>

        <div className="rounded-full bg-mint/10 px-3 py-2 text-xs text-mint">
          Sample journey
        </div>
      </div>

      <div className="relative mt-9">
        <div className="absolute left-[12%] right-[12%] top-6 h-px bg-white/15" />

        <motion.div
          className="absolute left-[12%] top-6 h-px bg-mint shadow-[0_0_10px_#A3F7BF]"
          initial={{ width: reduceMotion ? "50%" : 0 }}
          whileInView={{ width: "50%" }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1.5,
          }}
        />

        <div className="relative grid grid-cols-4 gap-2">
          {stops.map((stop, index) => {
            const Icon = stop.icon;

            return (
              <div
                key={stop.label}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  animate={
                    index === 2 && !reduceMotion
                      ? {
                          boxShadow: [
                            "0 0 0px #14B8A600",
                            "0 0 20px #14B8A660",
                            "0 0 0px #14B8A600",
                          ],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                    index < 3
                      ? "border-mint/30 bg-[#12352D] text-mint"
                      : "border-white/10 bg-midnight text-muted"
                  }`}
                >
                  <Icon size={20} />
                </motion.div>

                <p className="mt-3 text-[10px] text-muted sm:text-xs">
                  {stop.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
        <span className="text-muted">
          Transport conditions
        </span>

        <span className="flex items-center gap-2 text-mint">
          <CheckCircle2 size={14} />
          Recorded
        </span>
      </div>
    </div>
  );
}

// Recall intelligence visual

function RecallVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-3 rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="flex items-center gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
        <motion.div
          animate={
            reduceMotion
              ? {}
              : { opacity: [1, 0.5, 1] }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-amber-400"
        >
          <AlertTriangle size={24} />
        </motion.div>

        <div>
          <p className="text-sm font-medium text-amber-300">
            Quality review required
          </p>

          <p className="mt-1 text-xs text-muted">
            Batch BT-10942
          </p>
        </div>
      </div>

      {[
        "Affected batch identified",
        "Distribution records located",
        "Quality assessment pending",
      ].map((item, index) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            delay: reduceMotion ? 0 : index * 0.15,
          }}
          className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/3 p-3"
        >
          {index < 2 ? (
            <CheckCircle2
              size={16}
              className="shrink-0 text-mint"
            />
          ) : (
            <Activity
              size={16}
              className="shrink-0 text-amber-400"
            />
          )}

          <span className="text-xs text-white/75">
            {item}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

// Product verification visual

function VerificationVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-mint/20 bg-mint/5">
          <Package
            size={40}
            strokeWidth={1.2}
            className="text-mint"
          />

          <motion.div
            className="absolute inset-x-2 h-0.5 bg-mint shadow-[0_0_12px_#A3F7BF]"
            animate={
              reduceMotion
                ? { top: "50%" }
                : { top: ["10%", "90%", "10%"] }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div>
          <p className="text-xs text-muted">
            Product record
          </p>

          <p className="mt-1 font-heading text-xl font-semibold">
            PV-40281
          </p>

          <p className="mt-2 flex items-center gap-2 text-xs text-mint">
            <CheckCircle2 size={14} />
            Record matched
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
        {[
          "Product identifier",
          "Batch information",
          "Supplier documentation",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between text-xs"
          >
            <span className="text-muted">{item}</span>

            <CheckCircle2
              size={15}
              className="text-mint"
            />
          </div>
        ))}
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-muted">
        Record matching does not establish product authenticity.
      </p>
    </div>
  );
}

// AI intelligence visual

function AIVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative flex items-center gap-4">
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  boxShadow: [
                    "0 0 10px #14B8A620",
                    "0 0 30px #14B8A660",
                    "0 0 10px #14B8A620",
                  ],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-mint/30 bg-brand/10"
        >
          <BrainCircuit
            size={30}
            className="text-mint"
          />
        </motion.div>

        <div>
          <p className="font-heading text-lg font-semibold">
            Intelligence assistant
          </p>

          <p className="mt-1 text-xs text-mint">
            Illustrative risk insight
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
        }}
        className="relative mt-5 rounded-xl border border-mint/10 bg-mint/5 p-4"
      >
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-mint">
          <Sparkles size={15} />
          Suggested review
        </div>

        <p className="text-sm leading-relaxed text-white/80">
          Repeated temperature deviations have been
          identified in the sample storage records.
          Consider reviewing equipment performance and
          potentially affected batches.
        </p>
      </motion.div>

      <div className="relative mt-4 flex items-center gap-2 text-xs text-muted">
        <ShieldCheck size={15} className="text-mint" />
        Human assessment required
      </div>
    </div>
  );
}

// Compliance intelligence visual

function ComplianceVisual() {
  const reduceMotion = useReducedMotion();

  const records = [
    "Storage condition records",
    "Batch distribution history",
    "Incident documentation",
    "Quality review records",
  ];

  return (
    <div className="rounded-2xl border border-mint/10 bg-midnight/70 p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted">
            Documentation workspace
          </p>

          <p className="mt-1 font-heading text-xl font-semibold">
            Quality records
          </p>
        </div>

        <FileCheck size={24} className="text-mint" />
      </div>

      <div className="space-y-3">
        {records.map((record, index) => (
          <motion.div
            key={record}
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : -10,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : index * 0.12,
            }}
            className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/3 p-3"
          >
            <FileCheck
              size={16}
              className="shrink-0 text-mint"
            />

            <span className="text-xs text-white/75">
              {record}
            </span>

            <CheckCircle2
              size={15}
              className="ml-auto shrink-0 text-mint"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Select the visual for each module

function ModuleVisual({ id }: { id: string }) {
  switch (id) {
    case "cold-chain":
      return <ColdChainVisual />;

    case "batch-trace":
      return <BatchTraceVisual />;

    case "expiry":
      return <ExpiryVisual />;

    case "shipments":
      return <ShipmentVisual />;

    case "recalls":
      return <RecallVisual />;

    case "verification":
      return <VerificationVisual />;

    case "ai":
      return <AIVisual />;

    case "compliance":
      return <ComplianceVisual />;

    default:
      return null;
  }
}

// Main intelligence modules section

export default function IntelligenceModules() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="intelligence-modules"
      className="relative isolate overflow-hidden bg-[#091C19] py-20 text-white lg:py-28"
    >
      {/* Ambient lighting */}

      <div className="pointer-events-none absolute -left-60 top-40 h-150 w-150 rounded-full bg-brand/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-60 bottom-20 h-150 w-150 rounded-full bg-mint/5 blur-[160px]" />

      {/* Background grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      <div className="relative mx-auto max-w-360 px-5 sm:px-10">

        {/* Section heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mb-16 max-w-230 text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">
            <Layers3 size={16} className="text-mint" />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              The intelligence suite
            </span>
          </div>

          <h2 className="font-heading text-[clamp(2.5rem,4.8vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
            Eight powerful capabilities.

            <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">
              One connected platform.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-170 text-base leading-relaxed text-muted sm:text-lg">
            From storage conditions to product records,
            Pharmavexis brings pharmaceutical intelligence
            together in a single connected workspace.
          </p>
        </motion.div>

        {/* Intelligence bento grid */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <motion.article
                key={module.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : (index % 2) * 0.12,
                }}
                className={`group relative isolate flex flex-col overflow-hidden rounded-3xl border border-mint/15 bg-linear-to-br from-[#102D28] to-[#0A1D19] p-6 transition-all duration-500 hover:border-mint/40 sm:p-8 ${module.layout}`}
              >
                {/* Hover glow */}

                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

                {/* Card header */}

                <div className="relative mb-6 flex items-center justify-between">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-mint/20 bg-mint/5 text-mint transition-all duration-500 group-hover:bg-mint/15 group-hover:shadow-[0_0_25px_#14B8A620]">
                    <Icon
                      size={25}
                      strokeWidth={1.7}
                    />
                  </div>

                  <span className="font-heading text-3xl font-medium text-white/20">
                    {module.number}
                  </span>
                </div>

                {/* Module information */}

                <div className="relative mb-6">
                  <h3 className="font-heading text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                    {module.title}
                  </h3>

                  <p className="mt-3 max-w-145 text-sm leading-relaxed text-muted sm:text-base">
                    {module.description}
                  </p>
                </div>

                {/* Animated visual */}

                <div className="relative mt-auto">
                  <ModuleVisual id={module.id} />
                </div>

                {/* Card action */}

                <Link
                  to={"/platform/"+["cold-chain","batch-traceability","expiry-intelligence","shipment-intelligence","recall-management","product-verification","predictive-intelligence","compliance"][index]}
                  className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-medium text-mint transition-colors hover:text-white"
                >
                  Explore capability

                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />
                </Link>

                {/* Edge lighting */}

                <div className="pointer-events-none absolute inset-x-12 bottom-0 h-px bg-linear-to-r from-transparent via-mint to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>

        {/* Section footer */}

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
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="mt-12 flex flex-col items-center text-center"
        >
          <div className="mb-7 flex items-center gap-2 text-xs text-muted">
            <ShieldCheck
              size={15}
              className="text-brand"
            />
            Illustrative platform data
          </div>

          <Link
            to="/request-demo"
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-mint px-7 py-4 text-sm font-semibold text-midnight transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_#A3F7BF30]"
          >
            Request a demo

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
