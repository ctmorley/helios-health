import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import DashboardClient from "@/components/DashboardClient";
import type {
  OnboardingDataPoint,
  ComplianceDataPoint,
  ActivityItem,
  DeadlineItem,
} from "@/components/DashboardClient";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Map an audit-log action string to a coloured dot class. */
function dotColorForAction(action: string): string {
  const a = action.toLowerCase();
  if (a.includes("approve") || a.includes("pass") || a.includes("resolve"))
    return "bg-emerald-500";
  if (a.includes("expire") || a.includes("deny") || a.includes("revoke") || a.includes("fail"))
    return "bg-red-500";
  if (a.includes("create") || a.includes("new") || a.includes("add"))
    return "bg-blue-500";
  return "bg-amber-500";
}

/** Map alert severity to badge styling. */
function badgeForSeverity(severity: string): {
  priority: string;
  badgeColor: string;
} {
  switch (severity) {
    case "CRITICAL":
    case "HIGH":
      return { priority: "High", badgeColor: "bg-red-100 text-red-700" };
    case "MEDIUM":
      return { priority: "Medium", badgeColor: "bg-amber-100 text-amber-700" };
    default:
      return { priority: "Low", badgeColor: "bg-emerald-100 text-emerald-700" };
  }
}

/** Human-friendly relative time string. */
function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

/* ------------------------------------------------------------------ */
/*  Fallback data (used when the database has no history yet)          */
/* ------------------------------------------------------------------ */

const fallbackOnboarding: OnboardingDataPoint[] = [
  { month: "Apr", providers: 120 },
  { month: "May", providers: 132 },
  { month: "Jun", providers: 145 },
  { month: "Jul", providers: 155 },
  { month: "Aug", providers: 170 },
  { month: "Sep", providers: 188 },
  { month: "Oct", providers: 205 },
  { month: "Nov", providers: 220 },
  { month: "Dec", providers: 235 },
  { month: "Jan", providers: 252 },
  { month: "Feb", providers: 268 },
  { month: "Mar", providers: 280 },
];

const fallbackCompliance: ComplianceDataPoint[] = [
  { department: "Emergency", score: 97 },
  { department: "Surgery", score: 99 },
  { department: "Radiology", score: 95 },
  { department: "Cardiology", score: 98 },
  { department: "Pediatrics", score: 96 },
  { department: "Oncology", score: 92 },
];

/* ------------------------------------------------------------------ */
/*  Page (Server Component)                                            */
/* ------------------------------------------------------------------ */

export default async function DashboardPage() {
  /* ---- Auth gate ---- */
  const session = await auth();
  if (!session?.user) {
    redirect("/auth/signin");
  }

  const organizationId = session.user.organizationId;
  const userName = session.user.name ?? "there";

  /* ---- Data fetching (direct Prisma, no fetch round-trip) ---- */

  const now = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);
  twelveMonthsAgo.setDate(1);
  twelveMonthsAgo.setHours(0, 0, 0, 0);

  const [
    activeProviders,
    pendingCredentials,
    urgentCredentials,
    complianceRecords,
    recentLogs,
    alerts,
    providersForOnboarding,
    departmentsWithCompliance,
  ] = await Promise.all([
    /* Active provider count */
    prisma.provider.count({
      where: { organizationId, status: "ACTIVE", isActive: true },
    }),

    /* Pending credential count */
    prisma.credential.count({
      where: {
        status: "PENDING",
        provider: { organizationId },
      },
    }),

    /* Credentials expiring within 30 days */
    prisma.credential.count({
      where: {
        provider: { organizationId },
        status: { not: "EXPIRED" },
        expirationDate: {
          gte: now,
          lte: thirtyDaysFromNow,
        },
      },
    }),

    /* Compliance records (for overall score) */
    prisma.complianceRecord.findMany({
      where: { department: { organizationId } },
      select: { status: true },
    }),

    /* Last 10 audit logs with actor info */
    prisma.auditLog.findMany({
      where: { organizationId },
      orderBy: { createdAt: "desc" },
      take: 10,
      include: {
        actor: { select: { firstName: true, lastName: true } },
      },
    }),

    /* Upcoming deadlines — latest 5 alerts */
    prisma.alert.findMany({
      where: { organizationId, isDismissed: false },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),

    /* Providers created in the last 12 months (for onboarding chart) */
    prisma.provider.findMany({
      where: {
        organizationId,
        createdAt: { gte: twelveMonthsAgo },
      },
      select: { createdAt: true },
      orderBy: { createdAt: "asc" },
    }),

    /* Departments with compliance records (for bar chart) */
    prisma.department.findMany({
      where: { organizationId, isActive: true },
      select: {
        name: true,
        complianceRecords: { select: { status: true } },
      },
      orderBy: { name: "asc" },
    }),
  ]);

  /* ---- Derive KPI stats ---- */

  let complianceScore = 0;
  if (complianceRecords.length > 0) {
    const resolved = complianceRecords.filter(
      (r) => r.status === "RESOLVED"
    ).length;
    complianceScore =
      Math.round((resolved / complianceRecords.length) * 100 * 10) / 10;
  }

  const stats = {
    activeProviders,
    pendingCredentials,
    urgentCredentials,
    complianceScore,
    staffUtilization: 94.2, // Workforce module not yet built
  };

  /* ---- Build onboarding chart data ---- */

  let onboardingData: OnboardingDataPoint[];

  if (providersForOnboarding.length > 0) {
    // Group providers by year-month
    const counts = new Map<string, number>();
    for (const p of providersForOnboarding) {
      const d = new Date(p.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    // Build the last 12 months of data points
    onboardingData = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
      onboardingData.push({
        month: MONTH_LABELS[d.getMonth()],
        providers: counts.get(key) ?? 0,
      });
    }
  } else {
    onboardingData = fallbackOnboarding;
  }

  /* ---- Build department compliance chart data ---- */

  let complianceData: ComplianceDataPoint[];

  if (departmentsWithCompliance.length > 0) {
    complianceData = departmentsWithCompliance
      .filter((dept) => dept.complianceRecords.length > 0)
      .map((dept) => {
        const total = dept.complianceRecords.length;
        const resolved = dept.complianceRecords.filter(
          (r) => r.status === "RESOLVED"
        ).length;
        return {
          department: dept.name,
          score: total > 0 ? Math.round((resolved / total) * 100) : 0,
        };
      });

    // If no departments have compliance records, fall back
    if (complianceData.length === 0) {
      complianceData = fallbackCompliance;
    }
  } else {
    complianceData = fallbackCompliance;
  }

  /* ---- Map audit logs to activity list ---- */

  const recentActivity: ActivityItem[] = recentLogs.map((log) => {
    const actorName = log.actor
      ? `${log.actor.firstName} ${log.actor.lastName}`
      : log.actorEmail ?? "System";

    return {
      name: actorName,
      event: log.description ?? log.action,
      time: timeAgo(new Date(log.createdAt)),
      dotColor: dotColorForAction(log.action),
    };
  });

  /* ---- Map alerts to deadline list ---- */

  const upcomingDeadlines: DeadlineItem[] = alerts.map((alert) => {
    const badge = badgeForSeverity(alert.severity);
    return {
      title: alert.title,
      date: "", // Alerts don't have a separate due date field
      priority: badge.priority,
      badgeColor: badge.badgeColor,
    };
  });

  /* ---- Render ---- */

  return (
    <DashboardClient
      userName={userName}
      stats={stats}
      onboardingData={onboardingData}
      complianceData={complianceData}
      recentActivity={recentActivity}
      upcomingDeadlines={upcomingDeadlines}
    />
  );
}
