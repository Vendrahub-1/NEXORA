import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        status: "PUBLISHED",
        category: { isActive: true },
      },
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        priceMinor: true,
        currency: true,
        stock: true,
        category: { select: { slug: true, name: true } },
      },
      orderBy: { name: "asc" },
      take: 100,
    });

    return Response.json({ products });
  } catch {
    return Response.json(
      { error: "Catalogue is temporarily unavailable." },
      { status: 503 },
    );
  }
}
