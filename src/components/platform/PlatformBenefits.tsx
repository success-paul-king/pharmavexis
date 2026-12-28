
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Database,
  Activity,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Connected data",
    description:
      "Bring inventory, environmental readings, batch records and shipment information into one operational view.",
    icon: Database,
  },
  {
    number: "02",
    title: "Risk visibility",
    description:
      "Identify storage excursions, approaching expiry dates and unusual operational patterns that require attention.",
    icon: Activity,
  },
  {
    number: "03",
    title: "Informed action",
    description:
      "Support quality teams with reviewable evidence, prioritised information and coordinated follow-up workflows.",
    icon: ShieldCheck,
  },
];

export default function PlatformBenefits() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F4F8F6] py-16 text-[#102A25] lg:py-20">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.5fr]">

          {/* Section introduction */}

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
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
              Connected by design
            </p>

            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              Better visibility.

              <span className="block text-[#0D9488]">
                Better decisions.
              </span>
            </h2>

            <p className="mt-5 max-w-100 text-sm leading-relaxed text-[#647770] sm:text-base">
              Pharmavexis is designed to bring the right
              information closer to the people responsible
              for pharmaceutical integrity.
            </p>
          </motion.div>

          {/* Benefit cards */}

          <div className="grid gap-4 sm:grid-cols-3">

            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.number}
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
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  whileHover={
                    reduceMotion ? {} : { y: -4 }
                  }
                  className="rounded-2xl border border-[#DCE8E1] bg-white p-5 transition-shadow hover:shadow-lg"
                >
                  <div className="mb-6 flex items-center justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E1F5EB]">

                      <Icon
                        size={23}
                        strokeWidth={1.7}
                        className="text-[#0D9488]"
                      />

                    </div>

                    <span className="text-xs font-semibold text-[#94A7A0]">
                      {benefit.number}
                    </span>

                  </div>

                  <h3 className="font-heading text-base font-semibold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#647770]">
                    {benefit.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}
