
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Check,
  Minus,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Layers3,
  Table2,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Building2,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  plans,
  comparisonGroups,
  pricingFAQs,
} from "../../data/pricing";

// Comparison table value

function FeatureValue({
  value,
}: {
  value: boolean | string;
}) {
  if (value === true) {
    return (
      <Check
        size={19}
        aria-label="Included"
        className="mx-auto text-mint"
      />
    );
  }

  if (value === false) {
    return (
      <Minus
        size={17}
        aria-label="Not included"
        className="mx-auto text-white/25"
      />
    );
  }

  return (
    <span className="text-xs font-medium text-white/75 sm:text-sm">
      {value}
    </span>
  );
}

// Main pricing section

export default function PricingSection() {
  const [showComparison, setShowComparison] =
    useState(false);

  const [openFAQ, setOpenFAQ] =
    useState<number | null>(null);

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden bg-midnight py-14 text-white lg:py-20"
    >
      {/* Ambient lighting */}

      <div className="pointer-events-none absolute left-1/2 top-30 h-180 w-180 -translate-x-1/2 rounded-full bg-brand/10 blur-[180px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-120 w-120 rounded-full bg-mint/5 blur-[150px]" />

      {/* Background grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#A3F7BF 1px, transparent 1px), linear-gradient(90deg, #A3F7BF 1px, transparent 1px)",
          backgroundSize: "65px 65px",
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
          className="mb-12 max-w-240 text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">

            <Layers3
              size={16}
              className="text-mint"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              Flexible plans
            </span>

          </div>

          <h1 className="font-heading text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.08] tracking-[-0.055em]">

            Choose a plan for

            <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">

              your operations.

            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-170 text-base leading-relaxed text-muted sm:text-lg">

            From individual pharmaceutical operations to
            complex enterprise networks, discover a solution
            designed around your organisation's requirements.

          </p>

        </motion.div>

        {/* Pricing cards */}

        <div className="grid items-stretch gap-6 lg:grid-cols-3">

          {plans.map((plan, index) => {

            const Icon = plan.icon;

            return (
              <motion.article
                key={plan.id}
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
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -5 }
                }
                className={`group relative isolate flex flex-col overflow-hidden rounded-xl border p-7 transition-shadow duration-500 sm:p-9 ${
                  plan.featured
                    ? "border-mint/60 bg-linear-to-b from-[#123B32] to-[#0D2422] shadow-[0_0_60px_rgba(20,184,166,0.12)]"
                    : "border-mint/15 bg-[#0D2422] hover:shadow-[0_0_35px_rgba(20,184,166,0.08)]"
                }`}
              >

                {/* Featured plan glow */}

                {plan.featured && (
                  <>
                    <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-mint to-transparent" />

                    <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand/15 blur-[90px]" />
                  </>
                )}

                {/* Plan icon and label */}

                <div className="relative mb-8 flex items-center justify-between gap-3">

                  <div className={`flex h-15 w-15 items-center justify-center rounded-2xl border ${
                    plan.featured
                      ? "border-mint/30 bg-mint/10"
                      : "border-mint/15 bg-mint/5"
                  }`}>

                    <Icon
                      size={29}
                      strokeWidth={1.6}
                      className="text-mint"
                    />

                  </div>

                  {plan.featured && (

                    <div className="inline-flex items-center gap-1.5 rounded-full border border-mint/20 bg-mint/10 px-3 py-2">

                      <Sparkles
                        size={12}
                        className="text-mint"
                      />

                      <span className="text-[10px] font-semibold uppercase tracking-wider text-mint">

                        Growth plan

                      </span>

                    </div>

                  )}

                </div>

                {/* Plan information */}

                <div className="relative">

                  <h3 className="font-heading text-3xl font-semibold tracking-tight">

                    {plan.name}

                  </h3>

                  <p className="mt-3 text-sm font-medium text-mint">

                    {plan.tagline}

                  </p>

                  <p className="mt-5 min-h-25 text-sm leading-relaxed text-muted">

                    {plan.description}

                  </p>

                </div>

                {/* Pricing enquiry */}

                <div className="relative my-7 border-y border-white/10 py-7">

                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">

                    Flexible engagement

                  </p>

                  <p className="mt-3 font-heading text-2xl font-semibold tracking-tight text-white">

                    Tailored to your needs

                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-muted">

                    Discuss your operational requirements
                    with our team.

                  </p>

                </div>

                {/* Plan features */}

                <div className="relative flex-1">

                  <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/60">

                    Planned capabilities

                  </p>

                  <ul className="space-y-4">

                    {plan.features.map(
                      (feature, featureIndex) => (

                        <motion.li
                          key={feature}
                          initial={{
                            opacity: 0,
                            x: reduceMotion ? 0 : -8,
                          }}
                          whileInView={{
                            opacity: 1,
                            x: 0,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            delay: reduceMotion
                              ? 0
                              : featureIndex * 0.06,
                          }}
                          className="flex items-start gap-3"
                        >

                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/10">

                            <Check
                              size={13}
                              strokeWidth={2.5}
                              className="text-mint"
                            />

                          </div>

                          <span className="text-sm leading-relaxed text-white/80">

                            {feature}

                          </span>

                        </motion.li>

                      )
                    )}

                  </ul>

                </div>

                {/* Plan CTA */}

                <Link
                  to={plan.href}
                  className={`group/button relative mt-9 flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
                    plan.featured
                      ? "bg-mint text-midnight hover:bg-white hover:shadow-[0_0_30px_#A3F7BF30]"
                      : "border border-mint/25 bg-mint/5 text-mint hover:border-mint/60 hover:bg-mint/10"
                  }`}
                >

                  {plan.button}

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover/button:translate-x-1"
                  />

                </Link>

                <Link to={"/signup?plan="+plan.id} className="mt-4 block text-center text-sm font-semibold text-mint hover:underline">Sign up for {plan.name} →</Link>
              </motion.article>
            );
          })}

        </div>

        {/* Comparison table */}

        <div className="mt-10 overflow-hidden rounded-2xl border border-mint/15 bg-[#0D2422]">

          <button
            type="button"
            aria-expanded={showComparison}
            aria-controls="pricing-comparison"
            onClick={() =>
              setShowComparison((previous) => !previous)
            }
            className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-mint/5 sm:p-8"
          >

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-mint/15 bg-mint/5">

                <Table2
                  size={23}
                  className="text-mint"
                />

              </div>

              <div>

                <h3 className="font-heading text-lg font-semibold sm:text-xl">

                  Compare all plan features

                </h3>

                <p className="mt-1 text-xs text-muted sm:text-sm">

                  Explore the differences between our plans.

                </p>

              </div>

            </div>

            <motion.div
              animate={{
                rotate: showComparison ? 180 : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
            >

              <ChevronDown
                size={22}
                className="shrink-0 text-mint"
              />

            </motion.div>

          </button>

          <AnimatePresence initial={false}>

            {showComparison && (

              <motion.div
                id="pricing-comparison"
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                }}
                className="overflow-hidden"
              >

                <div className="overflow-x-auto border-t border-white/10">

                  <table className="w-full min-w-180 border-collapse text-left">

                    <thead>

                      <tr className="bg-midnight/50">

                        <th
                          scope="col"
                          className="w-[40%] px-6 py-6 text-sm font-semibold text-muted"
                        >

                          Platform capabilities

                        </th>

                        {plans.map((plan) => (

                          <th
                            key={plan.id}
                            scope="col"
                            className={`w-[20%] px-4 py-6 text-center font-heading text-sm font-semibold ${
                              plan.featured
                                ? "bg-mint/5 text-mint"
                                : "text-white"
                            }`}
                          >

                            {plan.name}

                          </th>

                        ))}

                      </tr>

                    </thead>

                    {comparisonGroups.map((group) => (

                      <tbody key={group.category}>

                        <tr>

                          <th
                            colSpan={4}
                            className="border-y border-white/10 bg-[#12352D] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-mint"
                          >

                            {group.category}

                          </th>

                        </tr>

                        {group.features.map((feature) => (

                          <tr
                            key={feature.name}
                            className="border-b border-white/5 transition-colors hover:bg-white/3"
                          >

                            <th
                              scope="row"
                              className="px-6 py-5 text-sm font-normal text-white/75"
                            >

                              {feature.name}

                            </th>

                            <td className="px-4 py-5 text-center">

                              <FeatureValue
                                value={feature.essential}
                              />

                            </td>

                            <td className="bg-mint/3 px-4 py-5 text-center">

                              <FeatureValue
                                value={feature.professional}
                              />

                            </td>

                            <td className="px-4 py-5 text-center">

                              <FeatureValue
                                value={feature.enterprise}
                              />

                            </td>

                          </tr>

                        ))}

                      </tbody>

                    ))}

                  </table>

                </div>

                <div className="border-t border-white/10 p-6 text-center">

                  <p className="text-xs leading-relaxed text-muted">

                    Proposed plan capabilities are subject to
                    product availability and agreed commercial
                    requirements.

                  </p>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

        {/* Custom enterprise enquiry */}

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
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-mint/15 bg-linear-to-r from-[#102D28] to-[#0D2422] p-7 sm:p-9 lg:flex-row lg:items-center"
        >

          <div className="flex items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-mint/20 bg-mint/5">

              <Building2
                size={27}
                strokeWidth={1.6}
                className="text-mint"
              />

            </div>

            <div>

              <h3 className="font-heading text-xl font-semibold sm:text-2xl">

                Have more complex requirements?

              </h3>

              <p className="mt-3 max-w-160 text-sm leading-relaxed text-muted">

                Let's explore a pharmaceutical intelligence
                solution designed around your organisation's
                operations, infrastructure and strategic goals.

              </p>

            </div>

          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl border border-mint/30 bg-mint/5 px-6 py-4 text-sm font-semibold text-mint transition-colors hover:bg-mint/15"
          >

            Speak with our team

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />

          </Link>

        </motion.div>

        {/* Pricing FAQs */}

        <div className="mt-24 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* FAQ heading */}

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
          >

            <div className="mb-5 flex items-center gap-2 text-mint">

              <MessageCircle size={18} />

              <span className="text-xs font-semibold uppercase tracking-widest">

                Frequently asked questions

              </span>

            </div>

            <h3 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">

              Questions?

              <span className="block text-mint">

                We have answers.

              </span>

            </h3>

            <p className="mt-6 max-w-110 text-sm leading-relaxed text-muted sm:text-base">

              Learn more about Pharmavexis plans,
              proposed capabilities and how the platform
              can fit your pharmaceutical operations.

            </p>

            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-mint"
            >

              Get in touch

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </motion.div>

          {/* FAQ accordion */}

          <div className="space-y-3">

            {pricingFAQs.map((faq, index) => {

              const isOpen = openFAQ === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-mint/30 bg-[#12352D]"
                      : "border-mint/10 bg-[#0D2422]"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`pricing-faq-${index}`}
                    onClick={() =>
                      setOpenFAQ(
                        isOpen ? null : index
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >

                    <span className="text-sm font-semibold leading-relaxed text-white/90 sm:text-base">

                      {faq.question}

                    </span>

                    <motion.div
                      animate={{
                        rotate: isOpen ? 180 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                      }}
                    >

                      <ChevronDown
                        size={19}
                        className="shrink-0 text-mint"
                      />

                    </motion.div>

                  </button>

                  <AnimatePresence initial={false}>

                    {isOpen && (

                      <motion.div
                        id={`pricing-faq-${index}`}
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.3,
                        }}
                        className="overflow-hidden"
                      >

                        <p className="px-5 pb-6 text-sm leading-relaxed text-muted sm:px-6">

                          {faq.answer}

                        </p>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </div>
              );
            })}

          </div>

        </div>

        {/* Bottom trust statement */}

        <div className="mt-16 flex items-center justify-center gap-3 border-t border-white/10 pt-8">

          <ShieldCheck
            size={18}
            className="shrink-0 text-brand"
          />

          <p className="text-center text-xs uppercase tracking-[0.15em] text-muted">

            Flexible solutions. Responsible intelligence.
            Pharmaceutical integrity.

          </p>

        </div>

      </div>

    </section>
  );
}
