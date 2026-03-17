"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sun,
  LayoutDashboard,
  ShieldCheck,
  Users,
  ClipboardCheck,
  BarChart3,
  UserCheck,
  FileText,
  Settings,
  Search,
  Bell,
} from "lucide-react";

interface DashboardShellUser {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

interface DashboardShellProps {
  children: React.ReactNode;
  user: DashboardShellUser;
  alertCount: number;
}

const navSections = [
  {
    label: "OVERVIEW",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { name: "Credentialing", href: "/dashboard/credentialing", icon: ShieldCheck },
      { name: "Workforce", href: "/dashboard/workforce", icon: Users },
      { name: "Compliance", href: "/dashboard/compliance", icon: ClipboardCheck },
      { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { name: "Providers", href: "/dashboard/providers", icon: UserCheck },
      { name: "Contracts", href: "/dashboard/contracts", icon: FileText },
      { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

/** Map a UserRole enum value to a human-readable label. */
function formatRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    SUPER_ADMIN: "Super Admin",
    ORG_ADMIN: "Org Admin",
    CREDENTIALING_MANAGER: "Credentialing Manager",
    CREDENTIALING_SPECIALIST: "Credentialing Specialist",
    COMPLIANCE_OFFICER: "Compliance Officer",
    DEPARTMENT_HEAD: "Department Head",
    SCHEDULER: "Scheduler",
    VIEWER: "Viewer",
  };
  return labels[role] ?? role;
}

export default function DashboardShell({
  children,
  user,
  alertCount,
}: DashboardShellProps) {
  const pathname = usePathname();

  const initials =
    (user.firstName.charAt(0) + user.lastName.charAt(0)).toUpperCase();
  const fullName = `${user.firstName} ${user.lastName}`;
  const roleLabel = formatRoleLabel(user.role);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0F172A]">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15">
            <Sun className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-white">
              Helios <span className="text-amber-400">Health</span>
            </h1>
            <p className="text-[11px] font-medium tracking-wider text-slate-500">
              OPERATIONS PLATFORM
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {navSections.map((section) => (
            <div key={section.label}>
              <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500">
                {section.label}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    item.href === "/dashboard"
                      ? pathname === "/dashboard"
                      : pathname.startsWith(item.href);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? "border-l-[3px] border-amber-400 bg-amber-400/10 text-amber-400"
                            : "border-l-[3px] border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User profile */}
        <div className="border-t border-slate-700/50 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/20 text-sm font-semibold text-amber-400">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {fullName}
              </p>
              <p className="truncate text-xs text-slate-500">{roleLabel}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur-sm">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search providers, credentials, reports..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-400/20"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Notification bell */}
            <button className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700">
              <Bell className="h-5 w-5" />
              {alertCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {alertCount > 99 ? "99+" : alertCount}
                </span>
              )}
            </button>

            {/* User avatar */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A] text-sm font-semibold text-amber-400">
              {initials}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC] p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
