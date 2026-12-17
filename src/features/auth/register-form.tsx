"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";
import { isSupabaseConfigured } from "@/lib/supabase/safe";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const template = searchParams.get("template");
  const [loading, setLoading] = useState(false);
  const configured = isSupabaseConfigured();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(values: RegisterValues) {
    if (!configured) {
      toast.error(
        "Supabase is not configured yet. Add credentials to .env.local.",
      );
      return;
    }
    setLoading(true);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: { full_name: values.fullName },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Account created — check your email if verification is required.");
      const qs = template ? `?template=${encodeURIComponent(template)}` : "";
      router.push(`/dashboard${qs}`);
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not register");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {!configured && (
        <p className="border border-beige bg-white/70 p-3 text-sm text-charcoal/70">
          Auth needs Supabase env vars. Structure is ready — see{" "}
          <code className="text-champagne">.env.example</code>.
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor="fullName">Your name</Label>
        <Input id="fullName" autoComplete="name" {...register("fullName")} />
        {errors.fullName && (
          <p className="text-sm text-destructive">{errors.fullName.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...register("email")} />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className="text-sm text-destructive">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-champagne text-white hover:bg-champagne/90"
      >
        {loading ? "Creating account…" : "Create account"}
      </Button>
      <p className="text-center text-sm text-charcoal/70">
        Already have an account?{" "}
        <Link href="/login" className="text-champagne hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
