
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ShieldCheck,
  Shield,
  LockKeyhole,
  Fingerprint,
  FileCheck,
  ClipboardCheck,
  Database,
  KeyRound,
  UserRoundCheck,
  Activity,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const securityLayers = [
  {
    id: "protection",
    number: "01",
    icon: LockKeyhole,
    title: "Data protection",
    description:
      "A security architecture designed around protecting sensitive pharmaceutical operational information.",
    detail:
      "Pharmavexis is designed with data protection considerations across information storage, transmission and processing.",
    features: [
      "Encryption in transit design",
      "Encryption at rest design",
      "Protected information storage",
      "Secure communication architecture",
    ],
  },
  {
    id: "access",
    number: "02",
    icon: Fingerprint,
    title: "Access management",
    description:
      "Structured access controls designed to support appropriate information access across organisations.",
    detail:
      "A planned identity and access management framework that supports defined responsibilities, user permissions and organisational boundaries.",
    features: [
      "Role-based access control",
      "Identity management",
      "Organisation-level permissions",
      "Multi-factor authentication design",
    ],
  },
  {
    id: "audit",
    number: "03",
    icon: FileCheck,
    title: "Audit readiness",
    description:
      "Connected operational records designed to support transparency and structured quality reviews.",
    detail:
      "An information architecture designed to organise operational activities, changes, incidents and quality documentation for authorised review.",
    features: [
      "Activity and event records",
      "Incident documentation",
      "Traceable operational changes",
      "Inspection preparation",
    ],
  },
  {
    id: "governance",
    number: "04",
    icon: ClipboardCheck,
    title: "Quality governance",
    description:
      "Responsible pharmaceutical intelligence built around accountability and human oversight.",
    detail:
      "Structured workflows designed to support qualified pharmaceutical personnel in reviewing risks, documenting decisions and managing operational responsibilities.",
    features: [
      "Human-centred decision support",
      "Quality assessment workflows",
      "Documented review processes",
      "Operational accountability",
    ],
  },
];

const securityNodes = [
  {
    label: "Data protection",
    icon: Database,
    position: "left-3 top-8 sm:left-6 sm:top-12",
  },
  {
    label: "Access control",
    icon: KeyRound,
    position: "right-3 top-8 sm:right-6 sm:top-12",
  },
  {
    label: "Audit records",
    icon: FileCheck,
    position: "bottom-8 left-3 sm:bottom-12 sm:left-6",
  },
  {
    label: "Governance",
    icon: UserRoundCheck,
    position: "bottom-8 right-3 sm:bottom-12 sm:right-6",
  },
];

// Animated security shield

function SecurityVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative isolate flex min-h-115 flex-col overflow-hidden rounded-xl border border-mint/15 bg-[#061311] text-white sm:min-h-140">

      {/* Background grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* Ambient glow */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-90 w-90 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[100px]" />

      {/* Visual header */}

      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 p-5 sm:p-6">

        <div className="flex items-center gap-3">

          <div className="rounded-xl border border-mint/15 bg-mint/5 p-3">

            <ShieldCheck
              size={21}
              className="text-mint"
            />

          </div>

          <div>

            <p className="text-sm font-semibold">
              Security architecture
            </p>

            <p className="mt-1 text-xs text-muted">
              Protection and governance
            </p>

          </div>

        </div>

        <Activity
          size={21}
          className="shrink-0 text-mint"
        />

      </div>

      {/* Main visual area */}

      <div className="relative flex min-h-85 flex-1 items-center justify-center sm:min-h-105">

        {/* Connecting lines */}

        <svg
          viewBox="0 0 500 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >

          {[
            "M90 65 C160 65 160 140 250 200",
            "M410 65 C340 65 340 140 250 200",
            "M90 335 C160 335 160 260 250 200",
            "M410 335 C340 335 340 260 250 200",
          ].map((path, index) => (

            <g key={path}>

              <path
                d={path}
                stroke="#14B8A6"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />

              {!reduceMotion && (

                <circle
                  r="3"
                  fill="#A3F7BF"
                >

                  <animateMotion
                    path={path}
                    dur={`${3 + index * 0.4}s`}
                    begin={`${index * 0.5}s`}
                    repeatCount="indefinite"
                  />

                </circle>

              )}

            </g>

          ))}

        </svg>

        {/* Security nodes */}

        {securityNodes.map((node, index) => {

          const Icon = node.icon;

          return (
            <motion.div
              key={node.label}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.12,
              }}
              className={`absolute z-20 flex items-center gap-2 rounded-xl border border-mint/20 bg-[#102D28]/95 px-3 py-3 shadow-xl backdrop-blur-xl sm:px-4 ${node.position}`}
            >

              <Icon
                size={17}
                className="shrink-0 text-mint"
              />

              <span className="text-[10px] font-medium text-white/85 sm:text-xs">

                {node.label}

              </span>

            </motion.div>
          );
        })}

        {/* Central security system */}

        <div className="relative flex h-60 w-60 items-center justify-center sm:h-80 sm:w-80">

          {/* Outer static ring */}

          <div className="absolute inset-0 rounded-full border border-mint/10" />

          {/* Rotating dashed ring */}

          <motion.div
            animate={
              reduceMotion
                ? {}
                : { rotate: 360 }
            }
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-3 rounded-full border border-dashed border-mint/30"
          />

          {/* Second rotating ring */}

          <motion.div
            animate={
              reduceMotion
                ? {}
                : { rotate: -360 }
            }
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-8 rounded-full border border-brand/20 border-t-mint/80 border-b-mint/50"
          />

          {/* Inner ring */}

          <div className="absolute inset-13 rounded-full border border-mint/15" />

          {/* Orbiting particles */}

          {!reduceMotion && (

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
              }}
              className="pointer-events-none absolute inset-3"
            >

              <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-mint shadow-[0_0_15px_#A3F7BF]" />

              <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_15px_#14B8A6]" />

            </motion.div>

          )}

          {/* Shield glow */}

          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    scale: [0.9, 1.1, 0.9],
                    opacity: [0.25, 0.65, 0.25],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-16 rounded-full bg-brand/40 blur-3xl"
          />

          {/* Main shield */}

          <motion.div
            initial={{
              scale: reduceMotion ? 1 : 0.9,
              opacity: 0,
            }}
            whileInView={{
              scale: 1,
              opacity: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
            className="relative flex h-36 w-36 items-center justify-center sm:h-48 sm:w-48"
          >

            <svg
              viewBox="0 0 180 200"
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >

              <defs>

                <linearGradient
                  id="security-shield-gradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >

                  <stop
                    offset="0%"
                    stopColor="#14B8A6"
                    stopOpacity="0.4"
                  />

                  <stop
                    offset="100%"
                    stopColor="#061311"
                  />

                </linearGradient>

              </defs>

              <path
                d="M90 10 L160 38 V100 C160 142 132 171 90 190 C48 171 20 142 20 100 V38 Z"
                fill="url(#security-shield-gradient)"
                stroke="#A3F7BF"
                strokeWidth="2"
              />

              <path
                d="M90 24 L147 47 V100 C147 135 124 159 90 176 C56 159 33 135 33 100 V47 Z"
                fill="none"
                stroke="#14B8A6"
                strokeWidth="1.5"
                strokeOpacity="0.8"
              />

            </svg>

            <LockKeyhole
              size={52}
              strokeWidth={1.4}
              className="relative -mt-2 text-mint drop-shadow-[0_0_12px_#14B8A6] sm:h-16 sm:w-16"
            />

          </motion.div>

        </div>

      </div>

      {/* Security visual footer */}

      <div className="relative z-10 border-t border-white/10 px-5 py-6 text-center">

        <p className="font-heading text-sm font-semibold tracking-[0.18em] text-mint">

          PHARMAVEXIS SECURITY

        </p>

        <p className="mt-2 text-xs text-muted">

          Proposed protection and governance architecture

        </p>

      </div>

    </div>
  );
}

// Main security section

export default function SecuritySection() {

  const [activeLayer, setActiveLayer] = useState(0);

  const reduceMotion = useReducedMotion();

  const selectedLayer = securityLayers[activeLayer];

  const ActiveIcon = selectedLayer.icon;

  return (
    <section
      id="security"
      className="relative isolate overflow-hidden bg-midnight py-14 text-white lg:py-20"
    >

      {/* Ambient background */}

      <div className="pointer-events-none absolute -right-60 top-0 h-150 w-150 rounded-full bg-brand/10 blur-[160px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-120 w-120 rounded-full bg-mint/10 blur-[140px]" />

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
          className="mb-12 max-w-240 text-left"
        >

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-2">

            <ShieldCheck
              size={16}
              className="text-[#68eb9d]"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#68eb9d]">

              Security and governance

            </span>

          </div>

          <h1 className="font-heading text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.055em]">

            Built around trust.

            <span className="block bg-linear-to-r from-[#087C73] to-brand bg-clip-text text-transparent">

              Designed for responsibility.

            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-170 text-base leading-relaxed text-[#afc6b7] sm:text-lg">

            Pharmaceutical intelligence demands more than
            connected information. It requires responsible
            data management, appropriate access controls
            and accountable operational workflows.

          </p>

        </motion.div>

        {/* Main security layout */}

        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">

          {/* Animated security visual */}

          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
          >

            <SecurityVisual />

          </motion.div>

          {/* Interactive security layers */}

          <div className="grid gap-4 sm:grid-cols-2">

            {securityLayers.map((layer, index) => {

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
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  className={`group relative isolate flex cursor-pointer flex-col overflow-hidden rounded-2xl border p-6 text-left transition-colors duration-300 ${
                    isActive
                      ? "border-[#68eb9d]/50 bg-[#153e29]"
                      : "border-[#24412e] bg-emerald-dark hover:border-brand/40"
                  }`}
                >

                  {isActive && (

                    <motion.div
                      layoutId="active-security-layer"
                      className="absolute inset-x-6 top-0 h-0.5 bg-linear-to-r from-transparent via-[#68eb9d] to-transparent"
                    />

                  )}

                  <div className="mb-6 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/15 bg-brand/5">

                      <Icon
                        size={25}
                        strokeWidth={1.6}
                        className="text-[#68eb9d]"
                      />

                    </div>

                    <span className="font-heading text-2xl text-[#B7C9C2]">

                      {layer.number}

                    </span>

                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight">

                    {layer.title}

                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#afc6b7]">

                    {layer.description}

                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#24412e] pt-4">

                    <span className="text-xs font-semibold text-[#68eb9d]">

                      {isActive ? "Selected" : "Explore layer"}

                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-[#68eb9d] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </div>

                </motion.button>
              );
            })}

          </div>

        </div>

        {/* Dynamic security information */}

        <div className="mt-6 overflow-hidden rounded-xl border border-[#24412e] bg-emerald-dark shadow-[0_15px_60px_rgba(6,19,17,0.04)]">

          <AnimatePresence mode="wait">

            <motion.div
              key={selectedLayer.id}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -12,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
              }}
              className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:items-center"
            >

              {/* Selected layer information */}

              <div>

                <div className="mb-5 inline-flex rounded-xl border border-brand/15 bg-brand/5 p-4">

                  <ActiveIcon
                    size={30}
                    strokeWidth={1.5}
                    className="text-[#68eb9d]"
                  />

                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#68eb9d]">

                  Security layer {selectedLayer.number}

                </p>

                <h3 className="font-heading text-3xl font-semibold tracking-tight">

                  {selectedLayer.title}

                </h3>

                <p className="mt-4 max-w-145 leading-relaxed text-[#afc6b7]">

                  {selectedLayer.detail}

                </p>

              </div>

              {/* Security features */}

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
                    className="flex min-h-20 items-center gap-3 rounded-xl border border-[#24412e] bg-midnight p-4"
                  >

                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-[#68eb9d]"
                    />

                    <span className="text-sm leading-relaxed text-[#d3e9da]">

                      {feature}

                    </span>

                  </motion.div>

                ))}

              </div>

            </motion.div>

          </AnimatePresence>

        </div>

        {/* Governance statement */}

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
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#24412e] bg-emerald-dark/70 p-6 sm:p-8 lg:flex-row lg:items-center"
        >

          <div className="flex items-start gap-4">

            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/5">

              <Shield
                size={26}
                strokeWidth={1.6}
                className="text-[#68eb9d]"
              />

            </div>

            <div>

              <h4 className="font-heading text-lg font-semibold">

                Responsible intelligence. Human accountability.

              </h4>

              <p className="mt-2 max-w-180 text-sm leading-relaxed text-[#afc6b7]">

                Pharmavexis is designed to support qualified
                pharmaceutical professionals, not replace
                regulatory responsibilities, clinical judgement
                or product safety assessments.

              </p>

            </div>

          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#0D2422] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#14685C]"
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
