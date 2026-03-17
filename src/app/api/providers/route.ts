import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import {
  requireAuth,
  parseBody,
  paginationParams,
  errorResponse,
  successResponse,
} from "@/lib/api-helpers"
import { createAuditLog } from "@/lib/audit"
import { CreateProviderSchema } from "@/lib/validators/provider"
import { Prisma } from "@prisma/client"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId

    const { searchParams } = request.nextUrl
    const { skip, take, orderBy } = paginationParams(searchParams)
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10))

    const search = searchParams.get("search") ?? undefined
    const status = searchParams.get("status") ?? undefined
    const credentialingStatus = searchParams.get("credentialingStatus") ?? undefined
    const department = searchParams.get("department") ?? undefined

    const where: Prisma.ProviderWhereInput = {
      organizationId,
      isActive: true,
    }

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: "insensitive" } },
        { lastName: { contains: search, mode: "insensitive" } },
        { npi: { contains: search, mode: "insensitive" } },
      ]
    }

    if (status) {
      where.status = status as Prisma.EnumProviderStatusFilter
    }

    if (credentialingStatus) {
      where.credentialingStatus = credentialingStatus as Prisma.EnumCredentialingStatusFilter
    }

    if (department) {
      where.departments = {
        some: { departmentId: department },
      }
    }

    const [providers, total] = await Promise.all([
      prisma.provider.findMany({
        where,
        skip,
        take,
        orderBy,
        include: {
          departments: {
            include: {
              department: { select: { id: true, name: true } },
            },
          },
          _count: {
            select: { credentials: true },
          },
        },
      }),
      prisma.provider.count({ where }),
    ])

    return successResponse({
      providers,
      total,
      page,
      limit: take,
      totalPages: Math.ceil(total / take),
    })
  } catch (error) {
    if (error instanceof Response) return error
    console.error("GET /api/providers error:", error)
    return errorResponse("Internal server error", 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const data = await parseBody(request, CreateProviderSchema)

    const { departmentId, ...providerData } = data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const provider = await (prisma.provider.create as any)({
      data: {
        ...providerData,
        organizationId,
      },
    })

    if (departmentId) {
      await prisma.providerDepartment.create({
        data: {
          providerId: provider.id,
          departmentId,
          isPrimary: true,
        },
      })
    }

    await createAuditLog({
      organizationId,
      actorId: session.user.id,
      actorEmail: session.user.email ?? undefined,
      action: "provider.created",
      entityType: "Provider",
      entityId: provider.id,
      description: `Created provider ${provider.firstName} ${provider.lastName}`,
    })

    const created = await prisma.provider.findUnique({
      where: { id: provider.id },
      include: {
        departments: {
          include: {
            department: { select: { id: true, name: true } },
          },
        },
      },
    })

    return successResponse(created, 201)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("POST /api/providers error:", error)
    return errorResponse("Internal server error", 500)
  }
}
