"use client";

import {
  ShieldCheck,
  Download,
  PlayCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const departments = [
  { name: "Emergency", pct: 99.1, met: 142, total: 143 },
  { name: "Surgery", pct: 97.8, met: 178, total: 182 },
  { name: "Cardiology", pct: 98.5, met: 130, total: 132 },
  { name: "Radiology", pct: 96.2, met: 125, total: 130 },
  { name: "Pediatrics", pct: 99.4, met: 159, total: 160 },
  { name: "Oncology", pct: 95.8, met: 115, total: 120 },
];

const activeIssues = [
  {
    issue: "Missing fire safety certification — Radiology Dept",
    priority: "High",
    openDays: 5,
    assigned: "Facilities",
  },
  {
    issue: "Expired HIPAA training — 3 staff members",
    priority: "High",
    openDays: 2,
    assigned: "HR",
  },
  {
    issue: "Equipment calibration overdue — Lab #4",
    priority: "Medium",
    openDays: 8,
    assigned: "BioMed",
  },
  {
    issue: "Incomplete hand hygiene audit — ICU",
    priority: "Medium",
    openDays: 1,
    assigned: "Infection Control",
  },
  {
    issue: "Policy review pending — Medication Admin",
    priority: "Low",
    openDays: 12,
    assigned: "Pharmacy",
  },
];

const trendData = [
  { month: "Apr", score: 96.1 },
  { month: "May", score: 96.4 },
  { month: "Jun", score: 96.8 },
  { month: "Jul", score: 97.0 },
  { month: "Aug", score: 97.2 },
  { month: "Sep", score: 97.5 },
  { month: "Oct", score: 97.8 },
  { month: "Nov", score: 98.0 },
  { month: "Dec", score: 98.1 },
  { month: "Jan", score: 98.3 },
  { month: "Feb", score: 98.5 },
  { month: "Mar", score: 98.7 },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function barColor(pct: number) {
  if (pct >= 95) return "bg-emerald-500";
  if (pct >= 90) return "bg-amber-500";
  return "bg-red-500";
}

function priorityBadge(priority: string) {
  switch (priority) {
    case "High":
      return "bg-red-100 text-red-700";
    case "Medium":
      return "bg-amber-100 text-amber-700";
    case "Low":
      return "bg-emerald-100 text-emerald-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function CompliancePage() {
  return (
    <div className="space-y-8">
      {/* ---- Page Header ---- */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Compliance &amp; Safety
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Continuous monitoring and automated compliance tracking
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600">
            <PlayCircle className="h-4 w-4" />
            Run Audit
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Download Report
          </button>
        </div>
      </div>

      {/* ---- Compliance Score Header ---- */}
      <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-sm ring-1 ring-slate-100 sm:flex-row sm:gap-10">
        {/* Circular score */}
        <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 160 160">
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="12"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 70}
              strokeDashoffset={2 * Math.PI * 70 * (1 - 0.987)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-slate-900">98.7%</span>
            <span className="text-xs font-medium text-slate-500">Overall</span>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-6 text-center sm:mt-0 sm:text-left">
          <h2 className="text-lg font-semibold text-slate-900">
            Overall Compliance Score
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Across all departments and regulatory requirements
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-6 sm:justify-start">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Clock className="h-4 w-4 text-slate-400" />
              Last updated: March 16, 2026
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck className="h-4 w-4 text-slate-400" />
              Next audit: April 1, 2026
            </div>
          </div>
        </div>
      </div>

      {/* ---- Department Compliance Grid ---- */}
      <div>
        <h2 className="mb-4 text-base font-semibold text-slate-900">
          Department Compliance
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {departments.map((dept) => (
            <div
              key={dept.name}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {dept.name}
                </p>
                <CheckCircle2
                  className={`h-5 w-5 ${
                    dept.pct >= 95
                      ? "text-emerald-500"
                      : dept.pct >= 90
                        ? "text-amber-500"
                        : "text-red-500"
                  }`}
                />
              </div>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {dept.pct}%
              </p>
              {/* Progress bar */}
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${barColor(dept.pct)}`}
                  style={{ width: `${dept.pct}%` }}
                />
              </div>
              <p className="mt-3 text-sm text-slate-500">
                {dept.met} of {dept.total} requirements met
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---- Active Issues ---- */}
      <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-5">
          <AlertTriangle className="h-4 w-4 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900">
            Active Compliance Issues
          </h2>
          <span className="ml-auto rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
            {activeIssues.length} open
          </span>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-3">Issue</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Open</th>
                <th className="px-6 py-3">Assigned To</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {activeIssues.map((item, i) => (
                <tr key={i} className="transition-colors hover:bg-slate-50/60">
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {item.issue}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityBadge(item.priority)}`}
                    >
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {item.openDays} {item.openDays === 1 ? "day" : "days"}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      {item.assigned}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile list */}
        <ul className="divide-y divide-slate-100 md:hidden">
          {activeIssues.map((item, i) => (
            <li key={i} className="px-6 py-4">
              <p className="text-sm font-medium text-slate-900">{item.issue}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-medium ${priorityBadge(item.priority)}`}
                >
                  {item.priority}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {item.openDays} {item.openDays === 1 ? "day" : "days"}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {item.assigned}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ---- Compliance Trend Chart ---- */}
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h2 className="text-base font-semibold text-slate-900">
          Compliance Trend
        </h2>
        <p className="mb-6 mt-1 text-sm text-slate-500">
          12-month rolling compliance score
        </p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={trendData}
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
                domain={[95, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#94A3B8" }}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F172A",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "13px",
                }}
                itemStyle={{ color: "#F59E0B" }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) => [`${value}%`, "Score"]}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#F59E0B"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#F59E0B", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#F59E0B", strokeWidth: 2, stroke: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
