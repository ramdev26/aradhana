import type { Metadata } from "next";
import { FaqList } from "@/components/marketing/faq-list";

export const metadata: Metadata = {
  title: "FAQ",
};

const faqs = [
  {
    q: "How do I create an invitation?",
    a: "Sign up, choose a design, fill in your wedding details step by step, preview, and publish. You will get a link and QR code to share.",
  },
  {
    q: "Can guests RSVP without an account?",
    a: "Yes. Guests open your invitation link and submit their RSVP — no registration needed.",
  },
  {
    q: "What currency do you use?",
    a: "All plans are priced in Sri Lankan Rupees (LKR).",
  },
  {
    q: "Can I edit after publishing?",
    a: "Yes. You can update details anytime from your dashboard and share the same link.",
  },
  {
    q: "Do you support Sinhala and Tamil?",
    a: "Aradhana is English-first today, with architecture ready for Sinhala and Tamil invitation messages.",
  },
  {
    q: "How do payments work?",
    a: "When PayHere credentials are configured, checkout creates a real payment. Without credentials, payments stay pending — we never simulate success in production.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="font-heading text-4xl font-semibold text-charcoal">Aradhana</p>
      <h1 className="mt-3 font-heading text-3xl text-charcoal/90">
        Frequently asked questions
      </h1>
      <div className="mt-10">
        <FaqList items={faqs} />
      </div>
    </div>
  );
}
