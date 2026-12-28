
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Thermometer,
  Droplets,
  Zap,
  BellRing,
  Warehouse,
  ClipboardCheck,
} from "lucide-react";

const capabilities = [
  {
    title: "Temperature monitoring",
    description:
      "Track environmental readings against configured product and facility temperature requirements.",
    icon: Thermometer,
  },
  {
    title: "Humidity visibility",
    description:
      "Monitor relative humidity and identify environmental changes requiring operational attention.",
    icon: Droplets,
  },
  {
    title: "Power monitoring",
    description:
      "Maintain visibility into reported power interruptions and backup power conditions.",
    icon: Zap,
  },
  {
    title: "Excursion detection",
    description:
      "Identify readings outside configured thresholds and support timely quality review.",
    icon: BellRing,
  },
  {
    title: "Multi-facility visibility",
    description:
      "Bring cold storage, distribution and transit monitoring into a connected operational view.",
    icon: Warehouse,
  },
  {
    title: "Quality documentation",
    description:
      "Organise environmental records, incident information and assessment documentation.",
    icon: ClipboardCheck,
  },
];

export default function ColdChainCapabilities() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="coldchain-capabilities"
      className="scroll-mt-24 bg-[#F4F8F6] py-14 text-[#102A25] lg:py-20"
    >

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mb-9 max-w-170"
        >

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
            Built for critical conditions
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            Visibility beyond temperature.
          </h2>

          <p className="mt-4 max-w-150 text-sm leading-relaxed text-[#647770] sm:text-base">
            Connected environmental intelligence designed
            to support pharmaceutical storage, distribution
            and quality operations.
          </p>

        </motion.div>

        {/* Capability cards */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <motion.div
                key={capability.title}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 16,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion
                    ? 0
                    : (index % 3) * 0.08,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -4 }
                }
                className="group rounded-2xl border border-[#DCE8E1] bg-white p-6 transition-all hover:border-brand/40 hover:shadow-[0_12px_40px_rgba(15,118,110,0.08)]"
              >

                <div className="mb-5 flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1F5EB] transition-colors group-hover:bg-[#D0F1E1]">

                    <Icon
                      size={24}
                      strokeWidth={1.7}
                      className="text-[#0D9488]"
                    />

                  </div>

                  <span className="text-xs font-medium text-[#94A7A0]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <h3 className="font-heading text-lg font-semibold">
                  {capability.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#647770]">
                  {capability.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
