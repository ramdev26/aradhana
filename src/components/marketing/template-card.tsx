import Link from "next/link";
import type { TemplateDefinition } from "@/config/templates";
import { cn } from "@/lib/utils";

const themeStyles: Record<string, string> = {
  "classic-ivory-gold":
    "from-[#FAF8F3] via-[#F3E8D4] to-[#C6A66B]/30 text-charcoal",
  "floral-garden":
    "from-[#F7F3EC] via-[#E8F0E4] to-[#87947B]/25 text-charcoal",
  "minimalist-modern": "from-white via-[#F7F7F5] to-[#EDE5D9] text-charcoal",
  "luxury-black-gold": "from-[#292725] via-[#3A3632] to-[#C6A66B]/40 text-ivory",
  "sage-green-elegance":
    "from-[#F4F6F1] via-[#E4EADF] to-[#87947B]/30 text-charcoal",
  "traditional-sri-lankan":
    "from-[#FAF8F3] via-[#F0E0C8] to-[#8B3A3A]/20 text-charcoal",
};

export function TemplateCard({
  template,
  href,
}: {
  template: TemplateDefinition;
  href?: string;
}) {
  const to = href ?? `/explore?preview=${template.slug}`;

  return (
    <Link
      href={to}
      className="group block overflow-hidden border border-beige bg-white transition hover:border-champagne/50"
    >
      <div
        className={cn(
          "relative flex aspect-[4/5] flex-col items-center justify-center bg-gradient-to-b p-6 text-center",
          themeStyles[template.theme] ?? themeStyles["classic-ivory-gold"],
        )}
      >
        <p className="font-heading text-sm tracking-[0.2em] uppercase opacity-70">
          Wedding Invitation
        </p>
        <p className="mt-4 font-heading text-3xl font-medium">Together</p>
        <div className="my-4 h-px w-16 bg-current opacity-40" />
        <p className="font-heading text-lg opacity-80">Kasun & Amaya</p>
        {template.isPremium && (
          <span className="absolute top-3 right-3 bg-champagne px-2 py-0.5 text-[10px] font-medium tracking-wide text-white uppercase">
            Premium
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-heading text-xl text-charcoal group-hover:text-champagne">
          {template.name}
        </h3>
        <p className="mt-1 text-sm text-charcoal/65">{template.category}</p>
      </div>
    </Link>
  );
}
