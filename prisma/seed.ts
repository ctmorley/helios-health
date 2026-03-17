// @ts-nocheck
/* eslint-disable @typescript-eslint/no-explicit-any */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import bcrypt from "bcryptjs";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding Helios Health database...\n");

  // ──────────────────────────────────────────────────────────────────────────
  // 1. Demo Organization
  // ──────────────────────────────────────────────────────────────────────────
  const org = await prisma.organization.upsert({
    where: { slug: "helios-demo" },
    update: {},
    create: {
      name: "Helios Demo Hospital",
      slug: "helios-demo",
      type: "HOSPITAL",
      npi: "1234567890",
      tier: "PROFESSIONAL",
      isActive: true,
    },
  });
  console.log(`✓ Organization: ${org.name} (${org.id})`);

  // ──────────────────────────────────────────────────────────────────────────
  // 2. Demo Admin User
  // ──────────────────────────────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash("demo1234", 12);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@helios.health" },
    update: {},
    create: {
      email: "admin@helios.health",
      passwordHash,
      firstName: "Jane",
      lastName: "Doe",
      title: "System Administrator",
      role: "SUPER_ADMIN",
      isActive: true,
      organizationId: org.id,
    },
  });
  console.log(`✓ Admin User: ${adminUser.firstName} ${adminUser.lastName} (${adminUser.email})`);

  // ──────────────────────────────────────────────────────────────────────────
  // 3. Departments
  // ──────────────────────────────────────────────────────────────────────────
  const departmentNames = [
    "Emergency",
    "Surgery",
    "Cardiology",
    "Radiology",
    "Pediatrics",
    "Oncology",
    "ICU",
  ];

  const departments: Record<string, { id: string; name: string }> = {};

  for (const name of departmentNames) {
    const dept = await prisma.department.upsert({
      where: {
        organizationId_name: {
          organizationId: org.id,
          name,
        },
      },
      update: {},
      create: {
        name,
        organizationId: org.id,
        isActive: true,
      },
    });
    departments[name] = { id: dept.id, name: dept.name };
  }
  console.log(`✓ Departments: ${Object.keys(departments).join(", ")}`);

  // ──────────────────────────────────────────────────────────────────────────
  // 4. Credential Types (system-wide, no organizationId)
  // ──────────────────────────────────────────────────────────────────────────
  const credentialTypeData = [
    {
      name: "State Medical License",
      category: "STATE_LICENSE",
      renewalMonths: 24,
      isRequired: true,
    },
    {
      name: "Board Certification",
      category: "BOARD_CERTIFICATION",
      renewalMonths: 120,
      isRequired: false,
    },
    {
      name: "DEA Registration",
      category: "DEA_REGISTRATION",
      renewalMonths: 36,
      isRequired: true,
    },
    {
      name: "BLS Certification",
      category: "BLS_ACLS_CERTIFICATION",
      renewalMonths: 24,
      isRequired: true,
    },
    {
      name: "ACLS Certification",
      category: "BLS_ACLS_CERTIFICATION",
      renewalMonths: 24,
      isRequired: false,
    },
    {
      name: "OIG/SAM Exclusion Check",
      category: "OIG_SAM_CHECK",
      renewalMonths: null,
      isRequired: false,
    },
    {
      name: "NPDB Query",
      category: "NPDB_QUERY",
      renewalMonths: null,
      isRequired: false,
    },
    {
      name: "Background Check",
      category: "BACKGROUND_CHECK",
      renewalMonths: 36,
      isRequired: false,
    },
  ];

  const credentialTypes: Record<string, { id: string; name: string }> = {};

  for (const ct of credentialTypeData) {
    // Check if already exists
    let credType = await prisma.credentialType.findFirst({
      where: { name: ct.name, organizationId: null },
    });
    if (!credType) {
      credType = await prisma.credentialType.create({
        data: {
          name: ct.name,
          category: ct.category as CredentialCategory,
          renewalPeriodMonths: ct.renewalMonths,
          isRequired: ct.isRequired,
          organizationId: null,
        },
      });
    }
    credentialTypes[ct.name] = { id: credType.id, name: credType.name };
  }
  console.log(`✓ Credential Types: ${Object.keys(credentialTypes).length} types created`);

  // ──────────────────────────────────────────────────────────────────────────
  // 5. Providers (matching existing credentialing page mock data)
  // ──────────────────────────────────────────────────────────────────────────
  const providerData = [
    {
      firstName: "Michael",
      lastName: "Torres",
      suffix: "MD",
      npi: "1234567890",
      specialty: "Emergency Medicine",
      department: "Emergency",
      status: "ACTIVE",
      credentialingStatus: "APPROVED",
      hireDate: new Date("2023-06-15"),
      submitted: new Date("2026-01-15"),
      expires: new Date("2028-01-15"),
    },
    {
      firstName: "Sarah",
      lastName: "Kim",
      suffix: "MD",
      npi: "2345678901",
      specialty: "Cardiology",
      department: "Cardiology",
      status: "ACTIVE",
      credentialingStatus: "APPLICATION_RECEIVED",
      hireDate: new Date("2024-09-01"),
      submitted: new Date("2026-03-01"),
      expires: null,
    },
    {
      firstName: "James",
      lastName: "Wright",
      suffix: "MD",
      npi: "3456789012",
      specialty: "Orthopedic Surgery",
      department: "Surgery",
      status: "ACTIVE",
      credentialingStatus: "APPROVED",
      hireDate: new Date("2021-03-10"),
      submitted: new Date("2024-06-10"),
      expires: new Date("2026-04-15"),
    },
    {
      firstName: "Lisa",
      lastName: "Park",
      suffix: "MD",
      npi: "4567890123",
      specialty: "Pediatrics",
      department: "Pediatrics",
      status: "PENDING",
      credentialingStatus: "NOT_STARTED",
      hireDate: new Date("2026-03-10"),
      submitted: new Date("2026-03-10"),
      expires: null,
    },
    {
      firstName: "Robert",
      lastName: "Chen",
      suffix: "MD",
      npi: "5678901234",
      specialty: "Radiology",
      department: "Radiology",
      status: "ACTIVE",
      credentialingStatus: "APPROVED",
      hireDate: new Date("2022-11-01"),
      submitted: new Date("2025-11-03"),
      expires: new Date("2027-11-03"),
    },
    {
      firstName: "Maria",
      lastName: "Gonzalez",
      suffix: "MD",
      npi: "6789012345",
      specialty: "Oncology",
      department: "Oncology",
      status: "ACTIVE",
      credentialingStatus: "APPROVED",
      hireDate: new Date("2022-05-20"),
      submitted: new Date("2025-08-22"),
      expires: new Date("2027-08-22"),
    },
    {
      firstName: "David",
      lastName: "Patel",
      suffix: "DO",
      npi: "7890123456",
      specialty: "Anesthesiology",
      department: "Surgery",
      status: "ACTIVE",
      credentialingStatus: "APPLICATION_RECEIVED",
      hireDate: new Date("2025-12-01"),
      submitted: new Date("2026-02-28"),
      expires: null,
    },
    {
      firstName: "Emily",
      lastName: "Watson",
      suffix: "MD",
      npi: "8901234567",
      specialty: "Internal Medicine",
      department: "Emergency",
      status: "ACTIVE",
      credentialingStatus: "APPROVED",
      hireDate: new Date("2023-01-15"),
      submitted: new Date("2025-12-01"),
      expires: new Date("2027-12-01"),
    },
    {
      firstName: "Kevin",
      lastName: "O'Brien",
      suffix: "MD",
      npi: "9012345678",
      specialty: "Neurology",
      department: "Cardiology",
      status: "PENDING",
      credentialingStatus: "NOT_STARTED",
      hireDate: new Date("2026-03-12"),
      submitted: new Date("2026-03-12"),
      expires: null,
    },
    {
      firstName: "Angela",
      lastName: "Williams",
      suffix: "MD",
      npi: "0123456789",
      specialty: "Pulmonology",
      department: "Emergency",
      status: "INACTIVE",
      credentialingStatus: "EXPIRED",
      hireDate: new Date("2020-07-01"),
      submitted: new Date("2024-03-01"),
      expires: new Date("2026-03-01"),
    },
  ];

  const providers: Record<string, { id: string; npi: string; name: string }> = {};

  for (const p of providerData) {
    const provider = await prisma.provider.upsert({
      where: { npi: p.npi },
      update: {},
      create: {
        firstName: p.firstName,
        lastName: p.lastName,
        suffix: p.suffix,
        npi: p.npi,
        primarySpecialty: p.specialty,
        providerType: "PHYSICIAN",
        status: p.status,
        credentialingStatus: p.credentialingStatus,
        hireDate: p.hireDate,
        organizationId: org.id,
      },
    });

    providers[p.npi] = {
      id: provider.id,
      npi: p.npi,
      name: `Dr. ${p.firstName} ${p.lastName}`,
    };

    // Assign provider to department
    const dept = departments[p.department];
    if (dept) {
      await prisma.providerDepartment.upsert({
        where: {
          providerId_departmentId: {
            providerId: provider.id,
            departmentId: dept.id,
          },
        },
        update: {},
        create: {
          providerId: provider.id,
          departmentId: dept.id,
          isPrimary: true,
        },
      });
    }
  }
  console.log(`✓ Providers: ${Object.keys(providers).length} providers created with department assignments`);

  // ──────────────────────────────────────────────────────────────────────────
  // 6. Credentials for each provider
  // ──────────────────────────────────────────────────────────────────────────
  const now = new Date();

  const credentialAssignments = [
    // Dr. Torres — APPROVED, all current
    {
      npi: "1234567890",
      credentials: [
        {
          type: "State Medical License",
          status: "ACTIVE",
          issueDate: new Date("2024-01-15"),
          expirationDate: new Date("2028-01-15"),
          verifiedAt: new Date("2026-01-15"),
        },
        {
          type: "Board Certification",
          status: "ACTIVE",
          issueDate: new Date("2020-06-01"),
          expirationDate: new Date("2030-06-01"),
          verifiedAt: new Date("2025-12-10"),
        },
        {
          type: "DEA Registration",
          status: "ACTIVE",
          issueDate: new Date("2024-03-01"),
          expirationDate: new Date("2027-03-01"),
          verifiedAt: new Date("2025-12-10"),
        },
      ],
    },
    // Dr. Kim — IN_REVIEW
    {
      npi: "2345678901",
      credentials: [
        {
          type: "State Medical License",
          status: "PENDING",
          issueDate: new Date("2024-09-01"),
          expirationDate: new Date("2026-09-01"),
          verifiedAt: null,
        },
        {
          type: "Board Certification",
          status: "PENDING",
          issueDate: new Date("2023-05-15"),
          expirationDate: new Date("2033-05-15"),
          verifiedAt: null,
        },
      ],
    },
    // Dr. Wright — APPROVED but has expiring credential
    {
      npi: "3456789012",
      credentials: [
        {
          type: "State Medical License",
          status: "EXPIRING_SOON",
          issueDate: new Date("2022-04-15"),
          expirationDate: new Date("2026-04-15"),
          verifiedAt: new Date("2024-06-10"),
        },
        {
          type: "Board Certification",
          status: "ACTIVE",
          issueDate: new Date("2019-08-01"),
          expirationDate: new Date("2029-08-01"),
          verifiedAt: new Date("2024-06-10"),
        },
        {
          type: "DEA Registration",
          status: "ACTIVE",
          issueDate: new Date("2023-07-01"),
          expirationDate: new Date("2026-07-01"),
          verifiedAt: new Date("2024-06-10"),
        },
      ],
    },
    // Dr. Park — NOT_STARTED
    {
      npi: "4567890123",
      credentials: [
        {
          type: "State Medical License",
          status: "PENDING",
          issueDate: null,
          expirationDate: null,
          verifiedAt: null,
        },
        {
          type: "DEA Registration",
          status: "PENDING",
          issueDate: null,
          expirationDate: null,
          verifiedAt: null,
        },
      ],
    },
    // Dr. Chen — APPROVED
    {
      npi: "5678901234",
      credentials: [
        {
          type: "State Medical License",
          status: "ACTIVE",
          issueDate: new Date("2023-11-03"),
          expirationDate: new Date("2027-11-03"),
          verifiedAt: new Date("2025-11-03"),
        },
        {
          type: "Board Certification",
          status: "ACTIVE",
          issueDate: new Date("2021-03-01"),
          expirationDate: new Date("2031-03-01"),
          verifiedAt: new Date("2025-11-03"),
        },
        {
          type: "DEA Registration",
          status: "ACTIVE",
          issueDate: new Date("2024-01-15"),
          expirationDate: new Date("2027-01-15"),
          verifiedAt: new Date("2025-11-03"),
        },
      ],
    },
    // Dr. Gonzalez — APPROVED
    {
      npi: "6789012345",
      credentials: [
        {
          type: "State Medical License",
          status: "ACTIVE",
          issueDate: new Date("2023-08-22"),
          expirationDate: new Date("2027-08-22"),
          verifiedAt: new Date("2025-08-22"),
        },
        {
          type: "Board Certification",
          status: "ACTIVE",
          issueDate: new Date("2020-11-01"),
          expirationDate: new Date("2030-11-01"),
          verifiedAt: new Date("2025-08-22"),
        },
      ],
    },
    // Dr. Patel — APPLICATION_RECEIVED
    {
      npi: "7890123456",
      credentials: [
        {
          type: "State Medical License",
          status: "PENDING",
          issueDate: new Date("2025-01-15"),
          expirationDate: new Date("2027-01-15"),
          verifiedAt: null,
        },
        {
          type: "DEA Registration",
          status: "PENDING",
          issueDate: new Date("2024-12-01"),
          expirationDate: new Date("2027-12-01"),
          verifiedAt: null,
        },
      ],
    },
    // Dr. Watson — APPROVED
    {
      npi: "8901234567",
      credentials: [
        {
          type: "State Medical License",
          status: "ACTIVE",
          issueDate: new Date("2023-12-01"),
          expirationDate: new Date("2027-12-01"),
          verifiedAt: new Date("2025-12-01"),
        },
        {
          type: "Board Certification",
          status: "ACTIVE",
          issueDate: new Date("2021-06-15"),
          expirationDate: new Date("2031-06-15"),
          verifiedAt: new Date("2025-12-01"),
        },
        {
          type: "DEA Registration",
          status: "ACTIVE",
          issueDate: new Date("2024-06-01"),
          expirationDate: new Date("2027-06-01"),
          verifiedAt: new Date("2025-12-01"),
        },
      ],
    },
    // Dr. O'Brien — NOT_STARTED
    {
      npi: "9012345678",
      credentials: [
        {
          type: "State Medical License",
          status: "PENDING",
          issueDate: null,
          expirationDate: null,
          verifiedAt: null,
        },
        {
          type: "Board Certification",
          status: "PENDING",
          issueDate: null,
          expirationDate: null,
          verifiedAt: null,
        },
      ],
    },
    // Dr. Williams — EXPIRED
    {
      npi: "0123456789",
      credentials: [
        {
          type: "State Medical License",
          status: "EXPIRED",
          issueDate: new Date("2022-03-01"),
          expirationDate: new Date("2026-03-01"),
          verifiedAt: new Date("2024-03-01"),
        },
        {
          type: "DEA Registration",
          status: "EXPIRED",
          issueDate: new Date("2021-06-01"),
          expirationDate: new Date("2024-06-01"),
          verifiedAt: new Date("2024-03-01"),
        },
        {
          type: "Board Certification",
          status: "EXPIRED",
          issueDate: new Date("2016-01-01"),
          expirationDate: new Date("2026-01-01"),
          verifiedAt: new Date("2024-03-01"),
        },
      ],
    },
  ];

  let credentialCount = 0;
  for (const assignment of credentialAssignments) {
    const provider = providers[assignment.npi];
    if (!provider) continue;

    for (const cred of assignment.credentials) {
      const credType = credentialTypes[cred.type];
      if (!credType) continue;

      await prisma.credential.create({
        data: {
          providerId: provider.id,
          credentialTypeId: credType.id,
          status: cred.status,
          issueDate: cred.issueDate,
          expirationDate: cred.expirationDate,
          verifiedAt: cred.verifiedAt,
          verificationStatus: cred.verifiedAt ? "VERIFIED" : "NOT_VERIFIED",
        },
      });
      credentialCount++;
    }
  }
  console.log(`✓ Credentials: ${credentialCount} credentials created`);

  // ──────────────────────────────────────────────────────────────────────────
  // 7. Default Credentialing Workflow
  // ──────────────────────────────────────────────────────────────────────────
  let workflow = await prisma.workflow.findFirst({
    where: { organizationId: org.id, name: "Standard Initial Credentialing" },
  });
  if (!workflow) {
    workflow = await prisma.workflow.create({
      data: {
        name: "Standard Initial Credentialing",
        type: "INITIAL_CREDENTIALING",
        organizationId: org.id,
        isActive: true,
      },
    });
  }

  const workflowSteps = [
    {
      name: "Application Received",
      stepType: "MANUAL",
      slaHours: 24,
      order: 1,
      requiredRole: null,
    },
    {
      name: "Document Collection",
      stepType: "DOCUMENT_UPLOAD",
      slaHours: 72,
      order: 2,
      requiredRole: null,
    },
    {
      name: "Primary Source Verification",
      stepType: "AUTOMATED_CHECK",
      slaHours: 120,
      order: 3,
      requiredRole: null,
    },
    {
      name: "Committee Review",
      stepType: "APPROVAL",
      slaHours: 48,
      order: 4,
      requiredRole: "CREDENTIALING_MANAGER",
    },
    {
      name: "Board Approval",
      stepType: "APPROVAL",
      slaHours: 72,
      order: 5,
      requiredRole: "ORG_ADMIN",
    },
    {
      name: "Notification & Completion",
      stepType: "NOTIFICATION",
      slaHours: 24,
      order: 6,
      requiredRole: null,
    },
  ];

  for (const step of workflowSteps) {
    const existing = await prisma.workflowStep.findFirst({
      where: { workflowId: workflow.id, stepOrder: step.order },
    });
    if (existing) continue;
    await prisma.workflowStep.create({
      data: {
        workflowId: workflow.id,
        name: step.name,
        type: step.stepType,
        slaHours: step.slaHours,
        stepOrder: step.order,
        requiredRole: step.requiredRole,
        isRequired: true,
      },
    });
  }
  console.log(`✓ Workflow: "${workflow.name}" with ${workflowSteps.length} steps`);

  // ──────────────────────────────────────────────────────────────────────────
  // 8. Sample Compliance Records
  // ──────────────────────────────────────────────────────────────────────────
  const complianceRecords = [
    {
      title: "Missing fire safety certification — Radiology Dept",
      description: "Radiology department fire safety certification has not been renewed.",
      category: "FACILITY_SAFETY",
      priority: "HIGH",
      status: "OPEN",
      departmentName: "Radiology",
      assignedTo: "Facilities",
      openDays: 5,
    },
    {
      title: "Expired HIPAA training — 3 staff members",
      description: "Three staff members have overdue HIPAA training certifications.",
      category: "TRAINING",
      priority: "HIGH",
      status: "OPEN",
      departmentName: "Emergency",
      assignedTo: "HR",
      openDays: 2,
    },
    {
      title: "Equipment calibration overdue — Lab #4",
      description: "Laboratory equipment in Lab #4 is past due for scheduled calibration.",
      category: "EQUIPMENT",
      priority: "MEDIUM",
      status: "OPEN",
      departmentName: "Radiology",
      assignedTo: "BioMed",
      openDays: 8,
    },
    {
      title: "Incomplete hand hygiene audit — ICU",
      description: "ICU hand hygiene compliance audit data is incomplete for this quarter.",
      category: "INFECTION_CONTROL",
      priority: "MEDIUM",
      status: "OPEN",
      departmentName: "ICU",
      assignedTo: "Infection Control",
      openDays: 1,
    },
    {
      title: "Policy review pending — Medication Admin",
      description: "Medication administration policy is overdue for annual review and approval.",
      category: "POLICY",
      priority: "LOW",
      status: "OPEN",
      departmentName: "Emergency",
      assignedTo: "Pharmacy",
      openDays: 12,
    },
    {
      title: "Annual fire drill documentation — Surgery",
      description: "Surgery department annual fire drill documentation needs to be filed.",
      category: "FACILITY_SAFETY",
      priority: "MEDIUM",
      status: "IN_PROGRESS",
      departmentName: "Surgery",
      assignedTo: "Facilities",
      openDays: 3,
    },
    {
      title: "Patient safety incident follow-up — Cardiology",
      description: "Follow-up corrective action report pending for patient safety incident.",
      category: "PATIENT_SAFETY",
      priority: "HIGH",
      status: "IN_PROGRESS",
      departmentName: "Cardiology",
      assignedTo: "Quality Assurance",
      openDays: 4,
    },
    {
      title: "OSHA training renewals due — Oncology",
      description: "Multiple oncology staff members need OSHA hazard communication renewal.",
      category: "TRAINING",
      priority: "LOW",
      status: "OPEN",
      departmentName: "Oncology",
      assignedTo: "HR",
      openDays: 10,
    },
  ];

  let complianceCount = 0;
  for (const record of complianceRecords) {
    const dept = departments[record.departmentName];
    if (!dept) continue;

    const openedAt = new Date(now);
    openedAt.setDate(openedAt.getDate() - record.openDays);

    await prisma.complianceRecord.create({
      data: {
        requirement: record.title,
        category: record.category,
        priority: record.priority,
        status: record.status,
        departmentId: dept.id,
        assignedTo: null,
        notes: record.description,
      },
    });
    complianceCount++;
  }
  console.log(`✓ Compliance Records: ${complianceCount} records created`);

  // ──────────────────────────────────────────────────────────────────────────
  // 9. Sample Audit Logs
  // ──────────────────────────────────────────────────────────────────────────
  const torresProvider = providers["1234567890"];
  const wrightProvider = providers["3456789012"];
  const parkProvider = providers["4567890123"];
  const cardiologyDept = departments["Cardiology"];

  const auditLogs = [
    {
      action: "provider.credential.approved",
      entityType: "credential",
      entityId: torresProvider?.id,
      description: `Credentialing approved for ${torresProvider?.name}`,
      minutesAgo: 2,
    },
    {
      action: "workforce.schedule.conflict_resolved",
      entityType: "schedule",
      entityId: null,
      description: "Schedule conflict resolved for Nurse Sarah Kim",
      minutesAgo: 15,
    },
    {
      action: "provider.license.expiring",
      entityType: "credential",
      entityId: wrightProvider?.id,
      description: `License expiring in 30 days for ${wrightProvider?.name}`,
      minutesAgo: 60,
    },
    {
      action: "compliance.audit.passed",
      entityType: "department",
      entityId: cardiologyDept?.id,
      description: "Cardiology department passed compliance audit",
      minutesAgo: 180,
    },
    {
      action: "provider.application.submitted",
      entityType: "provider",
      entityId: parkProvider?.id,
      description: `New provider application submitted by ${parkProvider?.name}`,
      minutesAgo: 300,
    },
  ];

  for (const log of auditLogs) {
    const createdAt = new Date(now);
    createdAt.setMinutes(createdAt.getMinutes() - log.minutesAgo);

    await prisma.auditLog.create({
      data: {
        organizationId: org.id,
        actorId: adminUser.id,
        actorEmail: adminUser.email,
        action: log.action,
        entityType: log.entityType,
        entityId: log.entityId ?? undefined,
        description: log.description,
        metadata: {},
        createdAt,
      },
    });
  }
  console.log(`✓ Audit Logs: ${auditLogs.length} entries created`);

  // ──────────────────────────────────────────────────────────────────────────
  // 10. Sample Alerts
  // ──────────────────────────────────────────────────────────────────────────
  const alerts = [
    {
      title: "15 provider licenses expiring this month",
      type: "CREDENTIAL_EXPIRING",
      severity: "HIGH",
      status: "ACTIVE",
      description: "Fifteen provider licenses are set to expire within the current month and require immediate attention.",
    },
    {
      title: "Q1 compliance report due",
      type: "COMPLIANCE_ISSUE",
      severity: "MEDIUM",
      status: "ACTIVE",
      description: "Quarterly compliance report for Q1 2026 is due by March 31, 2026.",
      dueDate: new Date("2026-03-31"),
    },
    {
      title: "Staff certification renewals (23)",
      type: "CREDENTIAL_EXPIRING",
      severity: "MEDIUM",
      status: "ACTIVE",
      description: "23 staff certifications are due for renewal by April 15, 2026.",
      dueDate: new Date("2026-04-15"),
    },
    {
      title: "Joint Commission survey prep",
      type: "COMPLIANCE_ISSUE",
      severity: "LOW",
      status: "ACTIVE",
      description: "Joint Commission survey preparation should begin. Survey window opens May 1, 2026.",
      dueDate: new Date("2026-05-01"),
    },
  ];

  for (const alert of alerts) {
    await prisma.alert.create({
      data: {
        title: alert.title,
        type: alert.type,
        severity: alert.severity,
        message: alert.description,
        organizationId: org.id,
      },
    });
  }
  console.log(`✓ Alerts: ${alerts.length} alerts created`);

  console.log("\n✅ Seed completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
