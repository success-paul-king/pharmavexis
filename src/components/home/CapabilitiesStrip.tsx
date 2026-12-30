
import {
  Thermometer,
  ScanBarcode,
  ShieldCheck,
  Truck,
  Activity,
} from "lucide-react";

import { motion, useReducedMotion } from "motion/react";

const capabilities = [
  {
    icon: Thermometer,
    title: "Cold-chain monitoring",
  },
  {
    icon: ScanBarcode,
    title: "Batch traceability",
  },
  {
    icon: ShieldCheck,
    title: "Medicine integrity",
  },
  {
    icon: Truck,
    title: "Supply chain visibility",
  },
  {
    icon: Activity,
    title: "Predictive intelligence",
  },
];

export default function CapabilitiesStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative border-y border-brand/25 bg-[#08180e]">

      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-mint/70 to-transparent" />

      <div className="mx-auto grid max-w-360 grid-cols-2 gap-y-4 px-5 py-5 sm:grid-cols-3 lg:grid-cols-5">
        {capabilities.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0.75,
                y: reduceMotion ? 0 : 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.1,
                duration: reduceMotion ? 0 : 0.5,
              }}
              className={`group flex items-center justify-center gap-3 px-3 ${
                index !== capabilities.length - 1
                  ? "lg:border-r lg:border-brand/25"
                  : ""
              }`}
            >
              <Icon
                size={26}
                strokeWidth={1.6}
                className="shrink-0 text-mint transition-transform duration-300 group-hover:scale-110"
              />

              <span className="text-xs font-medium text-white/80 transition-colors group-hover:text-mint sm:text-sm">
                {item.title}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
