import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const message = body && typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";
  if (!message) return Response.json({ error: "A message is required." }, { status: 400 });

  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: "OpenAI is not configured." }, { status: 503 });
  }

  const products = await prisma.product.findMany({
    where: { status: "PUBLISHED", category: { isActive: true }, stock: { gt: 0 } },
    select: { name: true, description: true, priceMinor: true, currency: true, category: { select: { name: true } } },
    take: 30,
  });

  const catalogContext = products.length
    ? products.map((product) => `${product.name} | ${product.category.name} | ${(product.priceMinor / 100).toFixed(2)} ${product.currency}`).join("\n")
    : "No published products are currently available.";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: "You are NEXORA's shopping assistant. Only recommend products included in the provided catalogue. Never claim a product is available outside that list. Be concise and disclose uncertainty. Do not request passwords or payment credentials.",
        },
        { role: "system", content: `Available catalogue:\n${catalogContext}` },
        { role: "user", content: message },
      ],
    }),
  });

  if (!response.ok) {
    return Response.json({ error: "The shopping assistant is temporarily unavailable." }, { status: 503 });
  }

  const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
  const answer = data.choices?.[0]?.message?.content?.trim();
  if (!answer) return Response.json({ error: "The shopping assistant returned no response." }, { status: 502 });

  return Response.json({ answer });
}
