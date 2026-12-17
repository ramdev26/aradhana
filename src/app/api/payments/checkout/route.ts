import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { buildPayHereCheckout } from "@/features/payments/payhere";
import { siteConfig } from "@/config/site";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 },
    );
  }

  const body = (await request.json()) as {
    weddingId?: string;
    planId?: string;
  };

  if (!body.weddingId || !body.planId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: plan } = await supabase
    .from("pricing_plans")
    .select("*")
    .eq("id", body.planId)
    .eq("is_active", true)
    .maybeSingle();

  if (!plan) {
    return NextResponse.json({ error: "Plan not found" }, { status: 404 });
  }

  const idempotencyKey = `ph_${randomUUID()}`;
  const amount = Number(plan.price_lkr);

  const { data: payment, error } = await supabase
    .from("payments")
    .insert({
      wedding_id: body.weddingId,
      owner_id: user.id,
      plan_id: plan.id,
      amount_lkr: amount,
      currency: "LKR",
      status: "pending",
      provider: "dev",
      idempotency_key: idempotencyKey,
      metadata: { plan_slug: plan.slug },
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const checkout = buildPayHereCheckout({
    orderId: idempotencyKey,
    amountLkr: amount,
    itemName: `Aradhana ${plan.name}`,
    email: user.email ?? undefined,
    returnUrl: `${siteConfig.url}/dashboard?payment=return`,
    cancelUrl: `${siteConfig.url}/dashboard?payment=cancel`,
    notifyUrl: `${siteConfig.url}/api/payments/webhook`,
  });

  if (checkout.configured) {
    await supabase
      .from("payments")
      .update({ provider: "payhere" })
      .eq("id", payment.id);
  }

  return NextResponse.json({
    paymentId: payment.id,
    status: "pending",
    checkout,
  });
}
