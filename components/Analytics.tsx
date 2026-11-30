import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

/**
 * Google Analytics 4. Renders only in production and only when
 * NEXT_PUBLIC_GA_ID looks like a valid measurement ID (G-XXXXXXXXXX),
 * so local development visits are never counted.
 */
export default function Analytics() {
  if (process.env.NODE_ENV !== "production") return null;
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
