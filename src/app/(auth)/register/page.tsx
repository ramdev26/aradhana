import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/features/auth/register-form";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <div className="border border-beige bg-white/80 p-6 shadow-sm sm:p-8">
      <h1 className="font-heading text-2xl text-charcoal">
        Begin your invitation
      </h1>
      <p className="mt-1 text-sm text-charcoal/65">
        Create your Aradhana account — it only takes a moment.
      </p>
      <div className="mt-6">
        <Suspense>
          <RegisterForm />
        </Suspense>
      </div>
    </div>
  );
}
