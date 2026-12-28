
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
  Layers3,
  Thermometer,
  ScanBarcode,
  CalendarClock,
  ShieldAlert,
  Truck,
  ShieldCheck,
  BrainCircuit,
  ClipboardCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

const nodes = [
  { label: "Cold chain", icon: Thermometer },
  { label: "Batch trace", icon: ScanBarcode },
  { label: "Expiry", icon: CalendarClock },
  { label: "Recall", icon: ShieldAlert },
  { label: "Shipments", icon: Truck },
  { label: "Verification", icon: ShieldCheck },
  { label: "AI insights", icon: BrainCircuit },
  { label: "Compliance", icon: ClipboardCheck },
];

function PlatformNetwork() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-140">

      {/* Ambient glow */}

      <div className="pointer-events-none absolute inset-[20%] rounded-full bg-brand/20 blur-[90px]" />

      {/* Network connections */}

      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="250"
          cy="250"
          r="165"
          fill="none"
          stroke="#14B8A6"
          strokeOpacity="0.18"
          strokeDasharray="4 8"
        />

        <circle
          cx="250"
          cy="250"
          r="120"
          fill="none"
          stroke="#14B8A6"
          strokeOpacity="0.12"
        />

        {nodes.map((node, index) => {
          const angle =
            (index * Math.PI * 2) / nodes.length -
            Math.PI / 2;

          const x = 250 + Math.cos(angle) * 165;
          const y = 250 + Math.sin(angle) * 165;

          return (
            <g key={node.label}>
              <line
                x1="250"
                y1="250"
                x2={x}
                y2={y}
                stroke="#14B8A6"
                strokeOpacity="0.3"
              />

              {!reduceMotion && (
                <motion.circle
                  r="3"
                  fill="#A3F7BF"
                  animate={{
                    cx: [x, 250],
                    cy: [y, 250],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: index * 0.35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Central intelligence core */}

      <div className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-3xl border border-mint/40 bg-[#0D2422] shadow-[0_0_60px_rgba(20,184,166,0.2)] sm:h-32 sm:w-32">

        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12 sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 3 L57 17 V47 L32 61 L7 47 V17 Z"
            stroke="#A3F7BF"
            strokeWidth="2"
          />

          <path
            d="M18 18 L46 46 M46 18 L18 46"
            stroke="#A3F7BF"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <circle
            cx="32"
            cy="32"
            r="5"
            fill="#14B8A6"
          />
        </svg>

        <span className="mt-2 text-center text-[8px] font-semibold uppercase tracking-widest text-mint sm:text-[10px]">
          Intelligence core
        </span>
      </div>

      {/* Intelligence nodes */}

      {nodes.map((node, index) => {
        const Icon = node.icon;

        const angle =
          (index * Math.PI * 2) / nodes.length -
          Math.PI / 2;

        const x = 50 + Math.cos(angle) * 33;
        const y = 50 + Math.sin(angle) * 33;

        return (
          <div
            key={node.label}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.85,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              whileHover={
                reduceMotion ? {} : { scale: 1.06 }
              }
              className="flex w-20 flex-col items-center gap-2 rounded-xl border border-mint/15 bg-[#0D2422] px-2 py-3 shadow-lg transition-colors hover:border-mint/50 sm:w-28 sm:py-4"
            >
              <Icon
                size={22}
                strokeWidth={1.6}
                className="text-mint"
              />

              <span className="text-center text-[9px] font-medium text-white sm:text-xs">
                {node.label}
              </span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export default function PlatformHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden border-b border-mint/10 bg-midnight py-16 text-white lg:py-20">

      {/* Background grid */}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.035)_1px,transparent_1px)] bg-size-[50px_50px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">

        {/* Hero content */}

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
            duration: reduceMotion ? 0 : 0.65,
          }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">

            <Layers3
              size={15}
              className="text-mint"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mint">
              The Pharmavexis platform
            </span>

          </div>

          <h1 className="font-heading text-[clamp(2.5rem,4.6vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
            One platform.

            <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">
              Complete pharmaceutical visibility.
            </span>
          </h1>

          <p className="mt-6 max-w-140 text-base leading-relaxed text-muted sm:text-lg">
            Connect pharmaceutical data, monitor critical
            conditions and identify potential risks through
            one intelligent operational workspace.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <Link
              to="/request-demo"
              className="group inline-flex items-center gap-3 rounded-xl bg-mint px-6 py-4 text-sm font-semibold text-midnight transition-colors hover:bg-white"
            >
              Request a demo

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href="#intelligence-modules" onClick={event=>{event.preventDefault(); document.getElementById("intelligence-modules")?.scrollIntoView()}}
              className="group inline-flex items-center gap-3 rounded-xl border border-mint/20 bg-white/5 px-6 py-4 text-sm font-semibold transition-colors hover:border-mint/50 hover:bg-mint/10"
            >
              Explore capabilities

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">

            {[
              "Connected intelligence",
              "Risk visibility",
              "Human oversight",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs text-muted"
              >
                <ShieldCheck
                  size={16}
                  className="text-mint"
                />

                {item}
              </div>
            ))}

          </div>
        </motion.div>

        {/* Network visualisation */}

        <div>
          <PlatformNetwork />

          <p className="text-center text-[11px] text-muted">
            Connected platform architecture · Conceptual illustration
          </p>
        </div>

      </div>
    </section>
  );
}
