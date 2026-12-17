import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How It Works",
};

const steps = [
  {
    title: "Create your account",
    body: "Sign up with email. After you join, we take you straight into creating your invitation.",
  },
  {
    title: "Pick a design",
    body: "Browse Aradhana templates — elegant, floral, minimal, luxury, sage, and traditional Sri Lankan inspired.",
  },
  {
    title: "Add your story",
    body: "Enter couple names, wedding date and times (Asia/Colombo), venue, photos, events like Poruwa or Homecoming, and your message.",
  },
  {
    title: "Preview",
    body: "See how guests will experience your invitation on mobile and desktop. Jump back to edit any section.",
  },
  {
    title: "Publish & share",
    body: "Get a unique link and QR code. Share on WhatsApp, Facebook, or anywhere you like. Collect RSVPs automatically.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="font-heading text-4xl font-semibold text-charcoal">Aradhana</p>
      <h1 className="mt-3 font-heading text-3xl text-charcoal/90">How it works</h1>
      <p className="mt-3 text-charcoal/70">
        A guided path from blank page to shared invitation — designed for
        couples who want beauty without complexity.
      </p>

      <ol className="mt-12 space-y-10">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-5">
            <span className="font-heading text-3xl text-champagne">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-heading text-2xl text-charcoal">{step.title}</h2>
              <p className="mt-2 text-charcoal/70">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <Link
        href="/register"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-12 bg-champagne text-white hover:bg-champagne/90",
        )}
      >
        Create Your Invitation
      </Link>
    </div>
  );
}
