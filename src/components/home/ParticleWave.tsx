
import { motion, useReducedMotion } from "motion/react";

export default function ParticleWave() {
  const reduceMotion = useReducedMotion();

  const rows = 22;
  const columns = 100;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-64 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="wave-gradient">
            <stop stopColor="#14B8A6" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#A3F7BF" />
            <stop offset="1" stopColor="#14B8A6" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <motion.g
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -12, 0] }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {Array.from({ length: rows }, (_, row) =>
            Array.from({ length: columns }, (_, col) => {
              const x = col * 14.6;

              const wave =
                Math.sin(col * 0.12 + row * 0.14) * 38 +
                Math.cos(col * 0.045) * 24;

              const y = 100 + row * 8 + wave;

              return (
                <circle
                  key={`${row}-${col}`}
                  cx={x}
                  cy={y}
                  r={1 + row * 0.025}
                  fill="url(#wave-gradient)"
                  opacity={0.12 + (row / rows) * 0.45}
                />
              );
            })
          )}
        </motion.g>
      </svg>

      <div className="absolute inset-0 bg-linear-to-t from-midnight/80 via-transparent to-midnight/20" />
    </div>
  );
}
