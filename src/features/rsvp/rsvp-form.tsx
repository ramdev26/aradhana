"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { rsvpSchema, type RsvpValues } from "@/lib/validations/wedding";

export function RsvpForm({
  weddingId,
  askGuestCount,
  askPhone,
  askMessage,
}: {
  weddingId: string;
  askGuestCount: boolean;
  askPhone: boolean;
  askMessage: boolean;
}) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RsvpValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: { status: "accepted", guest_count: 1 },
  });

  async function onSubmit(values: RsvpValues) {
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, wedding_id: weddingId }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Could not send RSVP");
        return;
      }
      setDone(true);
      toast.success("Thank you for your response");
    } catch {
      toast.error("Could not send RSVP");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md text-center">
        <p className="font-heading text-2xl">Thank you</p>
        <p className="mt-2 text-sm opacity-75">
          Your RSVP has been received with love.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-md space-y-4 text-left"
    >
      <div className="text-center">
        <p className="text-sm tracking-[0.2em] uppercase opacity-60">RSVP</p>
        <h2 className="mt-2 font-heading text-3xl">Will you join us?</h2>
      </div>
      <div className="space-y-2">
        <Label htmlFor="guest_name">Your name</Label>
        <Input id="guest_name" {...register("guest_name")} />
        {errors.guest_name && (
          <p className="text-sm text-destructive">{errors.guest_name.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label>Response</Label>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex cursor-pointer items-center gap-2 border border-beige px-3 py-2 text-sm">
            <input type="radio" value="accepted" {...register("status")} />
            Happily Accepts
          </label>
          <label className="flex cursor-pointer items-center gap-2 border border-beige px-3 py-2 text-sm">
            <input type="radio" value="declined" {...register("status")} />
            Regretfully Declines
          </label>
        </div>
      </div>
      {askGuestCount && (
        <div className="space-y-2">
          <Label htmlFor="guest_count">Number of guests</Label>
          <Input
            id="guest_count"
            type="number"
            min={1}
            max={20}
            {...register("guest_count", { valueAsNumber: true })}
          />
        </div>
      )}
      {askPhone && (
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register("phone")} />
        </div>
      )}
      {askMessage && (
        <div className="space-y-2">
          <Label htmlFor="message">Message (optional)</Label>
          <Textarea id="message" rows={3} {...register("message")} />
        </div>
      )}
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-champagne text-white hover:bg-champagne/90"
      >
        {loading ? "Sending…" : "Send RSVP"}
      </Button>
    </form>
  );
}
