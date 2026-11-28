import Link from "next/link";
import Image from "next/image";
import { formatPrice, type Locale } from "@/lib/i18n";
import { pick, type Product } from "@/lib/supabase";

export default function ProductCard({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const { title, description } = pick(product, locale);

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-mist transition-shadow hover:ring-cobalt"
    >
      <div className="relative aspect-[4/3] bg-mist">
        {product.image_url && (
          <Image
            src={product.image_url}
            alt={title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
        <span className="absolute bottom-3 end-3 rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">
          {formatPrice(product.price_cents, product.currency, locale)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="text-lg font-bold leading-snug group-hover:text-cobalt">
          {title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink/70">
          {description}
        </p>
      </div>
    </Link>
  );
}
