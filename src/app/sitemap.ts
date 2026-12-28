import type { MetadataRoute } from "next";
import { getRawDb } from "@/db";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

/** Served at /sitemap.xml — always in sync with the products currently visible in the shop. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSiteUrl();
  if (!site) return [];

  let rows: { code: number; category: string; at: number }[] = [];
  try {
    const db = await getRawDb();
    const res = await db.prepare("SELECT code, category, updated_at AS at FROM products WHERE is_active = 1 ORDER BY code").all<{ code: number; category: string; at: number }>();
    // An intentionally empty database must not advertise fallback URLs that render 404.
    rows = res.results ?? [];
  } catch {
    // Only fall back when D1 is unavailable; product and category pages use the same fallback.
    rows = CATALOG_PRODUCTS.map((p) => ({ code: p.code, category: p.category, at: 0 }));
  }

  const image = (code: number) => (code > 0 && code < 200 ? [`${site}/images/products/m/NQ-${String(code).padStart(3, "0")}_main.webp`] : undefined);
  const categories = [...new Set(rows.map((r) => r.category).filter(Boolean))];
  return [
    { url: `${site}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    ...categories.map((c) => ({ url: `${site}/category/${encodeURIComponent(c)}`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 })),
    ...rows.map((p) => ({
      url: `${site}/products/${p.code}`,
      ...(Number(p.at) > 0 ? { lastModified: new Date(Number(p.at)) } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: image(p.code),
    })),
  ];
}
