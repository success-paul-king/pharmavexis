
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function CompactCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      className="bg-[#F4F8F6] pb-16 pt-4 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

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
          className="relative isolate overflow-hidden rounded-3xl bg-linear-to-r from-[#0D5244] via-[#087F70] to-[#0D9488] px-7 py-12 text-white sm:px-12 lg:px-14 lg:py-14"
        >

          {/* Decorative animated rings */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-50 h-120 w-120"
          >
            {[0, 1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                animate={
                  reduceMotion
                    ? {}
                    : {
                        scale: [1, 1.08, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }
                }
                transition={{
                  duration: 6,
                  delay: ring * 0.4,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute rounded-full border border-white/20 bg-white/3"
                style={{
                  inset: ring * 35,
                }}
              />
            ))}
          </div>

          {/* CTA content */}

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-mint">
                Let's protect every dose
              </p>

              <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                Every medicine matters.
              </h2>

              <p className="mt-4 max-w-130 text-sm leading-relaxed text-white/80 sm:text-base">
                See your pharmaceutical operations more
                clearly with connected intelligence.
              </p>
            </div>

            {/* CTA buttons */}

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">

              <Link
                to="/request-demo"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-[#0D5244] transition-colors hover:bg-mint"
              >
                Request a demo

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Talk to our team

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
