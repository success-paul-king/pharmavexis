
import { useEffect, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Database,
  BrainCircuit,
  ScanLine,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Workflow,
  Pause,
  Play,
  Activity,
} from "lucide-react";

import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    label: "Connect",
    icon: Database,
    title: "Connect your operations.",
    description:
      "Bring inventory records, storage conditions, shipment information and pharmaceutical batch data into one connected workspace.",
    features: [
      "Inventory and batch records",
      "Environmental sensor data",
      "Shipment and distribution records",
    ],
    status: "Data connection",
    metric: "Connected",
  },
  {
    number: "02",
    label: "Analyse",
    icon: BrainCircuit,
    title: "Turn data into intelligence.",
    description:
      "Organise operational information and analyse patterns across facilities, pharmaceutical products and distribution networks.",
    features: [
      "Operational data analysis",
      "Storage condition monitoring",
      "Cross-facility visibility",
    ],
    status: "Intelligence processing",
    metric: "Analysing",
  },
  {
    number: "03",
    label: "Detect",
    icon: ScanLine,
    title: "Identify risks earlier.",
    description:
      "Highlight potential temperature excursions, upcoming expiry risks and inconsistencies in pharmaceutical records that require attention.",
    features: [
      "Temperature excursion alerts",
      "Upcoming expiry risks",
      "Batch record inconsistencies",
    ],
    status: "Risk monitoring",
    metric: "Review required",
  },
  {
    number: "04",
    label: "Act",
    icon: ShieldCheck,
    title: "Make informed decisions.",
    description:
      "Equip pharmaceutical teams with organised evidence, actionable insights and structured workflows for qualified human review.",
    features: [
      "Prioritised operational alerts",
      "Quality review workflows",
      "Decision-support reporting",
    ],
    status: "Operational response",
    metric: "Ready for review",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveStep((previous) => (previous + 1) % steps.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPlaying, reduceMotion, activeStep]);

  const currentStep = steps[activeStep];
  const ActiveIcon = currentStep.icon;

  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-midnight py-24 text-white lg:py-32"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-150 w-150 -translate-x-1/2 rounded-full bg-brand/10 blur-[160px]" />

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      <div className="relative mx-auto max-w-360 px-5 sm:px-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mx-auto mb-16 max-w-220 text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">
            <Workflow size={15} className="text-mint" />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              How it works
            </span>
          </div>

          <h2 className="font-heading text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
            From fragmented data.
            <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">
              To connected intelligence.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-160 text-base leading-relaxed text-muted sm:text-lg">
            A connected pharmaceutical intelligence workflow
            designed to transform operational information into
            meaningful, actionable insights.
          </p>
        </motion.div>

        {/* Interactive workflow */}
        <div className="relative rounded-3xl border border-mint/15 bg-[#0A1D1B]/80 p-5 backdrop-blur-xl sm:p-10 lg:p-14">
          {/* Workflow stages */}
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;

              return (
                <div key={step.number} className="relative">
                  {/* Connecting lines */}
                  {index < steps.length - 1 && (
                    <div className="pointer-events-none absolute left-[65%] top-15 hidden h-px w-[85%] overflow-hidden bg-mint/15 md:block">
                      {!reduceMotion && (
                        <motion.div
                          className="h-full w-10 bg-linear-to-r from-transparent via-mint to-transparent"
                          animate={{ x: ["-100%", "450%"] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                            delay: index * 0.4,
                          }}
                        />
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStep(index)}
                    className="relative z-10 flex w-full cursor-pointer flex-col items-center"
                  >
                    <span
                      className={`mb-3 text-xs font-semibold tracking-widest transition-colors ${
                        isActive ? "text-mint" : "text-muted"
                      }`}
                    >
                      STEP {step.number}
                    </span>

                    <motion.div
                      whileHover={{ scale: reduceMotion ? 1 : 1.05 }}
                      animate={{ scale: isActive && !reduceMotion ? 1.06 : 1 }}
                      className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border transition-colors duration-500 sm:h-24 sm:w-24 ${
                        isActive
                          ? "border-mint/70 bg-[#123B32] text-mint shadow-[0_0_35px_rgba(20,184,166,0.25)]"
                          : "border-mint/15 bg-[#0D2422] text-muted"
                      }`}
                    >
                      <Icon size={35} strokeWidth={1.5} />

                      {isActive && (
                        <motion.div
                          layoutId="active-workflow-node"
                          className="pointer-events-none absolute -inset-2 rounded-3xl border border-mint/20"
                        />
                      )}
                    </motion.div>

                    <span
                      className={`mt-5 font-heading text-lg font-semibold ${
                        isActive ? "text-mint" : "text-white"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Progress indicator */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex flex-1 gap-2">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
                >
                  {index < activeStep && (
                    <div className="h-full w-full bg-brand/50" />
                  )}

                  {index === activeStep && (
                    <motion.div
                      key={`${activeStep}-${isPlaying}`}
                      initial={{
                        width:
                          reduceMotion || !isPlaying ? "100%" : "0%",
                      }}
                      animate={{ width: "100%" }}
                      transition={{
                        duration:
                          reduceMotion || !isPlaying ? 0 : 5,
                        ease: "linear",
                      }}
                      className="h-full bg-linear-to-r from-brand to-mint"
                    />
                  )}
                </div>
              ))}
            </div>

            {!reduceMotion && (
              <button
                type="button"
                aria-label={
                  isPlaying ? "Pause workflow" : "Play workflow"
                }
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-mint/20 text-mint transition-colors hover:bg-mint/10"
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
            )}
          </div>

          {/* Dynamic information panel */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-mint/10 bg-midnight/70">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 15,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -15,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="grid gap-10 p-6 sm:p-9 lg:min-h-85 lg:grid-cols-2 lg:items-center"
              >
                {/* Left information */}
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-mint/20 bg-mint/5">
                    <ActiveIcon
                      size={25}
                      strokeWidth={1.6}
                      className="text-mint"
                    />
                  </div>

                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-mint">
                    Stage {currentStep.number}
                  </p>

                  <h3 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                    {currentStep.title}
                  </h3>

                  <p className="mt-4 max-w-130 leading-relaxed text-muted">
                    {currentStep.description}
                  </p>

                  <Link
                    to="/contact"
                    className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-mint"
                  >
                    Talk to our team
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                {/* Right intelligence panel */}
                <div className="rounded-2xl border border-mint/15 bg-[#0D2422] p-6">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                      Intelligence engine
                    </span>

                    <Activity size={20} className="text-brand" />
                  </div>

                  <div className="rounded-xl border border-mint/10 bg-midnight/60 p-5">
                    <p className="text-xs text-muted">
                      {currentStep.status}
                    </p>

                    <p className="mt-2 font-heading text-2xl font-semibold text-mint">
                      {currentStep.metric}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3">
                    {currentStep.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{
                          opacity: 0,
                          x: reduceMotion ? 0 : 10,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: reduceMotion ? 0 : index * 0.1,
                        }}
                        className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/3 px-4 py-3"
                      >
                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-mint"
                        />

                        <span className="text-sm text-white/80">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <p className="mt-5 text-center text-[11px] text-muted">
                    Illustrative workflow
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom caption */}
        <div className="mt-9 flex items-center justify-center gap-3">
          <ShieldCheck size={17} className="shrink-0 text-brand" />

          <p className="text-center text-xs uppercase tracking-[0.15em] text-muted">
            Connected data. Clear intelligence. Informed decisions.
          </p>
        </div>
      </div>
    </section>
  );
}
