
import { useId, useState } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Thermometer,
  Droplets,
  Zap,
  Activity,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  ReferenceLine,
} from "recharts";

import { Link } from "react-router-dom";

const facilities = [
  {
    id: "central",
    name: "Central cold storage",
    temperature: 4.2,
    humidity: 46,
    power: "Normal",
    readings: [4.1, 4.5, 3.9, 4.8, 4.6, 5.1, 4.2],
  },
  {
    id: "distribution",
    name: "Distribution facility",
    temperature: 9.1,
    humidity: 52,
    power: "Normal",
    readings: [4.2, 4.8, 5.4, 6.8, 7.9, 8.6, 9.1],
  },
  {
    id: "transit",
    name: "Transit container",
    temperature: 5.6,
    humidity: 48,
    power: "Backup",
    readings: [4.1, 4.4, 4.9, 5.1, 5.8, 5.2, 5.6],
  },
];

const hours = [
  "06:00",
  "08:00",
  "10:00",
  "12:00",
  "14:00",
  "16:00",
  "18:00",
];

const minimumTemperature = 2;
const maximumTemperature = 8;

function MonitoringPreview() {
  const [selectedFacility, setSelectedFacility] =
    useState("central");

  const reduceMotion = useReducedMotion();
  const gradientId = useId();

  const facility =
    facilities.find(
      (item) => item.id === selectedFacility
    ) ?? facilities[0];

  const excursion = facility.readings.some(
    (value) =>
      value < minimumTemperature ||
      value > maximumTemperature
  );

  const currentExcursion =
    facility.temperature < minimumTemperature ||
    facility.temperature > maximumTemperature;

  const chartColor = excursion
    ? "#FCA5A5"
    : "#A3F7BF";

  const chartData = facility.readings.map(
    (temperature, index) => ({
      time: hours[index],
      temperature,
    })
  );

  const metrics = [
    {
      label: "Temperature",
      value: `${facility.temperature.toFixed(1)}°C`,
      icon: Thermometer,
      color: currentExcursion
        ? "#FCA5A5"
        : "#A3F7BF",
    },
    {
      label: "Humidity",
      value: `${facility.humidity}%`,
      icon: Droplets,
      color: "#5EEAD4",
    },
    {
      label: "Power supply",
      value: facility.power,
      icon: Zap,
      color:
        facility.power === "Backup"
          ? "#FCD34D"
          : "#A3F7BF",
    },
  ];

  return (
    <div className="relative">

      {/* Ambient glow */}

      <div className="pointer-events-none absolute inset-10 rounded-full bg-brand/15 blur-[100px]" />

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
        className="relative overflow-hidden rounded-2xl border border-mint/20 bg-[#0D2422] shadow-2xl"
      >

        {/* Dashboard header */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-mint/10">
              <Activity
                size={19}
                className="text-mint"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                ColdChain monitoring
              </h3>

              <p className="mt-1 text-[10px] text-muted">
                Environmental intelligence
              </p>
            </div>

          </div>

          <span className="rounded-full border border-mint/15 bg-mint/5 px-3 py-1.5 text-[10px] text-mint">
            Sample workspace
          </span>

        </div>

        <div className="space-y-4 p-4 sm:p-5">

          {/* Facility selector */}

          <div className="relative">

            <select
              aria-label="Select sample facility"
              value={selectedFacility}
              onChange={(event) =>
                setSelectedFacility(event.target.value)
              }
              className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-[#102D28] px-4 py-3 pr-10 text-sm text-white outline-none focus:border-mint/50"
            >
              {facilities.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  className="bg-[#102D28]"
                >
                  {item.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
            />

          </div>

          {/* Environmental metrics */}

          <div className="grid grid-cols-3 gap-2 sm:gap-3">

            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.label}
                  className="min-w-0 rounded-xl border border-white/8 bg-[#102D28] p-3"
                >
                  <Icon
                    size={18}
                    style={{ color: metric.color }}
                  />

                  <p className="mt-3 text-[10px] text-muted sm:text-xs">
                    {metric.label}
                  </p>

                  <motion.p
                    key={`${facility.id}-${metric.label}`}
                    initial={{
                      opacity: 0,
                      y: reduceMotion ? 0 : 5,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                    }}
                    style={{ color: metric.color }}
                    className="mt-1 font-heading text-lg font-semibold sm:text-2xl"
                  >
                    {metric.value}
                  </motion.p>
                </div>
              );
            })}

          </div>

          {/* Temperature history */}

          <div className="rounded-xl border border-white/8 bg-[#102D28] p-3 sm:p-4">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

              <h4 className="text-sm font-semibold">
                Temperature history
              </h4>

              <span
                className={`text-[10px] font-medium ${
                  excursion
                    ? "text-red-300"
                    : "text-mint"
                }`}
              >
                {excursion
                  ? "Excursion detected"
                  : "Within configured range"}
              </span>

            </div>

            <div className="h-45 w-full">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <AreaChart
                  data={chartData}
                  margin={{
                    top: 5,
                    right: 8,
                    left: -15,
                    bottom: 0,
                  }}
                >

                  <defs>
                    <linearGradient
                      id={gradientId}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={chartColor}
                        stopOpacity={0.25}
                      />

                      <stop
                        offset="100%"
                        stopColor={chartColor}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#28554D"
                    strokeDasharray="4 4"
                    vertical={false}
                  />

                  <ReferenceArea
                    y1={minimumTemperature}
                    y2={maximumTemperature}
                    fill="#14B8A6"
                    fillOpacity={0.08}
                  />

                  <ReferenceLine
                    y={minimumTemperature}
                    stroke="#5EEAD4"
                    strokeDasharray="5 5"
                    strokeOpacity={0.6}
                  />

                  <ReferenceLine
                    y={maximumTemperature}
                    stroke="#5EEAD4"
                    strokeDasharray="5 5"
                    strokeOpacity={0.6}
                  />

                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "#A5BBB5",
                      fontSize: 10,
                    }}
                  />

                  <YAxis
                    domain={[0, 10]}
                    ticks={[0, 2, 4, 6, 8, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "#A5BBB5",
                      fontSize: 10,
                    }}
                    tickFormatter={(value) =>
                      `${value}°`
                    }
                  />

                  <Tooltip
                    formatter={(value) => [
                      `${value}°C`,
                      "Temperature",
                    ]}
                    contentStyle={{
                      backgroundColor: "#0D2422",
                      border: "1px solid #28554D",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#FFFFFF",
                    }}
                    labelStyle={{
                      color: "#A5BBB5",
                    }}
                    itemStyle={{
                      color: chartColor,
                    }}
                  />

                  <Area
                    type="linear"
                    dataKey="temperature"
                    stroke={chartColor}
                    strokeWidth={2.5}
                    fill={`url(#${gradientId})`}
                    isAnimationActive={!reduceMotion}
                    animationDuration={650}
                    activeDot={{
                      r: 4,
                      fill: chartColor,
                      stroke: "#0D2422",
                      strokeWidth: 2,
                    }}
                  />

                </AreaChart>
              </ResponsiveContainer>

            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-muted">

              <span className="h-2 w-2 rounded-sm bg-brand/30" />

              Configured sample range: 2–8°C

            </div>

          </div>

          {/* Quality review status */}

          <div
            role="status"
            className={`flex items-start gap-3 rounded-xl border p-3 ${
              excursion
                ? "border-red-400/20 bg-red-400/5"
                : "border-mint/15 bg-mint/5"
            }`}
          >

            {excursion ? (
              <AlertTriangle
                size={19}
                className="mt-0.5 shrink-0 text-red-300"
              />
            ) : (
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-mint"
              />
            )}

            <div>
              <p
                className={`text-xs font-semibold ${
                  excursion
                    ? "text-red-300"
                    : "text-mint"
                }`}
              >
                {excursion
                  ? "Quality review required"
                  : "Temperature within configured range"}
              </p>

              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                {excursion
                  ? "A threshold breach has been identified. Refer affected products for qualified quality assessment."
                  : "No temperature threshold breach in the displayed sample readings."}
              </p>
            </div>

          </div>

        </div>

        <div className="border-t border-white/10 px-4 py-3 text-center text-[10px] text-muted">
          Interactive monitoring preview · Illustrative data
        </div>

      </motion.div>
    </div>
  );
}

export default function ColdChainHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden border-b border-mint/10 bg-midnight py-14 text-white lg:py-20">

      {/* Background grid */}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.035)_1px,transparent_1px)] bg-size-[50px_50px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">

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
            duration: reduceMotion ? 0 : 0.6,
          }}
        >

          {/* Breadcrumb */}

          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted">

            <Link
              to="/platform"
              className="transition-colors hover:text-mint"
            >
              Platform
            </Link>

            <span>/</span>

            <span className="text-mint">
              ColdChain Intelligence
            </span>

          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/5 px-4 py-2">

            <Thermometer
              size={15}
              className="text-mint"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mint">
              ColdChain Intelligence
            </span>

          </div>

          <h1 className="font-heading text-[clamp(2.5rem,4.5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.05em]">
            Every degree matters.

            <span className="block bg-linear-to-r from-mint to-brand bg-clip-text text-transparent">
              Every dose deserves protection.
            </span>
          </h1>

          <p className="mt-6 max-w-130 text-base leading-relaxed text-muted sm:text-lg">
            Monitor critical environmental conditions,
            identify temperature excursions and support
            pharmaceutical quality decisions across
            storage and distribution operations.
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
              href="#coldchain-capabilities" onClick={event=>{event.preventDefault(); document.getElementById("coldchain-capabilities")?.scrollIntoView()}}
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
              "Environmental visibility",
              "Excursion detection",
              "Quality oversight",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs text-muted"
              >
                <ShieldCheck
                  size={15}
                  className="text-mint"
                />

                {item}
              </div>
            ))}

          </div>

        </motion.div>

        <MonitoringPreview />

      </div>

    </section>
  );
}
