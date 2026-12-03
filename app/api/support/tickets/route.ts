import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid request." }, { status: 400 });

  const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 160) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";
  if (subject.length < 3 || message.length < 10) {
    return Response.json({ error: "Subject and message are required." }, { status: 400 });
  }

  const ticket = await prisma.supportTicket.create({
    data: { userId: session.user.id, subject, message, status: "OPEN" },
  });

  return Response.json({ ticket: { id: ticket.id, status: ticket.status, createdAt: ticket.createdAt } }, { status: 201 });
}
