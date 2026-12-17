"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/lib/validations/auth";
import { isSupabaseConfigured } from "@/lib/supabase/safe";

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false);
  const configured = isSupabaseConfigured();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  async function onSubmit(values: ResetPasswordValues) {
    if (!configured) {
      toast.error("Supabase is not configured yet.");
      return;
    }
    setLoading(true);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Check your email for a reset link.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border border-beige bg-white/80 p-6 shadow-sm sm:p-8">
      <h1 className="font-heading text-2xl text-charcoal">Reset password</h1>
      <p className="mt-1 text-sm text-charcoal/65">
        We will email you a secure link to choose a new password.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-champagne text-white hover:bg-champagne/90"
        >
          {loading ? "Sending…" : "Send reset link"}
        </Button>
        <p className="text-center text-sm">
          <Link href="/login" className="text-champagne hover:underline">
            Back to login
          </Link>
        </p>
      </form>
    </div>
  );
}
