import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { locales } from "@/lib/i18n";
import { supabasePublic } from "@/lib/supabase";

export const revalidate = 3600;

type Alt = { languages: Record<string, string> };

function entry(
  path: string,
  lastModified: Date,
  priority: number
): MetadataRoute.Sitemap {
  const languages: Alt["languages"] = {};
  for (const l of locales) languages[l] = `${SITE_URL}/${l}${path}`;
  return locales.map((l) => ({
    url: `${SITE_URL}/${l}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const items: MetadataRoute.Sitemap = [
    ...entry("", now, 1),
    ...entry("/products", now, 0.9),
  ];

  const { data } = await supabasePublic()
    .from("products")
    .select("slug, created_at")
    .eq("is_active", true);

  for (const p of data ?? []) {
    items.push(...entry(`/products/${p.slug}`, new Date(p.created_at), 0.8));
  }
  return items;
}
