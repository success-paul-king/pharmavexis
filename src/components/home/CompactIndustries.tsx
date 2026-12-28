
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Truck,
  Factory,
  Pill,
  Hospital,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const industries = [
  {
    number: "01",
    title: "Distributors",
    description:
      "Connect inventory, shipments and pharmaceutical distribution networks.",
    icon: Truck,
    href: "/industries/distributors",
  },
  {
    number: "02",
    title: "Manufacturers",
    description:
      "Support batch integrity, quality operations and product traceability.",
    icon: Factory,
    href: "/industries/manufacturers",
  },
  {
    number: "03",
    title: "Pharmacies",
    description:
      "Manage medicine inventory, storage conditions and approaching expiry risks.",
    icon: Pill,
    href: "/industries/pharmacies",
  },
  {
    number: "04",
    title: "Hospitals",
    description:
      "Improve pharmaceutical visibility across healthcare facilities.",
    icon: Hospital,
    href: "/industries/hospitals",
  },
];

export default function CompactIndustries() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="industries"
      className="bg-[#F4F8F6] py-16 text-[#102521] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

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
          className="mx-auto mb-10 max-w-190 text-center"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            Built for your industry
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            One foundation.

            <span className="block">
              Different operations.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-140 text-sm leading-relaxed text-[#61736D] sm:text-base">
            Purpose-built intelligence for organisations
            responsible for pharmaceutical products
            throughout their lifecycle.
          </p>
        </motion.div>

        {/* Industry cards */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.title}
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
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -4 }
                }
              >
                <Link
                  to={industry.href}
                  className="group block h-full rounded-2xl border border-[#DCE7E2] bg-white p-6 transition-all duration-300 hover:border-[#14B8A6]/50 hover:shadow-[0_12px_40px_rgba(15,118,110,0.08)]"
                >
                  <div className="mb-7 flex items-center justify-between">

                    <span className="text-xs font-semibold text-[#94A7A0]">
                      {industry.number}
                    </span>

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2EBE6] transition-colors group-hover:border-brand/30 group-hover:bg-brand/10">
                      <ArrowUpRight
                        size={17}
                        className="text-[#0F766E]"
                      />
                    </div>

                  </div>

                  <Icon
                    size={30}
                    strokeWidth={1.7}
                    className="mb-5 text-[#0D9488]"
                  />

                  <h3 className="font-heading text-lg font-semibold">
                    {industry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#61736D]">
                    {industry.description}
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
