import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <div className="border border-beige bg-white/80 p-6 shadow-sm sm:p-8">
      <h1 className="font-heading text-2xl text-charcoal">Welcome back</h1>
      <p className="mt-1 text-sm text-charcoal/65">
        Sign in to continue your invitation.
      </p>
      <div className="mt-6">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
