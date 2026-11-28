import { createClient } from "@supabase/supabase-js";

export type Product = {
  id: string;
  slug: string;
  title_ar: string;
  title_en: string;
  description_ar: string | null;
  description_en: string | null;
  price_cents: number;
  currency: string;
  image_url: string | null;
  gumroad_url: string;
  gumroad_permalink: string | null;
  is_active: boolean;
  created_at: string;
};

/** Public client: read-only thanks to RLS. Safe for server components. */
export function supabasePublic() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
}

/** Admin client: bypasses RLS. Use ONLY inside server code (webhook). */
export function supabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

export const pick = (p: Product, l: "ar" | "en") => ({
  title: (l === "ar" ? p.title_ar : p.title_en) || p.title_en || p.title_ar,
  description:
    (l === "ar" ? p.description_ar : p.description_en) ||
    p.description_en ||
    p.description_ar ||
    "",
});
