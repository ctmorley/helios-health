import { NextRequest } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/db"
import {
  requireAuth,
  parseBody,
  errorResponse,
  successResponse,
} from "@/lib/api-helpers"

export const dynamic = "force-dynamic"

const UpdateAlertSchema = z.object({
  isRead: z.boolean().optional(),
  isDismissed: z.boolean().optional(),
})

type RouteContext = { params: Promise<{ alertId: string }> }

export async function PATCH(
  request: NextRequest,
  context: RouteContext,
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const { alertId } = await context.params
    const data = await parseBody(request, UpdateAlertSchema)

    const existing = await prisma.alert.findFirst({
      where: { id: alertId, organizationId },
    })

    if (!existing) {
      return errorResponse("Alert not found", 404)
    }

    const updateData: Record<string, unknown> = {}

    if (data.isRead !== undefined) {
      updateData.isRead = data.isRead
      if (data.isRead) {
        updateData.readAt = new Date()
      }
    }

    if (data.isDismissed !== undefined) {
      updateData.isDismissed = data.isDismissed
    }

    const updated = await prisma.alert.update({
      where: { id: alertId },
      data: updateData,
    })

    return successResponse(updated)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("PATCH /api/alerts/[alertId] error:", error)
    return errorResponse("Internal server error", 500)
  }
}
