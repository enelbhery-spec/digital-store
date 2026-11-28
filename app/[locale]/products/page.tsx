import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { langAlternates } from "@/lib/site";
import { supabasePublic, type Product } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);
  return {
    title: d.allProducts,
    description: d.siteTagline,
    alternates: {
      canonical: `/${locale}/products`,
      languages: langAlternates("/products"),
    },
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);

  const { data } = await supabasePublic()
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  const products = (data ?? []) as Product[];

  return (
    <>
      <h1 className="mb-8 text-3xl font-bold md:text-4xl">{d.allProducts}</h1>
      {products.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-ink/70 ring-1 ring-mist">
          {d.empty}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} />
          ))}
        </div>
      )}
    </>
  );
}
