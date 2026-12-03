import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const profile = await prisma.customerProfile.findUnique({
    where: { userId: session.user.id },
  });

  return Response.json({
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
      role: session.user.role,
    },
    profile,
  });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const displayName = typeof body.displayName === "string" ? body.displayName.trim().slice(0, 100) : undefined;
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : undefined;
  const locale = typeof body.locale === "string" ? body.locale.trim().slice(0, 10) : undefined;

  if (displayName === "" || phone === "") {
    return Response.json({ error: "Invalid profile values." }, { status: 400 });
  }

  const profile = await prisma.customerProfile.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      displayName,
      phone,
      locale: locale || "en",
    },
    update: {
      ...(displayName !== undefined ? { displayName } : {}),
      ...(phone !== undefined ? { phone } : {}),
      ...(locale !== undefined ? { locale } : {}),
    },
  });

  return Response.json({ profile });
}
