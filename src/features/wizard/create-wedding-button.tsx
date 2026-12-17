"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { cn } from "@/lib/utils";

export function CreateWeddingButton({
  templateSlug,
  className,
}: {
  templateSlug?: string;
  className?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function create() {
    if (!isSupabaseConfigured()) {
      toast.error("Connect Supabase to create a wedding project.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/weddings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateSlug }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Could not create wedding");
        return;
      }
      router.push(`/wizard/${data.id}`);
    } catch {
      toast.error("Could not create wedding");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      onClick={create}
      disabled={loading}
      className={cn(
        "bg-champagne text-white hover:bg-champagne/90",
        className,
      )}
    >
      {loading ? "Creating…" : "Create invitation"}
    </Button>
  );
}
