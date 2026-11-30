import type { Metadata, Viewport } from "next";
import Analytics from "@/components/Analytics";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { dir, isLocale, locales, t } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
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

export const viewport: Viewport = { themeColor: "#3B2FE0" };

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
  const d = t(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: d.siteTagline,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      title: SITE_NAME,
      description: d.siteTagline,
    },
    twitter: { card: "summary_large_image" },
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
        <Header locale={locale} siteName={SITE_NAME} />
        <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10">
          {children}
        </main>
        <footer className="border-t border-mist py-8 text-center text-sm text-ink/60">
          © {new Date().getFullYear()} {SITE_NAME}. {d.footer}.
        </footer>
         <Analytics />
      </body>
    </html>
  );
}
