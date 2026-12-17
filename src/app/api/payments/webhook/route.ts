import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isPayHereConfigured, isSupabaseConfigured } from "@/lib/supabase/safe";
import { verifyPayHereNotification } from "@/features/payments/payhere";

/**
 * PayHere notify URL.
 * Never marks payments success without verified provider payload.
 */
export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase missing" }, { status: 503 });
  }

  const form = await request.formData();
  const payload: Record<string, string> = {};
  form.forEach((value, key) => {
    payload[key] = String(value);
  });

  if (!isPayHereConfigured()) {
    return NextResponse.json(
      { error: "PayHere not configured — ignoring webhook" },
      { status: 503 },
    );
  }

  const valid = verifyPayHereNotification(payload);
  if (!valid) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const orderId = payload.order_id;
  const paymentId = payload.payment_id;

  const admin = createAdminClient();
  const { data: payment } = await admin
    .from("payments")
    .select("id, status")
    .eq("idempotency_key", orderId)
    .maybeSingle();

  if (!payment) {
    return NextResponse.json({ error: "Unknown order" }, { status: 404 });
  }

  // Idempotent success
  if (payment.status === "success") {
    return NextResponse.json({ ok: true });
  }

  await admin
    .from("payments")
    .update({
      status: "success",
      provider: "payhere",
      provider_payment_id: paymentId,
      metadata: { notify: payload },
    })
    .eq("id", payment.id);

  return NextResponse.json({ ok: true });
}
