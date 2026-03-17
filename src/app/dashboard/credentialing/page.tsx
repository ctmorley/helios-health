import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";
import CredentialingClient from "@/components/CredentialingClient";
import type { ProviderRow, DepartmentOption } from "@/components/CredentialingClient";

const LIMIT = 10;

export default async function CredentialingPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    search?: string;
    status?: string;
    department?: string;
  }>;
}) {
  /* ── Auth ───────────────────────────────────── */
  const session = await auth();
  if (!session?.user) {
    redirect("/auth/signin");
  }
  const organizationId = session.user.organizationId;

  /* ── Parse search params ────────────────────── */
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const search = params.search?.trim() ?? "";
  const statusFilter = params.status ?? "";
  const departmentFilter = params.department ?? "";

  /* ── Build Prisma where clause ──────────────── */
  const where: Prisma.ProviderWhereInput = {
    organizationId,
    isActive: true,
  };

  // Search filter (firstName, lastName, npi — case-insensitive)
  if (search) {
    where.OR = [
      { firstName: { contains: search, mode: "insensitive" } },
      { lastName: { contains: search, mode: "insensitive" } },
      ...(search.length <= 10 ? [{ npi: { contains: search, mode: "insensitive" as const } }] : []),
    ];
  }

  // Status filter
  if (statusFilter) {
    where.credentialingStatus = statusFilter as Prisma.EnumCredentialingStatusFilter["equals"];
  }

  // Department filter
  if (departmentFilter) {
    where.departments = {
      some: {
        departmentId: departmentFilter,
      },
    };
  }

  /* ── Queries (parallel) ─────────────────────── */
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    providersRaw,
    totalCount,
    departmentsRaw,
    inProgressCount,
    approvedThisMonthCount,
    totalProviderCount,
  ] = await Promise.all([
    // 1. Providers with pagination
    prisma.provider.findMany({
      where,
      orderBy: { lastName: "asc" },
      skip: (page - 1) * LIMIT,
      take: LIMIT,
      include: {
        departments: {
          include: {
            department: { select: { name: true } },
          },
        },
        _count: {
          select: { credentials: true },
        },
        credentials: {
          where: { expirationDate: { not: null } },
          orderBy: { expirationDate: "asc" },
          take: 1,
          select: { expirationDate: true },
        },
      },
    }),

    // 2. Total count (filtered)
    prisma.provider.count({ where }),

    // 3. All departments for filter dropdown
    prisma.department.findMany({
      where: { organizationId, isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),

    // 4. In-progress count (all non-terminal credentialing statuses)
    prisma.provider.count({
      where: {
        organizationId,
        isActive: true,
        credentialingStatus: {
          in: [
            "APPLICATION_RECEIVED",
            "PRIMARY_SOURCE_VERIFICATION",
            "COMMITTEE_REVIEW",
            "BOARD_REVIEW",
          ],
        },
      },
    }),

    // 5. Approved this month
    prisma.provider.count({
      where: {
        organizationId,
        isActive: true,
        credentialingStatus: "APPROVED",
        updatedAt: { gte: startOfMonth },
      },
    }),

    // 6. Total provider count (unfiltered, for stats card)
    prisma.provider.count({
      where: { organizationId, isActive: true },
    }),
  ]);

  /* ── Map data ───────────────────────────────── */
  const providers: ProviderRow[] = providersRaw.map((p) => ({
    id: p.id,
    firstName: p.firstName,
    lastName: p.lastName,
    npi: p.npi,
    primarySpecialty: p.primarySpecialty,
    credentialingStatus: p.credentialingStatus,
    departments: p.departments.map((pd) => pd.department.name),
    createdAt: p.createdAt.toISOString(),
    credentialExpires:
      p.credentials[0]?.expirationDate?.toISOString() ?? null,
    credentialCount: p._count.credentials,
  }));

  const departments: DepartmentOption[] = departmentsRaw.map((d) => ({
    id: d.id,
    name: d.name,
  }));

  const totalPages = Math.max(1, Math.ceil(totalCount / LIMIT));

  /* ── Render ─────────────────────────────────── */
  return (
    <CredentialingClient
      providers={providers}
      total={totalCount}
      page={page}
      totalPages={totalPages}
      departments={departments}
      stats={{
        total: totalProviderCount,
        inProgress: inProgressCount,
        approvedThisMonth: approvedThisMonthCount,
        avgProcessingDays: "4.2 days", // placeholder — would require workflow instance query
      }}
      filters={{
        search,
        status: statusFilter,
        department: departmentFilter,
      }}
    />
  );
}
