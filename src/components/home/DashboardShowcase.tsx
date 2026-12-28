
import { useId, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  Bell,
  Search,
  Activity,
  ShieldCheck,
  Layers3,
  AlertCircle,
} from "lucide-react";

import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Link } from "react-router-dom";

import { dashboardViews } from "../../data/dashboard";
import AnimatedCounter from "../ui/AnimatedCounter";

const days = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export default function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  const reduceMotion = useReducedMotion();
  const gradientId = useId();

  const view =
    dashboardViews.find((item) => item.id === activeTab) ??
    dashboardViews[0];

  const chartData = view.values.map((value, index) => ({
    day: days[index],
    value,
  }));

  const filteredRecords = view.records.filter((record) =>
    `${record.name} ${record.event} ${record.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function changeTab(id: string) {
    setActiveTab(id);
    setSearch("");
  }

  return (
    <section
      id="platform-showcase"
      className="relative isolate overflow-hidden bg-[#F4F8F6] py-12 text-[#102A25] lg:py-16"
    >
      {/* Background lighting */}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#D9F5E6,transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Compact section heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 18,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2">

              <Layers3
                size={16}
                className="text-[#0D9488]"
              />

              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0D9488]">
                The Pharmavexis platform
              </span>

            </div>

            <h2 className="font-heading text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              Complex supply chains.

              <span className="block text-[#0D9488]">
                Clear intelligence.
              </span>
            </h2>

            <p className="mt-4 max-w-140 text-sm leading-relaxed text-[#647770] sm:text-base">
              One connected workspace for pharmaceutical
              visibility, risk monitoring and informed
              operational decisions.
            </p>
          </div>

          <Link
            to="/platform"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0D9488]"
          >
            Explore the platform

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Dashboard window */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="overflow-hidden rounded-2xl border border-[#D6E6DD] bg-white shadow-[0_20px_70px_#0D242210]"
        >

          {/* Dashboard top bar */}

          <div className="flex h-14 items-center justify-between border-b border-[#E2EBE5] px-4 sm:px-5">

            <div className="flex items-center gap-2">

              <svg
                viewBox="0 0 64 64"
                className="h-7 w-7"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M32 3 L57 17 V47 L32 61 L7 47 V17 Z"
                  stroke="#0D9488"
                  strokeWidth="3"
                />

                <path
                  d="M18 18 L46 46 M46 18 L18 46"
                  stroke="#0D9488"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>

              <span className="font-heading text-base font-bold tracking-tight">
                pharma
                <span className="text-[#0D9488]">
                  vexis
                </span>
              </span>

            </div>

            <div className="flex items-center gap-3">

              <div className="hidden items-center gap-2 rounded-lg bg-[#F4F8F6] px-3 py-1.5 sm:flex">

                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />

                <span className="text-xs text-[#647770]">
                  Sample workspace
                </span>

              </div>

              <div className="relative">

                <Bell
                  size={17}
                  className="text-[#647770]"
                  aria-hidden="true"
                />

                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-white bg-amber-500" />

              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DDF4E6] text-[10px] font-semibold text-[#0D624D]">
                JD
              </div>

            </div>

          </div>

          {/* Single dashboard navigation */}

          <div
            role="group"
            aria-label="Dashboard views"
            className="flex flex-wrap items-center gap-1.5 border-b border-[#E2EBE5] bg-white p-3 sm:px-5"
          >
            {dashboardViews.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => changeTab(item.id)}
                  className={`relative flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#647770] hover:bg-[#E5F2EB] hover:text-[#102A25]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dashboard-active-tab"
                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#0D2422]"
                    />
                  )}

                  <Icon
                    size={15}
                    className="relative z-10"
                  />

                  <span className="relative z-10">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dashboard content */}

          <div className="min-w-0 bg-[#F7FAF8] p-4 sm:p-5">

            <AnimatePresence mode="wait">

              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 6,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                }}
              >

                {/* Dashboard heading */}

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <h3 className="font-heading text-lg font-semibold sm:text-xl">
                      {view.heading}
                    </h3>

                    <p className="mt-1 text-xs text-[#647770]">
                      {view.description}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#DCE8E1] bg-white px-3 py-1.5 text-xs text-[#647770]">
                    Last 7 days
                  </div>

                </div>

                {/* Compact KPI cards */}

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

                  {view.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="min-w-0 rounded-xl border border-[#E0EAE4] bg-white p-3 transition-shadow hover:shadow-sm sm:p-4"
                    >

                      <div className="flex items-start justify-between gap-2">

                        <p className="text-xs font-medium text-[#647770]">
                          {metric.label}
                        </p>

                        <Activity
                          size={14}
                          className="shrink-0 text-[#0D9488]"
                        />

                      </div>

                      <div className="mt-2 font-heading text-xl font-semibold tracking-tight sm:text-2xl">

                        <AnimatedCounter
                          value={metric.value}
                          suffix={metric.suffix}
                        />

                      </div>

                      <p className="mt-1.5 text-[10px] leading-relaxed text-[#82948C]">
                        {metric.note}
                      </p>

                    </div>
                  ))}

                </div>

                {/* Chart and activity table */}

                <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_1.1fr]">

                  {/* Interactive chart */}

                  <div className="min-w-0 rounded-xl border border-[#E0EAE4] bg-white p-4">

                    <div className="mb-3 flex items-center justify-between gap-3">

                      <div>
                        <h4 className="text-sm font-semibold">
                          {view.chartTitle}
                        </h4>

                        <p className="mt-1 text-[11px] text-[#82948C]">
                          Seven-day activity
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5 text-[10px] text-[#0D9488]">

                        <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />

                        Sample data

                      </div>

                    </div>

                    <div className="h-45 w-full">

                      <ResponsiveContainer
                        width="100%"
                        height="100%"
                      >

                        <AreaChart
                          data={chartData}
                          margin={{
                            top: 8,
                            right: 8,
                            left: -10,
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
                                stopColor="#14B8A6"
                                stopOpacity={0.25}
                              />

                              <stop
                                offset="100%"
                                stopColor="#14B8A6"
                                stopOpacity={0.01}
                              />
                            </linearGradient>
                          </defs>

                          <CartesianGrid
                            strokeDasharray="4 4"
                            stroke="#E3EBE6"
                            vertical={false}
                          />

                          <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                              fill: "#82948C",
                              fontSize: 10,
                            }}
                          />

                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                              fill: "#82948C",
                              fontSize: 10,
                            }}
                            tickFormatter={(value) =>
                              `${value}${view.unit}`
                            }
                          />

                          <Tooltip
                            formatter={(value) => [
                              `${value}${view.unit}`,
                              view.chartTitle,
                            ]}
                            contentStyle={{
                              borderRadius: "10px",
                              border: "1px solid #DCE8E1",
                              fontSize: "12px",
                            }}
                          />

                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#0D9488"
                            strokeWidth={2.5}
                            fill={`url(#${gradientId})`}
                            isAnimationActive={!reduceMotion}
                            animationDuration={700}
                            activeDot={{
                              r: 4,
                              fill: "#0D9488",
                              stroke: "#FFFFFF",
                              strokeWidth: 2,
                            }}
                          />

                        </AreaChart>

                      </ResponsiveContainer>

                    </div>

                  </div>

                  {/* Compact searchable activity table */}

                  <div className="min-w-0 overflow-hidden rounded-xl border border-[#E0EAE4] bg-white">

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E0EAE4] p-3">

                      <h4 className="text-sm font-semibold">
                        Recent activity
                      </h4>

                      <div className="flex items-center gap-2 rounded-lg border border-[#E0EAE4] px-2.5 py-1.5">

                        <Search
                          size={13}
                          className="text-[#82948C]"
                        />

                        <input
                          type="search"
                          aria-label="Search activity records"
                          value={search}
                          onChange={(event) =>
                            setSearch(event.target.value)
                          }
                          placeholder="Search records..."
                          className="w-28 bg-transparent text-xs outline-none"
                        />

                      </div>

                    </div>

                    <div
                      tabIndex={0}
                      role="region"
                      aria-label="Activity records"
                      className="max-h-50 overflow-auto"
                    >

                      <table className="w-full min-w-85 text-left text-xs">

                        <thead className="sticky top-0 z-10 bg-[#F7FAF8] text-[#82948C]">

                          <tr>
                            <th className="px-3 py-2.5 font-medium">
                              Record
                            </th>

                            <th className="px-3 py-2.5 font-medium">
                              Event
                            </th>

                            <th className="px-3 py-2.5 font-medium">
                              Status
                            </th>
                          </tr>

                        </thead>

                        <tbody>

                          {filteredRecords.map((record) => (
                            <tr
                              key={record.id}
                              className="border-t border-[#EDF2EF] transition-colors hover:bg-[#F7FAF8]"
                            >

                              <td className="px-3 py-3 font-medium">
                                {record.name}
                              </td>

                              <td className="px-3 py-3 text-[#647770]">
                                {record.event}
                              </td>

                              <td className="px-3 py-3">

                                <span
                                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-medium ${
                                    record.status === "Review"
                                      ? "bg-amber-50 text-amber-700"
                                      : record.status === "Pending"
                                      ? "bg-blue-50 text-blue-700"
                                      : "bg-emerald-50 text-emerald-700"
                                  }`}
                                >

                                  <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                  {record.status}

                                </span>

                              </td>

                            </tr>
                          ))}

                        </tbody>

                      </table>

                      {filteredRecords.length === 0 && (
                        <div className="flex flex-col items-center gap-2 p-6 text-[#82948C]">

                          <AlertCircle size={20} />

                          <p className="text-xs">
                            No matching records found.
                          </p>

                        </div>
                      )}

                    </div>

                  </div>

                </div>

              </motion.div>

            </AnimatePresence>

          </div>

          {/* Compact dashboard caption */}

          <div className="flex items-center justify-center gap-2 border-t border-[#E2EBE5] bg-white px-3 py-3 text-[11px] text-[#647770]">

            <ShieldCheck
              size={14}
              className="shrink-0 text-[#0D9488]"
            />

            Interactive platform preview · Illustrative data

          </div>

        </motion.div>

        {/* Compact CTA */}

        <div className="mt-5 flex justify-end">

          <Link
            to="/request-demo"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] transition-colors hover:text-[#0D2422]"
          >
            Request a demo

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />

          </Link>

        </div>

      </div>

    </section>
  );
}
