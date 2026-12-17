import { createHash } from "crypto";
import { isPayHereConfigured } from "@/lib/supabase/safe";

export type CheckoutInput = {
  orderId: string;
  amountLkr: number;
  itemName: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  returnUrl: string;
  cancelUrl: string;
  notifyUrl: string;
};

/**
 * Build PayHere checkout fields when credentials exist.
 * Without credentials, returns a pending/dev payload — never marks success.
 */
export function buildPayHereCheckout(input: CheckoutInput) {
  const merchantId = process.env.PAYHERE_MERCHANT_ID ?? "";
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET ?? "";
  const mode = process.env.PAYHERE_MODE === "live" ? "live" : "sandbox";
  const configured = isPayHereConfigured();

  if (!configured) {
    return {
      configured: false as const,
      provider: "dev" as const,
      mode: "dev",
      message:
        "PayHere credentials missing. Payment remains pending until configured.",
      checkoutUrl: null,
      fields: null,
    };
  }

  const amount = input.amountLkr.toFixed(2);
  const currency = "LKR";
  const hashedSecret = createHash("md5")
    .update(merchantSecret)
    .digest("hex")
    .toUpperCase();
  const hash = createHash("md5")
    .update(merchantId + input.orderId + amount + currency + hashedSecret)
    .digest("hex")
    .toUpperCase();

  const checkoutUrl =
    mode === "live"
      ? "https://www.payhere.lk/pay/checkout"
      : "https://sandbox.payhere.lk/pay/checkout";

  return {
    configured: true as const,
    provider: "payhere" as const,
    mode,
    checkoutUrl,
    fields: {
      merchant_id: merchantId,
      return_url: input.returnUrl,
      cancel_url: input.cancelUrl,
      notify_url: input.notifyUrl,
      order_id: input.orderId,
      items: input.itemName,
      currency,
      amount,
      first_name: input.firstName ?? "Customer",
      last_name: input.lastName ?? "Aradhana",
      email: input.email ?? "",
      phone: input.phone ?? "",
      address: "Colombo",
      city: "Colombo",
      country: "Sri Lanka",
      hash,
    },
  };
}

export function verifyPayHereNotification(payload: Record<string, string>) {
  if (!isPayHereConfigured()) return false;
  const merchantId = process.env.PAYHERE_MERCHANT_ID ?? "";
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET ?? "";
  const {
    merchant_id,
    order_id,
    payhere_amount,
    payhere_currency,
    status_code,
    md5sig,
  } = payload;

  const hashedSecret = createHash("md5")
    .update(merchantSecret)
    .digest("hex")
    .toUpperCase();
  const localSig = createHash("md5")
    .update(
      merchant_id +
        order_id +
        payhere_amount +
        payhere_currency +
        status_code +
        hashedSecret,
    )
    .digest("hex")
    .toUpperCase();

  return (
    merchant_id === merchantId &&
    md5sig === localSig &&
    status_code === "2"
  );
}
