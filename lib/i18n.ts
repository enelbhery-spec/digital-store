export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

export const dir = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

const dict = {
  ar: {
    siteTagline: "منتجات رقمية جاهزة للتحميل",
    browse: "تصفح المنتجات",
    allProducts: "كل المنتجات",
    latest: "أحدث المنتجات",
    heroTitle: "قوالب وأدوات رقمية تبدأ بها مشروعك اليوم",
    heroText:
      "اشترِ مرة واحدة، حمّل فورًا. بدون تسجيل حساب، والملفات تصلك مباشرة بعد الدفع.",
    buyNow: "اشترِ الآن",
    instantDelivery: "تسليم فوري بعد الدفع",
    noAccount: "بدون إنشاء حساب",
    securePay: "دفع آمن عبر Gumroad",
    about: "عن المنتج",
    back: "العودة إلى المنتجات",
    empty: "لا توجد منتجات حاليًا. أضف أول منتج من لوحة Supabase.",
    notFound: "المنتج غير موجود",
    switchTo: "English",
    howTitle: "كيف يعمل الشراء؟",
    how1: "اختر المنتج واضغط «اشترِ الآن».",
    how2: "أكمل الدفع في صفحة Gumroad الآمنة.",
    how3: "يصلك رابط التحميل على بريدك فورًا.",
    footer: "جميع الحقوق محفوظة",
  },
  en: {
    siteTagline: "Digital products, ready to download",
    browse: "Browse products",
    allProducts: "All products",
    latest: "Latest products",
    heroTitle: "Templates and tools to start your next project today",
    heroText:
      "Pay once, download instantly. No account needed, and your files arrive right after checkout.",
    buyNow: "Buy now",
    instantDelivery: "Instant delivery after payment",
    noAccount: "No account required",
    securePay: "Secure checkout via Gumroad",
    about: "About this product",
    back: "Back to products",
    empty: "No products yet. Add your first one from the Supabase dashboard.",
    notFound: "Product not found",
    switchTo: "العربية",
    howTitle: "How buying works",
    how1: "Pick a product and press “Buy now”.",
    how2: "Complete payment on Gumroad's secure page.",
    how3: "Your download link lands in your inbox right away.",
    footer: "All rights reserved",
  },
} as const;

export type Dict = Record<keyof (typeof dict)["ar"], string>;
export const t = (l: Locale): Dict => dict[l];

export function formatPrice(cents: number, currency: string, l: Locale) {
  return new Intl.NumberFormat(l === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
