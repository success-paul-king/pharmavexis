
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Cpu,
  Database,
  Thermometer,
  Package,
  ScanBarcode,
  Truck,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  BellRing,
  ChartNoAxesCombined,
  FileText,
  Network,
  Layers3,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Activity,
  Code2,
} from "lucide-react";

import { Link } from "react-router-dom";

const inputNodes = [
  {
    label: "IoT sensors",
    icon: Thermometer,
  },
  {
    label: "Inventory",
    icon: Package,
  },
  {
    label: "Batch records",
    icon: ScanBarcode,
  },
  {
    label: "Shipments",
    icon: Truck,
  },
];

const outputNodes = [
  {
    label: "Risk alerts",
    icon: BellRing,
  },
  {
    label: "Analytics",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Traceability",
    icon: Network,
  },
  {
    label: "Reports",
    icon: FileText,
  },
];

const technologyLayers = [
  {
    id: "data",
    number: "01",
    icon: Database,
    title: "Connected data architecture",
    description:
      "Bring fragmented pharmaceutical information into a structured, connected data environment.",
    details:
      "A unified information layer designed to connect inventory systems, environmental monitoring devices, batch records and distribution information.",
    features: [
      "Structured data ingestion",
      "Connected operational records",
      "Integration-ready interfaces",
      "Centralised information management",
    ],
  },
  {
    id: "intelligence",
    number: "02",
    icon: BrainCircuit,
    title: "Intelligent processing",
    description:
      "Transform operational information into meaningful insights and prioritised risk indicators.",
    details:
      "An intelligence layer designed to analyse operational patterns, highlight anomalies and support pharmaceutical teams with evidence for qualified human review.",
    features: [
      "Operational pattern analysis",
      "Risk identification",
      "Anomaly detection",
      "Human-centred decision support",
    ],
  },
  {
    id: "cloud",
    number: "03",
    icon: Cloud,
    title: "Cloud-ready infrastructure",
    description:
      "A modular architecture designed to support growing pharmaceutical operations.",
    details:
      "A proposed cloud architecture designed around scalable processing, distributed operations and connected pharmaceutical facilities.",
    features: [
      "Modular service architecture",
      "Scalable data processing",
      "Multi-location operations",
      "Integration flexibility",
    ],
  },
  {
    id: "security",
    number: "04",
    icon: ShieldCheck,
    title: "Security by design",
    description:
      "Data protection and responsible access management considered throughout the architecture.",
    details:
      "A planned security framework focused on protecting pharmaceutical operational information through controlled access, activity records and appropriate data protection measures.",
    features: [
      "Role-based access design",
      "Encryption architecture",
      "Activity and audit records",
      "Data governance controls",
    ],
  },
];

// Animated architecture diagram

function ArchitectureDiagram() {
  const reduceMotion = useReducedMotion();

  const positions = [65, 155, 245, 335];

  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-mint/15 bg-[#081B18] px-4 py-8 sm:px-8 lg:px-12">

      {/* Background grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* Central ambient lighting */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[100px]" />

      {/* Architecture heading */}

      <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <div className="rounded-xl border border-mint/15 bg-mint/5 p-3">
            <Network
              size={21}
              className="text-mint"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Connected architecture
            </p>

            <p className="mt-1 text-xs text-muted">
              Pharmaceutical intelligence ecosystem
            </p>
          </div>

        </div>

        <div className="flex items-center gap-2 rounded-full border border-mint/15 bg-mint/5 px-3 py-2">

          <span className="h-2 w-2 rounded-full bg-mint" />

          <span className="text-[10px] font-medium uppercase tracking-widest text-mint">
            Architecture overview
          </span>

        </div>

      </div>

      {/* Desktop architecture */}

      <div className="relative hidden min-h-110 md:block">

        {/* Animated connections */}

        <svg
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >

          <defs>
            <linearGradient
              id="architecture-connection"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop
                offset="0%"
                stopColor="#14B8A6"
                stopOpacity="0.2"
              />

              <stop
                offset="50%"
                stopColor="#A3F7BF"
                stopOpacity="0.8"
              />

              <stop
                offset="100%"
                stopColor="#14B8A6"
                stopOpacity="0.2"
              />
            </linearGradient>
          </defs>

          {positions.map((y, index) => {

            const inputPath =
              `M190 ${y} C310 ${y}, 310 200, 430 200`;

            const outputPath =
              `M570 200 C690 200, 690 ${y}, 810 ${y}`;

            return (
              <g key={index}>

                <path
                  d={inputPath}
                  stroke="url(#architecture-connection)"
                  strokeWidth="1.5"
                  fill="none"
                />

                <path
                  d={outputPath}
                  stroke="url(#architecture-connection)"
                  strokeWidth="1.5"
                  fill="none"
                />

                {!reduceMotion && (
                  <>
                    <circle
                      r="3.5"
                      fill="#A3F7BF"
                    >
                      <animateMotion
                        path={inputPath}
                        dur={`${3 + index * 0.4}s`}
                        begin={`${index * 0.5}s`}
                        repeatCount="indefinite"
                      />
                    </circle>

                    <circle
                      r="3.5"
                      fill="#14B8A6"
                    >
                      <animateMotion
                        path={outputPath}
                        dur={`${3.5 + index * 0.4}s`}
                        begin={`${index * 0.6}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </>
                )}

              </g>
            );
          })}

        </svg>

        {/* Input nodes */}

        <div className="absolute inset-y-0 left-0 flex w-[22%] flex-col justify-around">

          {inputNodes.map((node, index) => {

            const Icon = node.icon;

            return (
              <motion.div
                key={node.label}
                initial={{
                  opacity: 0,
                  x: reduceMotion ? 0 : -15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className="relative flex items-center gap-3 rounded-xl border border-mint/20 bg-[#102D28] p-3 shadow-lg lg:p-4"
              >

                <div className="shrink-0 rounded-lg border border-mint/10 bg-mint/5 p-2">
                  <Icon
                    size={19}
                    className="text-mint"
                  />
                </div>

                <span className="text-xs font-medium text-white/85 lg:text-sm">
                  {node.label}
                </span>

                <div className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-mint shadow-[0_0_12px_#A3F7BF]" />

              </motion.div>
            );
          })}

        </div>

        {/* Central intelligence engine */}

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">

          <div className="relative flex h-44 w-44 items-center justify-center lg:h-56 lg:w-56">

            {/* Outer rotating ring */}

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : { rotate: 360 }
              }
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-dashed border-mint/30"
            />

            {/* Inner rotating ring */}

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : { rotate: -360 }
              }
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-4 rounded-full border border-brand/30 border-t-mint"
            />

            {/* Pulsing glow */}

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      scale: [0.9, 1.12, 0.9],
                      opacity: [0.25, 0.65, 0.25],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-8 rounded-full bg-brand/30 blur-2xl"
            />

            {/* Processor */}

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      boxShadow: [
                        "0 0 20px #14B8A630",
                        "0 0 55px #14B8A660",
                        "0 0 20px #14B8A630",
                      ],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-mint/50 bg-[#123B32] lg:h-30 lg:w-30"
            >

              <Cpu
                size={54}
                strokeWidth={1.2}
                className="text-mint"
              />

            </motion.div>

            {/* Orbiting particle */}

            {!reduceMotion && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="pointer-events-none absolute inset-0"
              >

                <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-mint shadow-[0_0_18px_#A3F7BF]" />

              </motion.div>
            )}

          </div>

          <p className="mt-5 text-center font-heading text-sm font-semibold tracking-[0.15em] text-mint lg:text-base">
            PHARMAVEXIS
          </p>

          <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-muted">
            Intelligence engine
          </p>

        </div>

        {/* Output nodes */}

        <div className="absolute inset-y-0 right-0 flex w-[22%] flex-col justify-around">

          {outputNodes.map((node, index) => {

            const Icon = node.icon;

            return (
              <motion.div
                key={node.label}
                initial={{
                  opacity: 0,
                  x: reduceMotion ? 0 : 15,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className="relative flex items-center gap-3 rounded-xl border border-mint/20 bg-[#102D28] p-3 shadow-lg lg:p-4"
              >

                <div className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_12px_#14B8A6]" />

                <div className="shrink-0 rounded-lg border border-mint/10 bg-mint/5 p-2">

                  <Icon
                    size={19}
                    className="text-mint"
                  />

                </div>

                <span className="text-xs font-medium text-white/85 lg:text-sm">
                  {node.label}
                </span>

              </motion.div>
            );
          })}

        </div>

      </div>

      {/* Mobile architecture */}

      <div className="relative md:hidden">

        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-mint">
          Connected data sources
        </p>

        <div className="grid grid-cols-2 gap-3">

          {inputNodes.map((node) => {

            const Icon = node.icon;

            return (
              <div
                key={node.label}
                className="flex items-center gap-3 rounded-xl border border-mint/15 bg-[#102D28] p-3"
              >

                <Icon
                  size={19}
                  className="shrink-0 text-mint"
                />

                <span className="text-xs text-white/80">
                  {node.label}
                </span>

              </div>
            );
          })}

        </div>

        <div className="mx-auto h-12 w-px bg-linear-to-b from-brand/20 to-mint" />

        <div className="flex flex-col items-center">

          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    boxShadow: [
                      "0 0 20px #14B8A630",
                      "0 0 45px #14B8A660",
                      "0 0 20px #14B8A630",
                    ],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="flex h-28 w-28 items-center justify-center rounded-3xl border border-mint/40 bg-[#123B32]"
          >

            <Cpu
              size={55}
              strokeWidth={1.3}
              className="text-mint"
            />

          </motion.div>

          <p className="mt-5 font-heading text-sm font-semibold tracking-widest text-mint">
            PHARMAVEXIS
          </p>

          <p className="mt-2 text-xs text-muted">
            Intelligence engine
          </p>

        </div>

        <div className="mx-auto h-12 w-px bg-linear-to-b from-mint to-brand/20" />

        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-mint">
          Operational intelligence
        </p>

        <div className="grid grid-cols-2 gap-3">

          {outputNodes.map((node) => {

            const Icon = node.icon;

            return (
              <div
                key={node.label}
                className="flex items-center gap-3 rounded-xl border border-mint/15 bg-[#102D28] p-3"
              >

                <Icon
                  size={19}
                  className="shrink-0 text-mint"
                />

                <span className="text-xs text-white/80">
                  {node.label}
                </span>

              </div>
            );
          })}

        </div>

      </div>

      {/* Architecture footer */}

      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">

        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-mint" />
          Data ingestion
        </div>

        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-brand" />
          Intelligence processing
        </div>

        <div className="flex items-center gap-2 text-xs text-muted">
          <Activity size={15} className="text-mint" />
          Connected workflows
        </div>

      </div>

      <p className="relative mt-5 text-center text-[11px] text-muted">
        Conceptual technology architecture
      </p>

    </div>
  );
}

// Main technology section

export default function TechnologySection() {

  const [activeLayer, setActiveLayer] = useState(0);

  const reduceMotion = useReducedMotion();

  const selectedLayer = technologyLayers[activeLayer];

  const ActiveIcon = selectedLayer.icon;

  return (
    <section
      id="technology"
      className="relative isolate overflow-hidden bg-midnight py-24 text-white lg:py-32"
    >

      {/* Ambient lighting */}

      <div className="pointer-events-none absolute -left-60 top-20 h-150 w-150 rounded-full bg-brand/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-60 bottom-20 h-150 w-150 rounded-full bg-mint/5 blur-[160px]" />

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
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="mx-auto mb-16 max-w-240 text-center"
        >

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">

            <Code2
              size={16}
              className="text-mint"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              The technology behind Pharmavexis
            </span>

          </div>

          <h2 className="font-heading text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.055em]">

            Engineered for intelligence.

            <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">
              Designed for integrity.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-180 text-base leading-relaxed text-muted sm:text-lg">

            A connected technology architecture designed to bring
            pharmaceutical data, intelligent processing and operational
            decision support into one unified ecosystem.

          </p>

        </motion.div>

        {/* Architecture visual */}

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
        >

          <ArchitectureDiagram />

        </motion.div>

        {/* Technology layers heading */}

        <div className="mt-20 mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <div className="mb-4 flex items-center gap-2 text-mint">

              <Layers3 size={17} />

              <span className="text-xs font-semibold uppercase tracking-widest">
                Technology foundation
              </span>

            </div>

            <h3 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">

              Four layers.

              <span className="block text-mint">
                One intelligent ecosystem.
              </span>

            </h3>

          </div>

          <p className="max-w-115 text-sm leading-relaxed text-muted sm:text-base">

            Explore the architectural principles behind the
            Pharmavexis platform.

          </p>

        </div>

        {/* Interactive technology cards */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {technologyLayers.map((layer, index) => {

            const Icon = layer.icon;

            const isActive = activeLayer === index;

            return (
              <motion.button
                key={layer.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveLayer(index)}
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
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className={`group relative isolate cursor-pointer overflow-hidden rounded-2xl border p-6 text-left transition-colors duration-300 ${
                  isActive
                    ? "border-mint/50 bg-[#12352D]"
                    : "border-mint/10 bg-[#0D2422] hover:border-mint/30"
                }`}
              >

                {isActive && (
                  <motion.div
                    layoutId="active-technology-layer"
                    className="absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-mint to-transparent"
                  />
                )}

                <div className="mb-6 flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-mint/15 bg-mint/5">

                    <Icon
                      size={25}
                      strokeWidth={1.6}
                      className="text-mint"
                    />

                  </div>

                  <span className="font-heading text-2xl text-white/20">
                    {layer.number}
                  </span>

                </div>

                <h4 className="font-heading text-xl font-semibold tracking-tight">

                  {layer.title}

                </h4>

                <p className="mt-3 text-sm leading-relaxed text-muted">

                  {layer.description}

                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">

                  <span className="text-xs font-medium text-mint">
                    {isActive ? "Selected" : "Explore layer"}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="text-mint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />

                </div>

              </motion.button>
            );
          })}

        </div>

        {/* Dynamic technology details */}

        <div className="mt-5 overflow-hidden rounded-2xl border border-mint/15 bg-[#0D2422]">

          <AnimatePresence mode="wait">

            <motion.div
              key={selectedLayer.id}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -10,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
              }}
              className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:items-center"
            >

              <div>

                <div className="mb-5 inline-flex rounded-xl border border-mint/20 bg-mint/5 p-4">

                  <ActiveIcon
                    size={30}
                    strokeWidth={1.5}
                    className="text-mint"
                  />

                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-mint">

                  Architecture layer {selectedLayer.number}

                </p>

                <h4 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">

                  {selectedLayer.title}

                </h4>

                <p className="mt-4 max-w-150 text-sm leading-relaxed text-muted sm:text-base">

                  {selectedLayer.details}

                </p>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                {selectedLayer.features.map((feature, index) => (

                  <motion.div
                    key={feature}
                    initial={{
                      opacity: 0,
                      x: reduceMotion ? 0 : 10,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: reduceMotion ? 0 : index * 0.08,
                    }}
                    className="flex min-h-20 items-center gap-3 rounded-xl border border-mint/10 bg-midnight/50 p-4"
                  >

                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-mint"
                    />

                    <span className="text-sm leading-relaxed text-white/80">

                      {feature}

                    </span>

                  </motion.div>

                ))}

              </div>

            </motion.div>

          </AnimatePresence>

        </div>

        {/* Bottom CTA */}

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
          className="mt-12 flex flex-col items-center text-center"
        >

          <p className="mb-6 max-w-150 text-sm leading-relaxed text-muted">

            Technology designed around connected information,
            responsible intelligence and pharmaceutical integrity.

          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-mint px-7 py-4 text-sm font-semibold text-midnight transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_#A3F7BF30]"
          >

            Talk to our team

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
