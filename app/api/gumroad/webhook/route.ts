import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Gumroad Ping endpoint.
 * Set the Ping URL in Gumroad (Settings > Advanced) to:
 *   https://YOUR-DOMAIN/api/gumroad/webhook?secret=GUMROAD_WEBHOOK_SECRET
 *
 * Gumroad sends application/x-www-form-urlencoded and expects a 200 reply.
 */
export async function POST(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret");
  if (!secret || secret !== process.env.GUMROAD_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const get = (k: string) => String(form.get(k) ?? "");

  // Reject pings that don't come from your own Gumroad account
  if (get("seller_id") !== process.env.GUMROAD_SELLER_ID) {
    return NextResponse.json({ error: "wrong seller" }, { status: 401 });
  }

  const saleId = get("sale_id");
  if (!saleId) {
    return NextResponse.json({ error: "missing sale_id" }, { status: 400 });
  }

  const db = supabaseAdmin();

  // Match the sale to a product by Gumroad permalink
  const permalink = get("product_permalink").split("/").pop() || get("permalink");
  let productId: string | null = null;
  if (permalink) {
    const { data } = await db
      .from("products")
      .select("id")
      .eq("gumroad_permalink", permalink)
      .maybeSingle();
    productId = data?.id ?? null;
  }

  const refunded = get("refunded") === "true" || get("disputed") === "true";

  const { error } = await db.from("orders").upsert(
    {
      gumroad_sale_id: saleId,
      product_id: productId,
      product_name: get("product_name"),
      buyer_email: get("email"),
      price_cents: Number(get("price")) || 0, // Gumroad sends cents
      currency: get("currency") || "usd",
      status: refunded ? "refunded" : "paid",
      raw: Object.fromEntries(form.entries()),
    },
    { onConflict: "gumroad_sale_id" }
  );

  if (error) {
    console.error("order upsert failed", error);
    // 500 makes Gumroad retry the ping
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
