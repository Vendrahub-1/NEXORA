import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();

  if (!session?.user) {
    return Response.json({ error: "Authentication required." }, { status: 401 });
  }

  if (session.user.role !== "ADMIN") {
    return Response.json({ error: "Administrator access required." }, { status: 403 });
  }

  return Response.json({
    authorized: true,
    administrator: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
    },
  });
}
