"use client";

import {
  Clock,
  DollarSign,
  Heart,
  ShieldCheck,
  FileBarChart,
  Download,
  CalendarRange,
  Sparkles,
} from "lucide-react";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const kpiCards = [
  {
    title: "Provider Onboarding",
    value: "4.2 days",
    subtitle: "avg processing time",
    change: "from 12.5 days",
    positive: true,
    icon: Clock,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    title: "Cost Savings",
    value: "$2.4M",
    subtitle: "this quarter",
    change: "18%",
    positive: true,
    icon: DollarSign,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    title: "Staff Satisfaction",
    value: "4.6/5.0",
    subtitle: "survey average",
    change: "0.3",
    positive: true,
    icon: Heart,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    title: "Incident Rate",
    value: "0.8%",
    subtitle: "across all departments",
    change: "0.2%",
    positive: false,
    icon: ShieldCheck,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
];

const pipelineData = [
  { month: "Oct", Applied: 45, "In Review": 32, Approved: 28 },
  { month: "Nov", Applied: 52, "In Review": 38, Approved: 35 },
  { month: "Dec", Applied: 38, "In Review": 28, Approved: 30 },
  { month: "Jan", Applied: 58, "In Review": 42, Approved: 38 },
  { month: "Feb", Applied: 62, "In Review": 45, Approved: 42 },
  { month: "Mar", Applied: 55, "In Review": 40, Approved: 48 },
];

const costData = [
  { month: "Apr", cost: 4.2 },
  { month: "May", cost: 4.1 },
  { month: "Jun", cost: 3.9 },
  { month: "Jul", cost: 3.8 },
  { month: "Aug", cost: 3.7 },
  { month: "Sep", cost: 3.5 },
  { month: "Oct", cost: 3.4 },
  { month: "Nov", cost: 3.3 },
  { month: "Dec", cost: 3.1 },
  { month: "Jan", cost: 3.0 },
  { month: "Feb", cost: 2.9 },
  { month: "Mar", cost: 2.8 },
];

const radarData = [
  { metric: "Compliance", Emergency: 95, Surgery: 88, Cardiology: 92, Radiology: 85, Pediatrics: 97, Oncology: 83 },
  { metric: "Efficiency", Emergency: 88, Surgery: 92, Cardiology: 90, Radiology: 87, Pediatrics: 85, Oncology: 89 },
  { metric: "Satisfaction", Emergency: 82, Surgery: 90, Cardiology: 88, Radiology: 91, Pediatrics: 94, Oncology: 86 },
  { metric: "Safety", Emergency: 96, Surgery: 94, Cardiology: 93, Radiology: 89, Pediatrics: 98, Oncology: 90 },
  { metric: "Staffing", Emergency: 78, Surgery: 85, Cardiology: 87, Radiology: 82, Pediatrics: 90, Oncology: 80 },
];

const credentialTimeData = [
  { type: "Initial", days: 18 },
  { type: "Renewal", days: 4 },
  { type: "Temporary", days: 2 },
  { type: "Locum Tenens", days: 6 },
];

const insights = [
  {
    text: "Credentialing bottleneck detected: Verification step averaging 2.3 days longer than benchmark for Surgery dept.",
    borderColor: "border-l-amber-500",
    bg: "bg-amber-50/50",
  },
  {
    text: "Staffing prediction: Emergency dept will need 4 additional RNs for the week of March 23 based on historical volume patterns.",
    borderColor: "border-l-blue-500",
    bg: "bg-blue-50/50",
  },
  {
    text: "Cost optimization: Consolidating 3 vendor contracts could save an estimated $180K annually.",
    borderColor: "border-l-emerald-500",
    bg: "bg-emerald-50/50",
  },
  {
    text: "Compliance alert: 15 provider licenses expire within 30 days — auto-renewal initiated for 12.",
    borderColor: "border-l-red-500",
    bg: "bg-red-50/50",
  },
];

/* ------------------------------------------------------------------ */
/*  Shared chart config                                                */
/* ------------------------------------------------------------------ */

const tooltipStyle = {
  backgroundColor: "#0F172A",
  border: "none",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "13px",
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* ---- Page Header ---- */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Analytics &amp; Insights
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Real-time operational intelligence across your health system
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600">
            <FileBarChart className="h-4 w-4" />
            Custom Report
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Export All
          </button>
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600">
            <CalendarRange className="h-4 w-4 text-slate-400" />
            Last 30 Days
          </div>
        </div>
      </div>

      {/* ---- KPI Row ---- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          const isDown = card.title === "Incident Rate" || card.title === "Provider Onboarding";
          return (
            <div
              key={card.title}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {card.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {card.subtitle}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${card.iconBg}`}
                >
                  <Icon className={`h-5 w-5 ${card.iconColor}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-sm">
                <span
                  className={`inline-flex items-center gap-1 font-medium ${
                    (isDown ? true : card.positive)
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {isDown ? "\u2193" : "\u2191"} {card.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- Charts 2x2 Grid ---- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Credentialing Pipeline */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Credentialing Pipeline
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Monthly application status breakdown
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={pipelineData}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
                <Bar
                  dataKey="Applied"
                  stackId="a"
                  fill="#0F172A"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="In Review"
                  stackId="a"
                  fill="#F59E0B"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="Approved"
                  stackId="a"
                  fill="#10B981"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Operational Costs */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Operational Costs
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Monthly cost trend (in millions)
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={costData}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <defs>
                  <linearGradient
                    id="costGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                  tickFormatter={(v) => `$${v}M`}
                  domain={[2, 5]}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: "#F59E0B" }}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => [`$${value}M`, "Cost"]}
                />
                <Area
                  type="monotone"
                  dataKey="cost"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  fill="url(#costGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Department Performance — Radar */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Department Performance
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Multi-metric comparison across departments
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fontSize: 11, fill: "#64748B" }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[60, 100]}
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  axisLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                />
                <Radar
                  name="Emergency"
                  dataKey="Emergency"
                  stroke="#0F172A"
                  fill="#0F172A"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Radar
                  name="Pediatrics"
                  dataKey="Pediatrics"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
                <Radar
                  name="Surgery"
                  dataKey="Surgery"
                  stroke="#F59E0B"
                  fill="#F59E0B"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. Time to Credential by Type */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Time to Credential by Type
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Average processing time in days
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={credentialTimeData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                  tickFormatter={(v) => `${v}d`}
                />
                <YAxis
                  type="category"
                  dataKey="type"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748B" }}
                  width={100}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: "#F59E0B" }}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => [`${value} days`, "Processing Time"]}
                />
                <Bar
                  dataKey="days"
                  fill="#F59E0B"
                  radius={[0, 6, 6, 0]}
                  barSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ---- AI Insights Panel ---- */}
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="mb-5 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
            <Sparkles className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              AI-Powered Insights
            </h2>
            <p className="text-xs text-slate-400">
              Automatically generated from your operational data
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {insights.map((insight, i) => (
            <div
              key={i}
              className={`rounded-lg border-l-4 ${insight.borderColor} ${insight.bg} p-4`}
            >
              <p className="text-sm leading-relaxed text-slate-700">
                {insight.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
