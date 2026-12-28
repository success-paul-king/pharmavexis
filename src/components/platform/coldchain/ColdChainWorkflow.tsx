
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Activity,
  AlertTriangle,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

const steps = [
  {
    title: "Monitor",
    heading: "Understand environmental conditions.",
    description:
      "Bring reported environmental readings into one operational view to understand conditions across pharmaceutical storage and distribution facilities.",
    features: [
      "Temperature and humidity readings",
      "Configured storage thresholds",
      "Facility-level environmental records",
    ],
    icon: Activity,
    color: "#A3F7BF",
  },
  {
    title: "Detect",
    heading: "Identify conditions requiring attention.",
    description:
      "Compare environmental readings against configured requirements and identify potential excursions for further investigation.",
    features: [
      "Configured threshold comparisons",
      "Temperature excursion identification",
      "Prioritised quality review information",
    ],
    icon: AlertTriangle,
    color: "#FCD34D",
  },
  {
    title: "Respond",
    heading: "Support informed quality decisions.",
    description:
      "Provide quality teams with relevant environmental records and incident information to support assessment and documented follow-up.",
    features: [
      "Incident and excursion documentation",
      "Qualified personnel assessment",
      "Review and follow-up records",
    ],
    icon: ClipboardCheck,
    color: "#5EEAD4",
  },
];

export default function ColdChainWorkflow() {
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();

  const step = steps[activeStep];
  const ActiveIcon = step.icon;

  return (
    <section className="relative isolate overflow-hidden bg-midnight py-14 text-white lg:py-20">

      <div className="pointer-events-none absolute -right-30 top-0 h-100 w-100 rounded-full bg-brand/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}

        <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              From monitoring to action
            </p>

            <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Monitor. Detect. Respond.
            </h2>

            <p className="mt-4 max-w-150 text-sm leading-relaxed text-muted sm:text-base">
              A connected workflow designed to support
              pharmaceutical quality teams.
            </p>

          </div>

          <Link
            to="/platform"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-mint"
          >
            Explore the platform

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

        </div>

        {/* Workflow selectors */}

        <div className="grid grid-cols-3 gap-3">

          {steps.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeStep === index;

            return (
              <button
                key={item.title}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveStep(index)}
                className={`relative cursor-pointer overflow-hidden rounded-xl border p-4 text-left transition-colors sm:p-5 ${
                  isActive
                    ? "border-mint/50 bg-[#163C32]"
                    : "border-white/10 bg-[#0D2422] hover:border-mint/30"
                }`}
              >

                <div className="flex items-center justify-between gap-2">

                  <Icon
                    size={24}
                    strokeWidth={1.7}
                    style={{ color: item.color }}
                  />

                  <span className="hidden text-[10px] text-muted sm:block">
                    STEP 0{index + 1}
                  </span>

                </div>

                <p className="mt-4 font-heading text-sm font-semibold sm:text-lg">
                  {item.title}
                </p>

                {isActive && (
                  <motion.span
                    layoutId="coldchain-active-step"
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                    }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-mint"
                  />
                )}

              </button>
            );
          })}

        </div>

        {/* Selected workflow content */}

        <div className="mt-4 rounded-2xl border border-mint/10 bg-[#0D2422] p-6 sm:p-8">

          <AnimatePresence mode="wait">

            <motion.div
              key={activeStep}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]"
            >

              <div>

                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    color: step.color,
                    backgroundColor: `${step.color}15`,
                  }}
                >
                  <ActiveIcon
                    size={25}
                    strokeWidth={1.7}
                  />
                </div>

                <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                  {step.heading}
                </h3>

                <p className="mt-4 max-w-140 text-sm leading-relaxed text-muted sm:text-base">
                  {step.description}
                </p>

              </div>

              <div className="space-y-3">

                {step.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/3 p-4"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-mint"
                    />

                    <span className="text-sm text-white/85">
                      {feature}
                    </span>
                  </div>
                ))}

              </div>

            </motion.div>

          </AnimatePresence>

        </div>

        {/* Quality oversight note */}

        <div className="mt-5 flex items-start gap-3">

          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-mint"
          />

          <p className="max-w-220 text-xs leading-relaxed text-muted">
            Storage requirements vary by pharmaceutical
            product. Excursion alerts support investigation
            and do not independently determine product
            safety, suitability or release decisions.
          </p>

        </div>

      </div>

    </section>
  );
}
