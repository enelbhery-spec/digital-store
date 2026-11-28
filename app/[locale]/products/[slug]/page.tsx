import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatPrice, isLocale, t } from "@/lib/i18n";
import { SITE_NAME, SITE_URL, langAlternates } from "@/lib/site";
import { pick, supabasePublic, type Product } from "@/lib/supabase";

export const revalidate = 60;

async function getProduct(slug: string) {
  const { data } = await supabasePublic()
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  return data as Product | null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const p = await getProduct(slug);
  if (!p) return {};
  const { title, description } = pick(p, locale);
  const desc = description.slice(0, 160);
  return {
    title,
    description: desc,
    alternates: {
      canonical: `/${locale}/products/${slug}`,
      languages: langAlternates(`/products/${slug}`),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      title,
      description: desc,
      images: p.image_url ? [p.image_url] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: p.image_url ? [p.image_url] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const product = await getProduct(slug);
  if (!product) notFound();

  const d = t(locale);
  const { title, description } = pick(product, locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    description,
    image: product.image_url ? [product.image_url] : undefined,
    url: `${SITE_URL}/${locale}/products/${slug}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      price: (product.price_cents / 100).toFixed(2),
      priceCurrency: product.currency,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/${locale}/products/${slug}`,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link href={`/${locale}/products`} className="text-sm font-medium text-cobalt hover:underline">
        {d.back}
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
          {product.image_url && (
            <Image
              src={product.image_url}
              alt={title}
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="flex flex-col">
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">{title}</h1>
          <p className="mt-4 text-3xl font-bold text-cobalt">
            {formatPrice(product.price_cents, product.currency, locale)}
          </p>

          <a
            href={product.gumroad_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 rounded-full bg-cobalt px-8 py-4 text-center text-lg font-bold text-white hover:bg-ink"
          >
            {d.buyNow}
          </a>

          <ul className="mt-6 space-y-2 text-sm text-ink/75">
            <li>✔ {d.instantDelivery}</li>
            <li>✔ {d.noAccount}</li>
            <li>✔ {d.securePay}</li>
          </ul>
        </div>
      </div>

      {description && (
        <section className="mt-12 max-w-2xl">
          <h2 className="mb-3 text-xl font-bold">{d.about}</h2>
          <p className="whitespace-pre-line leading-8 text-ink/80">{description}</p>
        </section>
      )}
    </article>
  );
}
