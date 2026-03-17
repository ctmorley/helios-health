"use client";

import {
  UserCheck,
  ShieldAlert,
  TrendingUp,
  ClipboardCheck,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertTriangle,
  Calendar,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface DashboardStats {
  activeProviders: number;
  pendingCredentials: number;
  urgentCredentials: number;
  complianceScore: number;
  staffUtilization: number;
}

export interface OnboardingDataPoint {
  month: string;
  providers: number;
}

export interface ComplianceDataPoint {
  department: string;
  score: number;
}

export interface ActivityItem {
  name: string;
  event: string;
  time: string;
  dotColor: string;
}

export interface DeadlineItem {
  title: string;
  date: string;
  priority: string;
  badgeColor: string;
}

interface DashboardClientProps {
  userName: string;
  stats: DashboardStats;
  onboardingData: OnboardingDataPoint[];
  complianceData: ComplianceDataPoint[];
  recentActivity: ActivityItem[];
  upcomingDeadlines: DeadlineItem[];
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function formatNumber(n: number): string {
  return n >= 1000 ? n.toLocaleString() : String(n);
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function DashboardClient({
  userName,
  stats,
  onboardingData,
  complianceData,
  recentActivity,
  upcomingDeadlines,
}: DashboardClientProps) {
  const kpiCards = [
    {
      title: "Active Providers",
      value: formatNumber(stats.activeProviders),
      change: "+12%",
      changeLabel: "from last month",
      positive: true,
      icon: UserCheck,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      title: "Pending Credentials",
      value: formatNumber(stats.pendingCredentials),
      change: `${stats.urgentCredentials} urgent`,
      changeLabel: "",
      positive: false,
      icon: ShieldAlert,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Staff Utilization",
      value: `${stats.staffUtilization}%`,
      change: "+2.1%",
      changeLabel: "",
      positive: true,
      icon: TrendingUp,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      title: "Compliance Score",
      value: `${stats.complianceScore}%`,
      change: "+0.3%",
      changeLabel: "",
      positive: stats.complianceScore >= 90,
      icon: ClipboardCheck,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome back, {userName}. Here is your operational overview.
        </p>
      </div>

      {/* ---- KPI Cards ---- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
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
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${card.iconBg}`}
                >
                  <Icon className={`h-5 w-5 ${card.iconColor}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-sm">
                {card.positive ? (
                  <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-500" />
                )}
                <span
                  className={
                    card.positive
                      ? "font-medium text-emerald-600"
                      : "font-medium text-red-600"
                  }
                >
                  {card.change}
                </span>
                {card.changeLabel && (
                  <span className="text-slate-400">{card.changeLabel}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- Charts ---- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Provider Onboarding Trend */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Provider Onboarding Trend
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Monthly new provider onboardings
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={onboardingData}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <defs>
                  <linearGradient
                    id="amberGradient"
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
                />
                <Area
                  type="monotone"
                  dataKey="providers"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  fill="url(#amberGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Compliance by Department */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            Compliance by Department
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Current compliance scores (%)
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={complianceData}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  vertical={false}
                />
                <XAxis
                  dataKey="department"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
                />
                <YAxis
                  domain={[85, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94A3B8" }}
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
                  cursor={{ fill: "rgba(245, 158, 11, 0.08)" }}
                />
                <Bar
                  dataKey="score"
                  fill="#F59E0B"
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ---- Bottom Row ---- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="mb-5 flex items-center gap-2">
            <Clock className="h-4 w-4 text-slate-400" />
            <h2 className="text-base font-semibold text-slate-900">
              Recent Activity
            </h2>
          </div>
          <ul className="divide-y divide-slate-100">
            {recentActivity.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
              >
                <span
                  className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${item.dotColor}`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-900">
                    <span className="font-medium">{item.name}</span>
                    {" — "}
                    {item.event}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Upcoming Deadlines */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="mb-5 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-slate-400" />
            <h2 className="text-base font-semibold text-slate-900">
              Upcoming Deadlines
            </h2>
          </div>
          <ul className="divide-y divide-slate-100">
            {upcomingDeadlines.map((item, i) => (
              <li
                key={i}
                className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900">
                    {item.title}
                  </p>
                  {item.date && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </p>
                  )}
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${item.badgeColor}`}
                >
                  {item.priority}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
