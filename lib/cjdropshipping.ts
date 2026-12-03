import { NextResponse } from "next/server";

const CJ_BASE_URL = process.env.CJ_API_BASE_URL ?? "https://developers.cjdropshipping.com/api2.0/v1";

export type CjProductPayload = {
  pid?: string;
  id?: string;
  productId?: string;
  name?: string;
  productName?: string;
  sku?: string;
  productSku?: string;
  sellPrice?: number | string;
  salePrice?: number | string;
  currency?: string;
  stock?: number | string;
  inventory?: number | string;
  categoryName?: string;
  productImage?: string;
  image?: string;
};

export function cjConfigured() {
  return Boolean(process.env.CJ_ACCESS_TOKEN);
}

export async function cjRequest(path: string, init: RequestInit = {}) {
  const token = process.env.CJ_ACCESS_TOKEN;
  if (!token) throw new Error("CJdropshipping credentials are not configured.");

  const response = await fetch(`${CJ_BASE_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "CJ-Access-Token": token,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });

  const text = await response.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = { message: text.slice(0, 500) };
  }

  if (!response.ok) {
    throw new Error(`CJdropshipping request failed with HTTP ${response.status}`);
  }

  return body;
}

export function asInteger(value: number | string | null | undefined, fallback = 0) {
  if (value === null || value === undefined) return fallback;
  const parsed = typeof value === "number" ? value : Number.parseInt(String(value), 10);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : fallback;
}

export function asAmountMinor(value: number | string | null | undefined, fallback = 0) {
  if (value === null || value === undefined) return fallback;
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  return Math.round(parsed * 100);
}

export function publicSupplierError(error: unknown) {
  return NextResponse.json(
    { error: error instanceof Error ? error.message : "Supplier integration is unavailable." },
    { status: 503 },
  );
}
