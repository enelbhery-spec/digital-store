"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { t, type Locale } from "@/lib/i18n";

export default function Header({
  locale,
  siteName,
}: {
  locale: Locale;
  siteName: string;
}) {
  const pathname = usePathname();
  const other: Locale = locale === "ar" ? "en" : "ar";
  // swap the first path segment, keep the rest of the URL
  const rest = pathname.split("/").slice(2).join("/");
  const switchHref = `/${other}${rest ? `/${rest}` : ""}`;
  const d = t(locale);

  return (
    <header className="sticky top-0 z-20 border-b border-mist bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href={`/${locale}`} className="text-xl font-bold tracking-tight">
          {siteName}
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href={`/${locale}/products`} className="hover:text-cobalt">
            {d.allProducts}
          </Link>
          <Link
            href={switchHref}
            hrefLang={other}
            className="rounded-full border border-ink/20 px-4 py-1.5 hover:border-cobalt hover:text-cobalt"
          >
            {d.switchTo}
          </Link>
        </nav>
      </div>
    </header>
  );
}
