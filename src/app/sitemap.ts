import type { MetadataRoute } from "next";
import { getRawDb } from "@/db";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { getSiteUrl } from "@/lib/site-url";
import { photoVariant } from "@/lib/image-url";

export const dynamic = "force-dynamic";

/** Served at /sitemap.xml — always in sync with the products currently visible in the shop. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSiteUrl();
  if (!site) return [];

  let rows: { code: number; category: string; at: number; imageUrl: string }[] = [];
  try {
    const db = await getRawDb();
    const res = await db.prepare("SELECT code, category, updated_at AS at, image_url AS imageUrl FROM products WHERE is_active = 1 ORDER BY code").all<{ code: number; category: string; at: number }>();
    // An intentionally empty database must not advertise fallback URLs that render 404.
    rows = res.results ?? [];
  } catch {
    // Only fall back when D1 is unavailable; product and category pages use the same fallback.
    rows = CATALOG_PRODUCTS.map((p) => ({ code: p.code, category: p.category, at: 0, imageUrl: p.imageUrl }));
  }

  const image = (imageUrl: string) => {
    if (!imageUrl) return undefined;
    const optimized = photoVariant(imageUrl, "medium");
    if (/^https:\/\//i.test(optimized)) return [optimized];
    if (optimized.startsWith("/")) return [`${site}${optimized}`];
    return undefined;
  };
  const categories = [...new Set(rows.map((r) => r.category).filter(Boolean))];
  return [
    { url: `${site}/`, changeFrequency: "daily", priority: 1 },
    ...categories.map((c) => ({ url: `${site}/category/${encodeURIComponent(c)}`, changeFrequency: "daily" as const, priority: 0.9 })),
    ...rows.map((p) => ({
      url: `${site}/products/${p.code}`,
      ...(Number(p.at) > 0 ? { lastModified: new Date(Number(p.at)) } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: image(p.imageUrl),
    })),
  ];
}
