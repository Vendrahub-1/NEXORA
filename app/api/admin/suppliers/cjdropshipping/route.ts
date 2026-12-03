import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cjConfigured, cjRequest, asInteger, asAmountMinor, publicSupplierError } from "@/lib/cjdropshipping";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });
  if (session.user.role !== "ADMIN") return Response.json({ error: "Administrator access required." }, { status: 403 });

  const latest = await prisma.supplierSyncRun.findFirst({
    where: { supplier: "CJdropshipping" },
    orderBy: { startedAt: "desc" },
  });

  return Response.json({
    supplier: "CJdropshipping",
    configured: cjConfigured(),
    latestRun: latest,
  });
}

export async function POST() {
  const session = await auth();
  if (!session?.user) return Response.json({ error: "Authentication required." }, { status: 401 });
  if (session.user.role !== "ADMIN") return Response.json({ error: "Administrator access required." }, { status: 403 });

  if (!cjConfigured()) {
    return Response.json({ error: "CJdropshipping credentials are not configured." }, { status: 503 });
  }

  const run = await prisma.supplierSyncRun.create({
    data: {
      supplier: "CJdropshipping",
      status: "RUNNING",
      requestedBy: session.user.id,
    },
  });

  try {
    const payload = await cjRequest("/product/list", { method: "POST", body: JSON.stringify({ page: 1, pageSize: 100 }) }) as {
      data?: { list?: unknown[] };
      content?: unknown[];
      result?: unknown[];
    };

    const items = Array.isArray(payload.data?.list)
      ? payload.data.list
      : Array.isArray(payload.content)
        ? payload.content
        : Array.isArray(payload.result)
          ? payload.result
          : [];

    let updated = 0;

    for (const raw of items) {
      const item = raw as Record<string, unknown>;
      const supplierProductId = String(item.pid ?? item.id ?? item.productId ?? "").trim();
      const name = String(item.name ?? item.productName ?? "").trim();
      const supplierSku = typeof item.sku === "string" ? item.sku : typeof item.productSku === "string" ? item.productSku : null;
      const sellPrice = item.sellPrice ?? item.salePrice;
      const stock = asInteger(item.stock as number | string ?? item.inventory as number | string);

      if (!supplierProductId || !name) continue;

      const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${supplierProductId.toLowered().slice(-8)}`.slice(0, 120);
      let category = await prisma.category.findFirst({ where: { isActive: true } });

      if (!category) {
        category = await prisma.category.create({
          data: {
            slug: "supplier-import",
            name: "Supplier import",
            description: "Hold area for supplier-catalogue imports awaiting classification.",
            isActive: false,
          },
        });
      }

      const priceMinor = asAmountMinor(sellPrice as number | string);
      const product = await prisma.product.upsert({
        where: { slug },
        create: {
          slug,
          sku: supplierSku || `CJ-${supplierProductId}`,
          name,
          description: typeof item.description === "string" ? item.description : null,
          priceMinor,
          stock,
          status: "DRAFT",
          categoryId: category.id,
        },
        update: {
          name,
          description: typeof item.description === "string" ? item.description : undefined,
          priceMinor,
          stock,
        },
      });

      await prisma.supplierOffer.upsert({
        where: {
          supplier_supplierProductId: {
            supplier: "CJdropshipping",
            supplierProductId,
          },
        },
        create: {
          productId: product.id,
          supplier: "CJdropshipping",
          supplierProductId,
          supplierSku,
          supplierPrice: sellPrice == null ? null : Number(sellPrice),
          supplierCurrency: typeof item.currency === "string" ? item.currency.slice(0, 3).toUpperCase() : "USD",
          stock,
          lastSyncedAt: new Date(),
          rawReference: item,
        },
        update: {
          supplierSku,
          supplierPrice: sellPrice == null ? null : Number(sellPrice),
          supplierCurrency: typeof item.currency === "string" ? item.currency.slice(0, 3).toUpperCase() : "USD",
          stock,
          lastSyncedAt: new Date(),
          rawReference: item,
        },
      });

      updated += 1;
    }

    const finished = await prisma.supplierSyncRun.update({
      where: { id: run.id },
      data: {
        status: "SUCCEEDED",
        finishedAt: new Date(),
        itemsSeen: items.length,
        itemsUpdated: updated,
      },
    });

    return Response.json({ sync: finished });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown supplier sync error";
    await prisma.supplierSyncRun.update({
      where: { id: run.id },
      data: { status: "FAILED", finishedAt: new Date(), error: message.slice(0, 1000) },
    });
    return publicSupplierError(error);
  }
}
