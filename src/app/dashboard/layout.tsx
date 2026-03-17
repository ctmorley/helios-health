import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import DashboardShell from "@/components/DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const [dbUser, alertCount] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        firstName: true,
        lastName: true,
        email: true,
        role: true,
      },
    }),
    prisma.alert.count({
      where: {
        organizationId: session.user.organizationId,
        isRead: false,
      },
    }),
  ]);

  if (!dbUser) {
    redirect("/auth/signin");
  }

  return (
    <DashboardShell
      user={{
        firstName: dbUser.firstName,
        lastName: dbUser.lastName,
        email: dbUser.email,
        role: dbUser.role,
      }}
      alertCount={alertCount}
    >
      {children}
    </DashboardShell>
  );
}
