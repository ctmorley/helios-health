"use client";

import {
  Users,
  UserCheck,
  TrendingUp,
  AlertCircle,
  Sparkles,
  Plus,
  Clock,
  AlertTriangle,
  ShieldAlert,
  CalendarClock,
  ArrowRightLeft,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  {
    label: "Total Staff",
    value: "1,247",
    icon: Users,
    accent: "text-slate-700",
    bg: "bg-slate-100",
  },
  {
    label: "On Shift Now",
    value: "312",
    icon: UserCheck,
    accent: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Utilization Rate",
    value: "94.2%",
    icon: TrendingUp,
    accent: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Open Shifts",
    value: "18",
    icon: AlertCircle,
    accent: "text-red-600",
    bg: "bg-red-50",
  },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type ShiftType = "day" | "night" | "evening";

interface ScheduleCell {
  staff: number;
  shift: ShiftType;
  warning?: boolean;
}

interface DepartmentRow {
  department: string;
  cells: ScheduleCell[];
}

const scheduleData: DepartmentRow[] = [
  {
    department: "Emergency",
    cells: [
      { staff: 14, shift: "day" },
      { staff: 12, shift: "evening" },
      { staff: 13, shift: "day" },
      { staff: 11, shift: "night" },
      { staff: 14, shift: "day" },
      { staff: 8, shift: "evening", warning: true },
      { staff: 9, shift: "night", warning: true },
    ],
  },
  {
    department: "Surgery",
    cells: [
      { staff: 18, shift: "day" },
      { staff: 16, shift: "day" },
      { staff: 17, shift: "evening" },
      { staff: 15, shift: "day" },
      { staff: 18, shift: "day" },
      { staff: 10, shift: "night" },
      { staff: 8, shift: "night", warning: true },
    ],
  },
  {
    department: "Cardiology",
    cells: [
      { staff: 10, shift: "evening" },
      { staff: 12, shift: "day" },
      { staff: 11, shift: "day" },
      { staff: 10, shift: "night" },
      { staff: 12, shift: "day" },
      { staff: 7, shift: "evening", warning: true },
      { staff: 8, shift: "night" },
    ],
  },
  {
    department: "Radiology",
    cells: [
      { staff: 8, shift: "day" },
      { staff: 8, shift: "day" },
      { staff: 7, shift: "evening" },
      { staff: 8, shift: "day" },
      { staff: 8, shift: "day" },
      { staff: 6, shift: "night" },
      { staff: 5, shift: "night" },
    ],
  },
  {
    department: "Pediatrics",
    cells: [
      { staff: 12, shift: "day" },
      { staff: 11, shift: "evening" },
      { staff: 12, shift: "day" },
      { staff: 10, shift: "day" },
      { staff: 12, shift: "day" },
      { staff: 7, shift: "evening", warning: true },
      { staff: 6, shift: "night" },
    ],
  },
  {
    department: "ICU",
    cells: [
      { staff: 16, shift: "night" },
      { staff: 15, shift: "day" },
      { staff: 16, shift: "day" },
      { staff: 14, shift: "evening" },
      { staff: 16, shift: "day" },
      { staff: 10, shift: "night" },
      { staff: 9, shift: "night", warning: true },
    ],
  },
];

const shiftColors: Record<ShiftType, string> = {
  day: "bg-amber-400/80 text-amber-950",
  night: "bg-[#0F172A] text-slate-200",
  evening: "bg-slate-400/70 text-white",
};

const shiftSummary = [
  {
    name: "Day Shift",
    time: "7 AM — 3 PM",
    staff: 148,
    status: "Active",
    statusColor: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  {
    name: "Evening Shift",
    time: "3 PM — 11 PM",
    staff: 96,
    status: "Starting Soon",
    statusColor: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  {
    name: "Night Shift",
    time: "11 PM — 7 AM",
    staff: 68,
    status: "Upcoming",
    statusColor: "bg-slate-100 text-slate-600",
    dot: "bg-slate-400",
  },
];

const alerts = [
  {
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
    count: 3,
    label: "Overtime Warnings",
    detail: "Dr. Torres approaching 60 hr limit",
  },
  {
    icon: ShieldAlert,
    iconColor: "text-red-500",
    iconBg: "bg-red-50",
    count: 2,
    label: "Credential Expirations",
    detail: "Nurse Kim — BLS cert expires in 7 days",
  },
  {
    icon: CalendarClock,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
    count: 5,
    label: "Open Shift Requests",
    detail: "Emergency dept needs 2 RNs for Saturday",
  },
  {
    icon: ArrowRightLeft,
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    count: 1,
    label: "Schedule Conflict",
    detail: "Dr. Patel double-booked March 22",
  },
];

const trendData = [
  { day: "Mon", required: 310, actual: 312 },
  { day: "Tue", required: 310, actual: 308 },
  { day: "Wed", required: 310, actual: 314 },
  { day: "Thu", required: 310, actual: 311 },
  { day: "Fri", required: 290, actual: 270 },
  { day: "Sat", required: 260, actual: 258 },
  { day: "Sun", required: 260, actual: 262 },
];

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function WorkforcePage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      {/* ---- Header ---- */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Workforce &amp; Scheduling
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            AI-powered staff scheduling and workforce optimization
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600">
            <Plus className="h-4 w-4" />
            Create Schedule
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Auto-Optimize
          </button>
        </div>
      </div>

      {/* ---- Stats Bar ---- */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${s.bg}`}
              >
                <Icon className={`h-5 w-5 ${s.accent}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{s.label}</p>
                <p className="text-2xl font-bold tracking-tight text-[#0F172A]">
                  {s.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- Weekly Schedule View ---- */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Weekly Schedule View
          </h2>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-400/80" />
              Day
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-slate-400/70" />
              Evening
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0F172A]" />
              Night
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            {/* Day headers */}
            <div className="grid grid-cols-[160px_repeat(7,1fr)] border-b border-slate-100">
              <div className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Department
              </div>
              {days.map((d) => (
                <div
                  key={d}
                  className="px-2 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Department rows */}
            {scheduleData.map((row, ri) => (
              <div
                key={row.department}
                className={`grid grid-cols-[160px_repeat(7,1fr)] items-center ${
                  ri < scheduleData.length - 1
                    ? "border-b border-slate-50"
                    : ""
                }`}
              >
                <div className="px-6 py-3 text-sm font-medium text-[#0F172A]">
                  {row.department}
                </div>
                {row.cells.map((cell, ci) => (
                  <div key={ci} className="flex justify-center px-1.5 py-2.5">
                    <div className="relative">
                      <span
                        className={`inline-flex items-center justify-center rounded-md px-3 py-1.5 text-xs font-semibold ${shiftColors[cell.shift]}`}
                      >
                        {cell.staff} staff
                      </span>
                      {cell.warning && (
                        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                          !
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---- Two-Column Section: Shift Summary + Alerts ---- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Today's Shift Summary */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-semibold text-[#0F172A]">
              Today&apos;s Shift Summary
            </h2>
          </div>
          <div className="divide-y divide-slate-50 px-6">
            {shiftSummary.map((shift) => (
              <div
                key={shift.name}
                className="flex items-center justify-between py-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50">
                    <Clock className="h-5 w-5 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {shift.name}
                    </p>
                    <p className="text-xs text-slate-500">{shift.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {shift.staff}{" "}
                    <span className="font-normal text-slate-400">staff</span>
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${shift.statusColor}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${shift.dot}`}
                    />
                    {shift.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Alerts */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-semibold text-[#0F172A]">
              Staff Alerts
            </h2>
          </div>
          <div className="divide-y divide-slate-50 px-6">
            {alerts.map((alert) => {
              const Icon = alert.icon;
              return (
                <div key={alert.label} className="flex items-start gap-4 py-4">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${alert.iconBg}`}
                  >
                    <Icon className={`h-4 w-4 ${alert.iconColor}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {alert.count} {alert.label}
                      </p>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {alert.detail}
                    </p>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                    View
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ---- Staffing Trend Chart ---- */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Staffing Trend — Past 7 Days
          </h2>
        </div>
        <div className="px-6 py-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={trendData}
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                domain={[240, 330]}
              />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                }}
              />
              <Legend
                verticalAlign="top"
                height={36}
                iconType="plainline"
                wrapperStyle={{ fontSize: 12 }}
              />
              <Line
                type="monotone"
                dataKey="required"
                name="Required Staff"
                stroke="#94A3B8"
                strokeDasharray="6 3"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="actual"
                name="Actual Staff"
                stroke="#F59E0B"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#F59E0B", strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
