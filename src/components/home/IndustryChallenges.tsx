import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { challenges } from "../../data/challenges";

export default function IndustryChallenges() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="industry-challenges"
      className="relative isolate overflow-hidden bg-midnight py-20 text-white lg:py-28"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-64 top-0 h-150 w-150 rounded-full bg-brand/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-64 bottom-0 h-150 w-150 rounded-full bg-mint/5 blur-[160px]" />

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-360 px-5 sm:px-10">
        {/* Section heading */}
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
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
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">
              <ShieldAlert size={15} className="text-mint" />

              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-mint">
                The challenge
              </span>
            </div>

            <h2 className="font-heading text-[clamp(2.6rem,4.8vw,4.8rem)] font-semibold leading-[1.06] tracking-[-0.055em]">
              The cost of what
              <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">
                you can't see.
              </span>
            </h2>
          </motion.div>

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
              delay: reduceMotion ? 0 : 0.15,
            }}
            className="max-w-130 text-base leading-relaxed text-muted sm:text-lg lg:pb-2"
          >
            Pharmaceutical integrity shouldn't depend on disconnected systems,
            manual checks or incomplete information. Every blind spot creates
            another opportunity for preventable loss.
          </motion.p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;

            return (
              <motion.article
                key={challenge.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : (index % 2) * 0.15,
                }}
                className={`group relative isolate flex min-h-100 flex-col justify-between overflow-hidden rounded-3xl border border-mint/15 bg-linear-to-br p-6 transition-colors duration-500 hover:border-mint/50 sm:min-h-110 sm:p-8 ${challenge.layout} ${challenge.gradient}`}
              >
                {/* Background photograph */}
                <img
                  src={challenge.image}
                  alt={challenge.alt}
                  loading="eager"
                  onError={() => {
                    console.error("Image failed to load:", challenge.image);
                  }}
                  onLoad={() => {
                    console.log("Image loaded successfully:", challenge.image);
                  }}
                  className="absolute inset-0 z-0 h-full w-full object-cover opacity-100 transition-transform duration-1000 motion-safe:group-hover:scale-105"
                />

                {/* Cinematic image overlay */}
                <div
                  className="pointer-events-none absolute inset-0 z-[1]"
                  style={{
                    background:
                      "linear-gradient(to top, #061311 5%, rgba(6,19,17,0.85) 35%, rgba(6,19,17,0.25) 70%, rgba(6,19,17,0.1) 100%)",
                  }}
                />

                {/* Card top */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-mint/30 bg-[#061311]/60 backdrop-blur-xl transition-colors duration-500 group-hover:bg-brand/30">
                    <Icon size={27} strokeWidth={1.6} className="text-mint" />
                  </div>

                  <span className="font-heading text-4xl font-medium tracking-tight text-white/35">
                    {challenge.number}
                  </span>
                </div>

                {/* Card content */}
                <div className="relative z-10 mt-16">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-mint sm:text-xs">
                    {challenge.category}
                  </p>

                  <h3 className="max-w-150 font-heading text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                    {challenge.title}
                  </h3>

                  <p className="mt-4 max-w-140 text-sm leading-relaxed text-white/70 sm:text-base">
                    {challenge.description}
                  </p>

                  {/* Solution highlight */}
                  <div className="mt-6 flex items-start gap-3 border-t border-white/15 pt-5">
                    <ShieldCheck
                      size={20}
                      strokeWidth={1.7}
                      className="mt-0.5 shrink-0 text-mint"
                    />

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-mint">
                        The Pharmavexis approach
                      </p>

                      <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                        {challenge.solution}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="ml-auto shrink-0 text-mint/60 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                    />
                  </div>
                </div>

                {/* Animated edge lighting */}
                <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-linear-to-r from-transparent via-mint to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>

        {/* Bottom transition banner */}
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
          className="relative mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-brand/25 bg-[#0D2422] p-7 sm:p-9 lg:flex-row lg:items-center"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-80 bg-brand/10 blur-[80px]" />

          <div className="relative">
            <p className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              From blind spots to clear intelligence.
            </p>

            <p className="mt-2 max-w-150 text-sm leading-relaxed text-muted">
              Discover a more connected approach to pharmaceutical integrity.
            </p>
          </div>

          <Link
            to="/platform"
            className="group relative inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-mint px-6 py-4 text-sm font-semibold text-midnight transition-all hover:bg-white"
          >
            Discover our platform
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
