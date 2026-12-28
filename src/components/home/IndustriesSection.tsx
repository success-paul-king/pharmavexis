
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Building2,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Activity,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { industries } from "../../data/industries";

export default function IndustriesSection() {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const reduceMotion = useReducedMotion();

  const industry = industries[activeIndustry];
  const ActiveIcon = industry.icon;

  return (
    <section
      id="industries"
      className="relative isolate overflow-hidden bg-[#F4F8F6] py-24 text-midnight lg:py-32"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -right-40 top-0 h-150 w-150 rounded-full bg-brand/10 blur-[160px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-120 w-120 rounded-full bg-mint/30 blur-[140px]" />

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#0D9488 1px, transparent 1px), linear-gradient(90deg, #0D9488 1px, transparent 1px)",
          backgroundSize: "80px 80px",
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
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="mx-auto mb-14 max-w-230 text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-2">
            <Building2
              size={15}
              className="text-[#0D9488]"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
              Industries we serve
            </span>
          </div>

          <h2 className="font-heading text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
            One intelligent platform.

            <span className="block bg-linear-to-r from-[#087C73] to-brand bg-clip-text text-transparent">
              Built for your industry.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-160 text-base leading-relaxed text-[#647872] sm:text-lg">
            Purpose-built pharmaceutical intelligence for the
            organisations responsible for protecting medicines
            throughout their lifecycle.
          </p>
        </motion.div>

        {/* Industry navigation */}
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
          className="mx-auto mb-10 grid max-w-260 grid-cols-2 gap-3 rounded-2xl border border-[#DCE8E2] bg-white/80 p-2 shadow-sm backdrop-blur-xl md:grid-cols-4"
        >
          {industries.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeIndustry === index;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndustry(index)}
                className={`relative isolate flex min-h-16 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl px-3 py-4 text-sm font-semibold transition-colors duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-[#647872] hover:bg-brand/5 hover:text-midnight"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-industry-tab"
                    className="absolute inset-0 -z-10 rounded-xl bg-[#0D2422]"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }
                    }
                  />
                )}

                <Icon
                  size={21}
                  strokeWidth={1.7}
                  className={
                    isActive
                      ? "text-mint"
                      : "text-[#0D9488]"
                  }
                />

                {item.label}
              </button>
            );
          })}
        </motion.div>

        {/* Dynamic industry content */}
        <div className="overflow-hidden rounded-3xl border border-[#DCE8E2] bg-white shadow-[0_20px_80px_rgba(6,19,17,0.06)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={industry.id}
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
                duration: reduceMotion ? 0 : 0.35,
              }}
              className="grid lg:min-h-140 lg:grid-cols-2"
            >
              {/* Industry information */}
              <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/15 bg-brand/5">
                  <ActiveIcon
                    size={28}
                    strokeWidth={1.6}
                    className="text-[#0D9488]"
                  />
                </div>

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0D9488]">
                  {industry.category}
                </p>

                <h3 className="font-heading text-[clamp(2rem,3vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.045em]">
                  {industry.title}
                </h3>

                <p className="mt-5 text-base leading-relaxed text-[#647872]">
                  {industry.description}
                </p>

                {/* Industry capabilities */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {industry.features.map(
                    (feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{
                          opacity: 0,
                          x: reduceMotion ? 0 : -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: reduceMotion
                            ? 0
                            : index * 0.08,
                        }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={18}
                          strokeWidth={1.8}
                          className="mt-0.5 shrink-0 text-[#0D9488]"
                        />

                        <span className="text-sm leading-relaxed text-[#36534C]">
                          {feature}
                        </span>
                      </motion.div>
                    )
                  )}
                </div>

                <Link
                  to={industry.href}
                  className="group mt-9 inline-flex w-fit items-center gap-3 rounded-xl bg-[#0D2422] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#14685C]"
                >
                  Explore industry solutions

                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* Industry photograph */}
              <div className="group relative isolate min-h-100 overflow-hidden bg-[#0D2422] sm:min-h-120">
                <motion.img
                  src={industry.image}
                  alt={industry.alt}
                  loading="lazy"
                  initial={{
                    scale: reduceMotion ? 1 : 1.08,
                  }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.2,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Cinematic overlay */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#061311]/95 via-[#061311]/15 to-transparent" />

                {/* Decorative corner lines */}
                <div className="pointer-events-none absolute left-7 top-7 h-12 w-12 rounded-tl-lg border-l border-t border-mint/70" />

                <div className="pointer-events-none absolute right-7 top-7 h-12 w-12 rounded-tr-lg border-r border-t border-mint/70" />

                {/* Floating intelligence card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.3,
                    duration: reduceMotion ? 0 : 0.6,
                  }}
                  className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-[#061311]/75 p-5 text-white shadow-xl backdrop-blur-xl sm:inset-x-8 sm:bottom-8 sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        {!reduceMotion && (
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-50" />
                        )}

                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
                      </span>

                      <span className="text-xs font-medium uppercase tracking-widest text-mint">
                        {industry.metricLabel}
                      </span>
                    </div>

                    <Activity
                      size={20}
                      className="text-mint"
                    />
                  </div>

                  <p className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                    {industry.metric}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4">
                    <ShieldCheck
                      size={17}
                      className="text-mint"
                    />

                    <span className="text-xs text-white/70">
                      Designed around pharmaceutical integrity
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom industry navigation */}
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
          className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
        >
          <p className="text-sm text-[#647872]">
            Different operations. Shared responsibility.
          </p>

          <Link
            to="/industries"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488]"
          >
            Explore all industries

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
