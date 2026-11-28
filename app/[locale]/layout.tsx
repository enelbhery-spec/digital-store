import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { dir, isLocale, locales, t } from "@/lib/i18n";
import Header from "@/components/Header";

const en = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});
const ar = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-ar",
  display: "swap",
});

const SITE = process.env.NEXT_PUBLIC_SITE_NAME ?? "Pixelshelf";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: { default: SITE, template: `%s | ${SITE}` },
    description: t(locale).siteTagline,
    alternates: {
      languages: { ar: "/ar", en: "/en" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);

  return (
    <html
      lang={locale}
      dir={dir(locale)}
      className={`${en.variable} ${ar.variable}`}
      style={
        {
          "--font-body": locale === "ar" ? "var(--font-ar)" : "var(--font-en)",
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen font-sans">
        <Header locale={locale} siteName={SITE} />
        <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10">
          {children}
        </main>
        <footer className="border-t border-mist py-8 text-center text-sm text-ink/60">
          © {new Date().getFullYear()} {SITE}. {d.footer}.
        </footer>
      </body>
    </html>
  );
}
