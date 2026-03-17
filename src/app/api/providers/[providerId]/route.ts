import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import {
  requireAuth,
  parseBody,
  errorResponse,
  successResponse,
} from "@/lib/api-helpers"
import { createAuditLog } from "@/lib/audit"
import { UpdateProviderSchema } from "@/lib/validators/provider"

export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ providerId: string }> }

export async function GET(
  _request: NextRequest,
  context: RouteContext,
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const { providerId } = await context.params

    const provider = await prisma.provider.findFirst({
      where: { id: providerId, organizationId },
      include: {
        departments: {
          include: {
            department: { select: { id: true, name: true } },
          },
        },
        credentials: {
          include: { credentialType: true },
        },
        education: true,
        training: true,
        workHistory: true,
        malpractice: true,
        references: true,
        privileges: true,
        documents: true,
        workflowInstances: true,
      },
    })

    if (!provider) {
      return errorResponse("Provider not found", 404)
    }

    return successResponse(provider)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("GET /api/providers/[providerId] error:", error)
    return errorResponse("Internal server error", 500)
  }
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext,
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const { providerId } = await context.params
    const data = await parseBody(request, UpdateProviderSchema)

    const existing = await prisma.provider.findFirst({
      where: { id: providerId, organizationId },
    })

    if (!existing) {
      return errorResponse("Provider not found", 404)
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updated = await (prisma.provider.update as any)({
      where: { id: providerId },
      data,
    })

    await createAuditLog({
      organizationId,
      actorId: session.user.id,
      actorEmail: session.user.email ?? undefined,
      action: "provider.updated",
      entityType: "Provider",
      entityId: providerId,
      description: `Updated provider ${updated.firstName} ${updated.lastName}`,
      metadata: {
        before: existing,
        after: updated,
      },
    })

    return successResponse(updated)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("PATCH /api/providers/[providerId] error:", error)
    return errorResponse("Internal server error", 500)
  }
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext,
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const { providerId } = await context.params

    const existing = await prisma.provider.findFirst({
      where: { id: providerId, organizationId },
    })

    if (!existing) {
      return errorResponse("Provider not found", 404)
    }

    await prisma.provider.update({
      where: { id: providerId },
      data: { isActive: false },
    })

    await createAuditLog({
      organizationId,
      actorId: session.user.id,
      actorEmail: session.user.email ?? undefined,
      action: "provider.deactivated",
      entityType: "Provider",
      entityId: providerId,
      description: `Deactivated provider ${existing.firstName} ${existing.lastName}`,
    })

    return successResponse({ message: "Provider deactivated" })
  } catch (error) {
    if (error instanceof Response) return error
    console.error("DELETE /api/providers/[providerId] error:", error)
    return errorResponse("Internal server error", 500)
  }
}
