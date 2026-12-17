"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-beige border-y border-beige">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              <span className="font-heading text-xl text-charcoal">{item.q}</span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-champagne transition-transform",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            <div
              className={cn(
                "overflow-hidden text-charcoal/70 transition-all",
                isOpen ? "max-h-48 pb-5" : "max-h-0",
              )}
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
