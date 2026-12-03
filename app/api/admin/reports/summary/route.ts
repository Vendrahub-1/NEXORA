import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });
  if (session.user.role !== "ADMIN") return Response.json({ error: "Administrator access required." }, { status: 403 });

  const [customerCount, publishedProducts, openTickets, notificationCount, recentSyncs] = await Promise.all([
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.product.count({ where: { status: "PUBLISHED", category: { isActive: true } } }),
    prisma.supportTicket.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] } } }),
    prisma.notification.count({ where: { channel: "IN_APP" } }),
    prisma.supplierSyncRun.findMany({ orderBy: { startedAt: "desc" }, take: 10 }),
  ]);

  return Response.json({
    customers: customerCount,
    publishedProducts,
    openSupportTickets: openTickets,
    inAppNotifications: notificationCount,
    recentSupplierSyncs: recentSyncs,
  });
}
