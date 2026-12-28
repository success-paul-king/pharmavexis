
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Network,
  Activity,
} from "lucide-react";

import { Link } from "react-router-dom";

// Decorative background particles

const particles = Array.from(
  { length: 32 },
  (_, index) => ({
    id: index,
    left: `${(index * 37 + 11) % 100}%`,
    top: `${(index * 23 + 7) % 100}%`,
    size: index % 4 === 0 ? 4 : 2,
    duration: 4 + (index % 6),
    delay: (index % 8) * 0.4,
  })
);

// Animated energy waves

function EnergyWaves() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="cta-wave-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#14B8A6"
              stopOpacity="0"
            />

            <stop
              offset="25%"
              stopColor="#14B8A6"
              stopOpacity="0.25"
            />

            <stop
              offset="50%"
              stopColor="#A3F7BF"
              stopOpacity="0.65"
            />

            <stop
              offset="75%"
              stopColor="#14B8A6"
              stopOpacity="0.25"
            />

            <stop
              offset="100%"
              stopColor="#14B8A6"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 12 }, (_, index) => {
          const offset = index * 13;

          return (
            <motion.path
              key={index}
              d={`M-100 ${420 + offset}
                C250 ${250 + offset},
                450 ${560 + offset},
                720 ${410 + offset}
                S1150 ${260 + offset},
                1540 ${420 + offset}`}
              fill="none"
              stroke="url(#cta-wave-gradient)"
              strokeWidth="1"
              initial={{
                opacity: 0.35,
              }}
              animate={
                reduceMotion
                  ? { opacity: 0.35 }
                  : {
                      opacity: [0.15, 0.65, 0.15],
                      y: [0, -25, 0],
                    }
              }
              transition={{
                duration: 6 + index * 0.3,
                delay: index * 0.15,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}

// Perspective grid

function PerspectiveGrid() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-30"
      >
        {Array.from({ length: 25 }, (_, index) => (
          <line
            key={`vertical-${index}`}
            x1="720"
            y1="0"
            x2={index * 130 - 850}
            y2="400"
            stroke="#14B8A6"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
        ))}

        {[30, 55, 85, 125, 175, 235, 310, 399].map(
          (position) => (
            <line
              key={position}
              x1="0"
              y1={position}
              x2="1440"
              y2={position}
              stroke="#14B8A6"
              strokeWidth="0.8"
              strokeOpacity="0.4"
            />
          )
        )}
      </svg>

      <div className="absolute inset-0 bg-linear-to-b from-midnight via-transparent to-midnight/20" />
    </div>
  );
}

// Main CTA section

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      className="relative isolate overflow-hidden border-t border-mint/10 bg-midnight text-white"
    >
      {/* Background lighting */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-60 left-1/2 h-150 w-[80%] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />

      {/* Perspective grid */}

      <PerspectiveGrid />

      {/* Animated energy waves */}

      <EnergyWaves />

      {/* Floating particles */}

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-mint shadow-[0_0_12px_#A3F7BF]"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            initial={{
              opacity: 0.15,
            }}
            animate={
              reduceMotion
                ? { opacity: 0.2 }
                : {
                    opacity: [0.1, 0.7, 0.1],
                    y: [0, -30, 0],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Decorative orbit rings */}

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-160 w-160 -translate-x-1/2 -translate-y-1/2 opacity-20 lg:h-220 lg:w-220"
        aria-hidden="true"
      >
        <motion.div
          animate={
            reduceMotion
              ? {}
              : { rotate: 360 }
          }
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border border-dashed border-mint/30"
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : { rotate: -360 }
          }
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-12 rounded-full border border-brand/20 border-t-mint/60"
        />

        <div className="absolute inset-24 rounded-full border border-mint/10" />
      </div>

      {/* Main content */}

      <div className="relative z-10 mx-auto flex min-h-170 max-w-360 flex-col items-center justify-center px-5 py-28 text-center sm:px-10 lg:min-h-190 lg:py-36">

        {/* Brand symbol */}

        <motion.div
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 0.85,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="relative mb-9"
        >
          <div className="absolute -inset-5 rounded-full bg-brand/15 blur-2xl" />

          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-mint/30 bg-[#102D28] shadow-[0_0_40px_rgba(20,184,166,0.15)]">
            <ShieldCheck
              size={42}
              strokeWidth={1.3}
              className="text-mint"
            />
          </div>
        </motion.div>

        {/* Eyebrow */}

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
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.1,
          }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-3 backdrop-blur-xl sm:px-5"
        >
          <Sparkles
            size={15}
            className="shrink-0 text-mint"
          />

          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-mint sm:text-xs">
            The future of pharmaceutical intelligence
          </span>
        </motion.div>

        {/* Main headline */}

        <motion.h2
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="max-w-300 font-heading text-[clamp(3rem,7vw,7rem)] font-semibold leading-[1.02] tracking-[-0.065em]"
        >
          Every medicine matters.

          <span className="mt-2 block bg-linear-to-r from-white via-mint to-brand bg-clip-text text-transparent">
            Protect every dose.
          </span>
        </motion.h2>

        {/* Supporting description */}

        <motion.p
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
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.35,
          }}
          className="mx-auto mt-8 max-w-180 text-base leading-relaxed text-muted sm:text-xl"
        >
          Transform the way you see, manage and protect
          pharmaceutical operations with connected intelligence,
          clearer visibility and responsible decision support.
        </motion.p>

        {/* CTA buttons */}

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
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.45,
          }}
          className="mt-10 flex w-full max-w-130 flex-col items-stretch justify-center gap-4 sm:w-auto sm:max-w-none sm:flex-row"
        >
          <Link
            to="/request-demo"
            className="group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-mint px-8 py-5 text-sm font-semibold text-midnight shadow-[0_0_35px_rgba(163,247,191,0.15)] transition-all duration-300 hover:bg-white hover:shadow-[0_0_50px_rgba(163,247,191,0.3)] sm:text-base"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            Request a demo

            <ArrowRight
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/platform"
            className="group inline-flex items-center justify-center gap-3 rounded-xl border border-mint/30 bg-[#0D2422]/80 px-8 py-5 text-sm font-semibold text-mint backdrop-blur-xl transition-all duration-300 hover:border-mint/70 hover:bg-[#123B32] sm:text-base"
          >
            Explore platform

            <ArrowUpRight
              size={20}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        {/* Bottom brand principles */}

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
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.6,
          }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          <div className="flex items-center gap-2">
            <Network
              size={17}
              className="text-brand"
            />

            <span className="text-xs font-medium text-muted">
              Connected intelligence
            </span>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-2">
            <Activity
              size={17}
              className="text-brand"
            />

            <span className="text-xs font-medium text-muted">
              Operational visibility
            </span>
          </div>

          <span className="hidden h-4 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-2">
            <ShieldCheck
              size={17}
              className="text-brand"
            />

            <span className="text-xs font-medium text-muted">
              Pharmaceutical integrity
            </span>
          </div>
        </motion.div>

      </div>

      {/* Bottom illuminated divider */}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-mint/50 to-transparent" />

    </section>
  );
}
