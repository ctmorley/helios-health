import { z } from "zod"

export const CreateProviderSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  middleName: z.string().max(100).optional(),
  suffix: z.string().max(20).optional(),
  npi: z.string().length(10).regex(/^\d{10}$/).optional(),
  providerType: z.enum([
    "PHYSICIAN", "DENTIST", "PODIATRIST", "PHYSICIAN_ASSISTANT",
    "NURSE_PRACTITIONER", "CERTIFIED_NURSE_MIDWIFE",
    "CERTIFIED_REGISTERED_NURSE_ANESTHETIST", "PSYCHOLOGIST",
    "CLINICAL_SOCIAL_WORKER", "PHARMACIST", "ALLIED_HEALTH", "OTHER",
  ]),
  primarySpecialty: z.string().max(200).optional(),
  secondarySpecialty: z.string().max(200).optional(),
  email: z.string().email().optional(),
  phone: z.string().max(20).optional(),
  departmentId: z.string().uuid().optional(),
  employmentType: z.enum(["EMPLOYED", "CONTRACTED", "LOCUM_TENENS", "TEMPORARY", "VOLUNTEER"]).optional(),
})

export const UpdateProviderSchema = CreateProviderSchema.partial()

export const ProviderFilterSchema = z.object({
  search: z.string().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "PENDING", "SUSPENDED", "TERMINATED"]).optional(),
  credentialingStatus: z.enum([
    "NOT_STARTED", "APPLICATION_RECEIVED", "PRIMARY_SOURCE_VERIFICATION",
    "COMMITTEE_REVIEW", "BOARD_REVIEW", "APPROVED", "DENIED", "EXPIRED", "ON_HOLD",
  ]).optional(),
  department: z.string().uuid().optional(),
  providerType: z.string().optional(),
})
