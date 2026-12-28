
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import IntelligenceEngine from "./IntelligenceEngine";
import ParticleWave from "./ParticleWave";

const benefits = [
  "Product integrity",
  "Supply chain visibility",
  "Waste reduction",
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-midnight">

      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,#0D948825,transparent_55%)]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_0%,#14B8A615,transparent_50%)]" />

      {/* Subtle background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      <ParticleWave />

      {/* Main hero layout */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-80px)] max-w-360 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-4 lg:py-8">

        {/* Left content */}
        <motion.div
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : -30,
          }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="relative z-20 text-center lg:text-left"
        >
          {/* Eyebrow */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-mint/25 bg-mint/5 px-4 py-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_#A3F7BF]" />
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-mint sm:text-[10px]">
              The future of pharmaceutical intelligence
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-[clamp(2.8rem,4.6vw,5rem)] font-semibold leading-[1.06] tracking-[-0.06em] text-white">
            Medicine integrity.

            <span className="mt-1 block bg-linear-to-r from-mint via-[#B7FFCF] to-brand bg-clip-text text-transparent">
              Without blind spots.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-140 text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            Connect every batch, shipment and critical storage
            condition through one intelligent pharmaceutical
            platform designed to protect product integrity
            and reduce preventable losses.
          </p>

          {/* Call-to-action buttons */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              to="/request-demo"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-mint px-7 py-4 text-sm font-semibold text-midnight shadow-[0_0_25px_#A3F7BF15] transition-all hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_35px_#A3F7BF40]"
            >
              Request a demo

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/platform"
              className="group inline-flex items-center justify-center gap-3 rounded-xl border border-mint/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:border-mint/60 hover:bg-mint/10"
            >
              Explore platform

              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Product benefits */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2"
              >
                <CheckCircle2
                  size={17}
                  className="text-mint"
                />

                <span className="text-xs text-muted">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right intelligence visualisation */}
        <motion.div
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="relative min-w-0"
        >
          <IntelligenceEngine />
        </motion.div>
      </div>
    </section>
  );
}
