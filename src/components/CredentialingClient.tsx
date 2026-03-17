"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";
import {
  Search,
  Plus,
  Download,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Users,
  Clock,
  CheckCircle,
  Timer,
  Filter,
  CalendarDays,
  Eye,
} from "lucide-react";

/* ──────────────────────────────────────────────
   Types
   ────────────────────────────────────────────── */

type DisplayStatus =
  | "Approved"
  | "In Review"
  | "Pending"
  | "Expiring Soon"
  | "Expired"
  | "On Hold"
  | "Denied";

export interface ProviderRow {
  id: string;
  firstName: string;
  lastName: string;
  npi: string | null;
  primarySpecialty: string | null;
  credentialingStatus: string;
  departments: string[];
  createdAt: string; // ISO string — the "submitted" date
  credentialExpires: string | null; // earliest credential expiration, ISO string
  credentialCount: number;
}

export interface DepartmentOption {
  id: string;
  name: string;
}

export interface CredentialingStats {
  total: number;
  inProgress: number;
  approvedThisMonth: number;
  avgProcessingDays: string;
}

interface CredentialingClientProps {
  providers: ProviderRow[];
  total: number;
  page: number;
  totalPages: number;
  departments: DepartmentOption[];
  stats: CredentialingStats;
  filters: {
    search: string;
    status: string;
    department: string;
  };
}

/* ──────────────────────────────────────────────
   Status mapping
   ────────────────────────────────────────────── */

const credentialingStatusToDisplay: Record<string, DisplayStatus> = {
  NOT_STARTED: "Pending",
  APPLICATION_RECEIVED: "In Review",
  PRIMARY_SOURCE_VERIFICATION: "In Review",
  COMMITTEE_REVIEW: "In Review",
  BOARD_REVIEW: "In Review",
  APPROVED: "Approved",
  DENIED: "Denied",
  EXPIRED: "Expired",
  ON_HOLD: "On Hold",
};

const statusConfig: Record<
  DisplayStatus,
  { bg: string; text: string; dot: string }
> = {
  Approved: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  "In Review": {
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  Pending: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  "Expiring Soon": {
    bg: "bg-orange-50",
    text: "text-orange-700",
    dot: "bg-orange-500",
  },
  Expired: {
    bg: "bg-red-50",
    text: "text-red-700",
    dot: "bg-red-500",
  },
  "On Hold": {
    bg: "bg-orange-50",
    text: "text-orange-700",
    dot: "bg-orange-500",
  },
  Denied: {
    bg: "bg-red-50",
    text: "text-red-700",
    dot: "bg-red-500",
  },
};

function getDisplayStatus(provider: ProviderRow): DisplayStatus {
  const base =
    credentialingStatusToDisplay[provider.credentialingStatus] ?? "Pending";

  // If approved but has a credential expiring within 30 days, show "Expiring Soon"
  if (base === "Approved" && provider.credentialExpires) {
    const expires = new Date(provider.credentialExpires);
    const now = new Date();
    const daysUntilExpiry =
      (expires.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    if (daysUntilExpiry <= 30 && daysUntilExpiry > 0) {
      return "Expiring Soon";
    }
  }

  return base;
}

/* ──────────────────────────────────────────────
   Filter-dropdown option lists
   ────────────────────────────────────────────── */

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "NOT_STARTED", label: "Pending" },
  { value: "APPLICATION_RECEIVED", label: "Application Received" },
  { value: "PRIMARY_SOURCE_VERIFICATION", label: "Primary Source Verification" },
  { value: "COMMITTEE_REVIEW", label: "Committee Review" },
  { value: "BOARD_REVIEW", label: "Board Review" },
  { value: "APPROVED", label: "Approved" },
  { value: "EXPIRED", label: "Expired" },
  { value: "ON_HOLD", label: "On Hold" },
  { value: "DENIED", label: "Denied" },
];

/* ──────────────────────────────────────────────
   Sub-components
   ────────────────────────────────────────────── */

function StatusBadge({ status }: { status: DisplayStatus }) {
  const cfg = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.bg} ${cfg.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  iconColor,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  subtext?: string;
  iconColor: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${iconColor}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-semibold tracking-tight text-navy-900">
          {value}
        </p>
        {subtext && <p className="text-xs text-slate-400">{subtext}</p>}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Helpers
   ────────────────────────────────────────────── */

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

/** Build an array of page numbers for the pagination widget. */
function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "...")[] = [1];
  if (current > 3) pages.push("...");
  for (
    let i = Math.max(2, current - 1);
    i <= Math.min(total - 1, current + 1);
    i++
  ) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

/* ──────────────────────────────────────────────
   Main Component
   ────────────────────────────────────────────── */

export default function CredentialingClient({
  providers,
  total,
  page,
  totalPages,
  departments,
  stats,
  filters,
}: CredentialingClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const LIMIT = 10;
  const startItem = total === 0 ? 0 : (page - 1) * LIMIT + 1;
  const endItem = Math.min(page * LIMIT, total);

  /** Push new search params to the URL, triggering a server-side re-render. */
  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }
      // Reset to page 1 when filters change (unless we're changing page itself)
      if (!("page" in updates)) {
        params.delete("page");
      }
      startTransition(() => {
        router.push(`?${params.toString()}`);
      });
    },
    [router, searchParams, startTransition],
  );

  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div
        className={`mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 ${isPending ? "opacity-70 transition-opacity" : ""}`}
      >
        {/* ── Header ─────────────────────────────── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-navy-900">
              Credentialing &amp; Provider Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage provider onboarding, verification, and privileging
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50">
              <Download className="h-4 w-4" />
              Export Report
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600">
              <Plus className="h-4 w-4" />
              Add Provider
            </button>
          </div>
        </div>

        {/* ── Stats Bar ──────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Users}
            label="Total Providers"
            value={formatNumber(stats.total)}
            iconColor="bg-navy-900/10 text-navy-900"
          />
          <StatCard
            icon={Clock}
            label="In Progress"
            value={formatNumber(stats.inProgress)}
            subtext="Across all stages"
            iconColor="bg-amber-500/10 text-amber-600"
          />
          <StatCard
            icon={CheckCircle}
            label="Approved This Month"
            value={formatNumber(stats.approvedThisMonth)}
            subtext={currentMonth}
            iconColor="bg-emerald-500/10 text-emerald-600"
          />
          <StatCard
            icon={Timer}
            label="Avg. Processing Time"
            value={stats.avgProcessingDays}
            iconColor="bg-blue-500/10 text-blue-600"
          />
        </div>

        {/* ── Filter Bar ─────────────────────────── */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by provider name or NPI..."
              defaultValue={filters.search}
              onChange={(e) => {
                const value = e.target.value;
                // Debounce by letting React batch
                updateParams({ search: value });
              }}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder-slate-400 outline-none transition-colors focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
            />
          </div>

          {/* Status Dropdown */}
          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              value={filters.status}
              onChange={(e) => updateParams({ status: e.target.value })}
              className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-8 text-sm text-slate-700 outline-none transition-colors focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
            >
              {statusOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* Department Dropdown */}
          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              value={filters.department}
              onChange={(e) => updateParams({ department: e.target.value })}
              className="appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-8 text-sm text-slate-700 outline-none transition-colors focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range placeholder */}
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-100">
            <CalendarDays className="h-4 w-4 text-slate-400" />
            {new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}{" "}
            – {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </button>
        </div>

        {/* ── Provider Table ─────────────────────── */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Provider Name
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    NPI
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Specialty
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Department
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Submitted
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Expires
                  </th>
                  <th className="whitespace-nowrap px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {providers.map((provider) => {
                  const displayStatus = getDisplayStatus(provider);
                  const fullName = `Dr. ${provider.firstName} ${provider.lastName}`;
                  const departmentLabel =
                    provider.departments.join(", ") || "\u2014";

                  return (
                    <tr
                      key={provider.id}
                      className="transition-colors hover:bg-slate-50/60"
                    >
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900/5 text-xs font-semibold text-navy-900">
                            {getInitials(
                              provider.firstName,
                              provider.lastName,
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-navy-900">
                              {fullName}
                            </p>
                            <p className="text-xs text-slate-400">
                              {provider.primarySpecialty ?? "\u2014"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-slate-600">
                        {provider.npi ?? "\u2014"}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {provider.primarySpecialty ?? "\u2014"}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <StatusBadge status={displayStatus} />
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {departmentLabel}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                        {formatDate(provider.createdAt) ?? "\u2014"}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                        {formatDate(provider.credentialExpires) ?? (
                          <span className="text-slate-300">&mdash;</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-amber-600 transition-colors hover:bg-amber-50">
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>
                          <button className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {providers.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      No providers match your current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ── Pagination ──────────────────────── */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/50 px-6 py-4 sm:flex-row">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-medium text-slate-700">
                {total === 0 ? "0" : `${startItem}\u2013${endItem}`}
              </span>{" "}
              of{" "}
              <span className="font-medium text-slate-700">
                {formatNumber(total)}
              </span>{" "}
              providers
            </p>

            {totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  disabled={page <= 1}
                  onClick={() => updateParams({ page: String(page - 1) })}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {getPageNumbers(page, totalPages).map((p, i) =>
                  p === "..." ? (
                    <span key={`ellipsis-${i}`} className="px-1 text-slate-400">
                      &hellip;
                    </span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => updateParams({ page: String(p) })}
                      className={
                        p === page
                          ? "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-sm font-medium text-white shadow-sm"
                          : "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                      }
                    >
                      {p}
                    </button>
                  ),
                )}

                <button
                  disabled={page >= totalPages}
                  onClick={() => updateParams({ page: String(page + 1) })}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
