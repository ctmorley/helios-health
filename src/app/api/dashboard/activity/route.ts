import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import { requireAuth, errorResponse, successResponse } from "@/lib/api-helpers"

export const dynamic = "force-dynamic"

export async function GET(_request: NextRequest) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId

    const activity = await prisma.auditLog.findMany({
      where: { organizationId },
      orderBy: { createdAt: "desc" },
      take: 10,
      include: {
        actor: {
          select: { firstName: true, lastName: true },
        },
      },
    })

    return successResponse(activity)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("GET /api/dashboard/activity error:", error)
    return errorResponse("Internal server error", 500)
  }
}
