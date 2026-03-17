import { NextRequest } from "next/server"
import { prisma } from "@/lib/db"
import { requireAuth, errorResponse, successResponse } from "@/lib/api-helpers"
import { Prisma } from "@prisma/client"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const userId = session.user.id

    const { searchParams } = request.nextUrl
    const isRead = searchParams.get("isRead")
    const isDismissed = searchParams.get("isDismissed")

    const where: Prisma.AlertWhereInput = {
      organizationId,
      OR: [
        { userId: null },
        { userId },
      ],
    }

    if (isRead !== null) {
      where.isRead = isRead === "true"
    }

    if (isDismissed !== null) {
      where.isDismissed = isDismissed === "true"
    }

    const alerts = await prisma.alert.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 20,
    })

    return successResponse(alerts)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("GET /api/alerts error:", error)
    return errorResponse("Internal server error", 500)
  }
}
