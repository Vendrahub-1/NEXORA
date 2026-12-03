import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });
  if (session.user.role !== "ADMIN") return Response.json({ error: "Administrator access required." }, { status: 403 });

  if (!process.env.CJ_ACCESS_TOKEN) {
    return Response.json({ error: "CJdropshipping credentials are not configured." }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid fulfilment request." }, { status: 400 });
  }

  return Response.json({
    error: "CJdropshipping fulfilment is not enabled until order and shipping address validation are implemented.",
  }, { status: 501 });
}
