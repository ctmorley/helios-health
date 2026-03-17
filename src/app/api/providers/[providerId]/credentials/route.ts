import { NextRequest } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/db"
import {
  requireAuth,
  parseBody,
  errorResponse,
  successResponse,
} from "@/lib/api-helpers"
import { createAuditLog } from "@/lib/audit"

export const dynamic = "force-dynamic"

const CreateCredentialSchema = z.object({
  credentialTypeId: z.string().uuid(),
  licenseNumber: z.string().max(100).optional(),
  issuingState: z.string().length(2).optional(),
  issuingBody: z.string().max(200).optional(),
  issueDate: z.coerce.date().optional(),
  expirationDate: z.coerce.date().optional(),
})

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
      select: { id: true },
    })

    if (!provider) {
      return errorResponse("Provider not found", 404)
    }

    const credentials = await prisma.credential.findMany({
      where: { providerId },
      include: { credentialType: true },
      orderBy: { createdAt: "desc" },
    })

    return successResponse(credentials)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("GET /api/providers/[providerId]/credentials error:", error)
    return errorResponse("Internal server error", 500)
  }
}

export async function POST(
  request: NextRequest,
  context: RouteContext,
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const { providerId } = await context.params
    const data = await parseBody(request, CreateCredentialSchema)

    const provider = await prisma.provider.findFirst({
      where: { id: providerId, organizationId },
      select: { id: true, firstName: true, lastName: true },
    })

    if (!provider) {
      return errorResponse("Provider not found", 404)
    }

    const credential = await prisma.credential.create({
      data: {
        providerId,
        credentialTypeId: data.credentialTypeId,
        licenseNumber: data.licenseNumber,
        issuingState: data.issuingState,
        issuingBody: data.issuingBody,
        issueDate: data.issueDate,
        expirationDate: data.expirationDate,
        status: "PENDING",
        verificationStatus: "NOT_VERIFIED",
      },
      include: { credentialType: true },
    })

    await createAuditLog({
      organizationId,
      actorId: session.user.id,
      actorEmail: session.user.email ?? undefined,
      action: "provider.credential.added",
      entityType: "Credential",
      entityId: credential.id,
      description: `Added credential for provider ${provider.firstName} ${provider.lastName}`,
      metadata: { providerId, credentialTypeId: data.credentialTypeId },
    })

    return successResponse(credential, 201)
  } catch (error) {
    if (error instanceof Response) return error
    console.error("POST /api/providers/[providerId]/credentials error:", error)
    return errorResponse("Internal server error", 500)
  }
}
