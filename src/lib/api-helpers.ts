import { NextResponse } from "next/server"
import { ZodSchema } from "zod"
import { auth } from "@/lib/auth"

export function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

export function successResponse(data: unknown, status: number = 200) {
  return NextResponse.json(data, { status })
}

export async function getSession() {
  const session = await auth()
  return session
}

export async function requireAuth() {
  const session = await getSession()
  if (!session?.user) {
    throw errorResponse("Unauthorized", 401)
  }
  return session
}

export async function requireOrgId() {
  const session = await requireAuth()
  const organizationId = session.user.organizationId
  if (!organizationId) {
    throw errorResponse("Organization not found", 403)
  }
  return organizationId
}

export async function parseBody<T>(request: Request, schema: ZodSchema<T>): Promise<T> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    throw errorResponse("Invalid JSON body", 400)
  }

  const result = schema.safeParse(body)
  if (!result.success) {
    throw errorResponse(
      result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(", "),
      422
    )
  }

  return result.data
}

export function paginationParams(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)))
  const sort = searchParams.get("sort") ?? "createdAt"
  const order = searchParams.get("order") === "asc" ? "asc" : "desc"

  return {
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { [sort]: order },
  }
}
