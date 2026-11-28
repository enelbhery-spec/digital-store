import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { SITE_NAME, langAlternates } from "@/lib/site";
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
    title: { absolute: `${SITE_NAME} | ${d.siteTagline}` },
    description: d.heroText,
    alternates: { canonical: `/${locale}`, languages: langAlternates("") },
  };
}

export default async function Home({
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
    .order("created_at", { ascending: false })
    .limit(6);
  const products = (data ?? []) as Product[];

  return (
    <>
      <section className="grid items-center gap-10 py-10 md:grid-cols-[1.3fr_1fr] md:py-20">
        <div>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight md:text-6xl">
            {d.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
            {d.heroText}
          </p>
          <Link
            href={`/${locale}/products`}
            className="mt-8 inline-block rounded-full bg-cobalt px-8 py-3.5 font-bold text-white hover:bg-ink"
          >
            {d.browse}
          </Link>
        </div>

        <ol className="space-y-4 rounded-3xl bg-ink p-8 text-paper">
          <li className="text-lg font-bold">{d.howTitle}</li>
          {[d.how1, d.how2, d.how3].map((s, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-paper/85">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-sm font-bold text-ink">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-6">
        <h2 className="mb-6 text-2xl font-bold">{d.latest}</h2>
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
      </section>
    </>
  );
}
