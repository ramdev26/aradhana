"use client";

import { usePathname } from "next/navigation";
import { WIZARD_STEPS } from "./steps";
import { cn } from "@/lib/utils";

export function WizardProgress({ weddingId }: { weddingId: string }) {
  const pathname = usePathname();
  const current =
    WIZARD_STEPS.find((s) => pathname.endsWith(`/${s.slug}`))?.id ?? 1;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-charcoal/65">
        <span>
          Step {current} of {WIZARD_STEPS.length}
        </span>
        <span className="font-heading text-base text-charcoal">
          {WIZARD_STEPS[current - 1]?.title}
        </span>
      </div>
      <div className="flex gap-1.5">
        {WIZARD_STEPS.map((step) => (
          <div
            key={step.id}
            title={step.title}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              step.id <= current ? "bg-champagne" : "bg-beige",
            )}
            data-wedding={weddingId}
          />
        ))}
      </div>
    </div>
  );
}
