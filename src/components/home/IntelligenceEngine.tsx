
import { motion, useReducedMotion } from "motion/react";
import {
  Thermometer,
  ScanBarcode,
  Truck,
  CalendarClock,
  ShieldCheck,
  Activity,
} from "lucide-react";

const dataCards = [
  {
    label: "Cold-chain monitoring",
    value: "4.2°C",
    status: "Within configured range",
    icon: Thermometer,
    position: "left-[2%] top-[10%]",
  },
  {
    label: "Batch traceability",
    value: "BT-20481",
    status: "Record matched",
    icon: ScanBarcode,
    position: "right-[2%] top-[10%]",
  },
  {
    label: "Expiry intelligence",
    value: "24 batches",
    status: "Review scheduled",
    icon: CalendarClock,
    position: "left-[2%] bottom-[10%]",
  },
  {
    label: "Shipment intelligence",
    value: "In transit",
    status: "Conditions recorded",
    icon: Truck,
    position: "right-[2%] bottom-[10%]",
  },
];

export default function IntelligenceEngine() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto h-[400px] w-full max-w-220 select-none sm:h-[460px] lg:h-[480px]">

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#14B8A640,transparent_70%)]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[90px]" />

      {/* Animated network */}
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="engine-line">
            <stop stopColor="#14B8A6" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#A3F7BF" />
            <stop offset="1" stopColor="#14B8A6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {[75, 115, 155, 195].map((radius) => (
          <circle
            key={radius}
            cx="400"
            cy="250"
            r={radius}
            fill="none"
            stroke="#14B8A6"
            strokeOpacity="0.35"
            strokeDasharray="2 6"
          />
        ))}

        {[
          "M400 250 L270 120 L150 120",
          "M400 250 L530 120 L650 120",
          "M400 250 L270 380 L150 380",
          "M400 250 L530 380 L650 380",
        ].map((path, index) => (
          <g key={path}>
            <path
              d={path}
              fill="none"
              stroke="#14B8A6"
              strokeOpacity="0.25"
            />

            <motion.path
              d={path}
              fill="none"
              stroke="url(#engine-line)"
              strokeWidth="2"
              strokeDasharray="20 180"
              animate={
                reduceMotion
                  ? undefined
                  : { strokeDashoffset: [200, 0] }
              }
              transition={{
                duration: 3,
                delay: index * 0.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </g>
        ))}

        {[100, 160].map((radius, index) => (
          <motion.g
            key={radius}
            style={{
              transformOrigin: "400px 250px",
            }}
            animate={
              reduceMotion
                ? undefined
                : { rotate: index === 0 ? 360 : -360 }
            }
            transition={{
              duration: 18 + index * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <circle
              cx={400 + radius}
              cy="250"
              r="4"
              fill="#A3F7BF"
            />

            <circle
              cx={400 - radius}
              cy="250"
              r="3"
              fill="#14B8A6"
            />
          </motion.g>
        ))}
      </svg>

      {/* Central intelligence core */}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.05, 1] }
          }
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex h-24 w-24 items-center justify-center rounded-3xl border border-mint/70 bg-emerald-dark shadow-[0_0_25px_#14B8A660,0_0_80px_#14B8A640,inset_0_0_25px_#14B8A620] sm:h-32 sm:w-32"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-16 w-16 sm:h-20 sm:w-20"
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
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle
              cx="32"
              cy="32"
              r="5"
              fill="#061311"
              stroke="#14B8A6"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        <p className="absolute left-1/2 mt-4 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-mint">
          Intelligence core
        </p>
      </div>

      {/* Floating data cards */}
      {dataCards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.label}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reduceMotion ? 0 : 0.4 + index * 0.15,
              duration: 0.7,
            }}
            className={`absolute z-20 w-[42%] max-w-50 ${card.position}`}
          >
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -7, 0] }
              }
              transition={{
                duration: 4 + index * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="rounded-2xl border border-brand/50 bg-linear-to-br from-[#10352E] to-[#091D19] p-3 shadow-[0_0_25px_#14B8A618,inset_0_0_20px_#14B8A608] backdrop-blur-xl transition-colors hover:border-mint sm:p-4"
>              <div className="mb-3 flex items-center justify-between">
                <div className="rounded-lg bg-mint/10 p-2 text-mint">
                  <Icon size={18} />
                </div>

                <Activity
                  size={15}
                  className="text-brand"
                />
              </div>

              <p className="text-[10px] text-muted sm:text-xs">
                {card.label}
              </p>

              <p className="mt-1 font-heading text-lg font-semibold text-white sm:text-2xl">
                {card.value}
              </p>

              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                <p className="text-[9px] text-mint sm:text-[11px]">
                  {card.status}
                </p>
              </div>
            </motion.div>
          </motion.div>
        );
      })}

      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[10px] text-muted">
        <ShieldCheck size={14} className="text-brand" />
        Illustrative platform data
      </div>
    </div>
  );
}
