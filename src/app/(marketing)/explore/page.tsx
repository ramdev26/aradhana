import type { Metadata } from "next";
import Link from "next/link";
import { TemplateCard } from "@/components/marketing/template-card";
import {
  TEMPLATE_CATEGORIES,
  TEMPLATE_DEFINITIONS,
} from "@/config/templates";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Explore Designs",
  description: "Browse Aradhana wedding invitation templates.",
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; preview?: string }>;
}) {
  const params = await searchParams;
  const category = params.category;
  const templates = category
    ? TEMPLATE_DEFINITIONS.filter((t) => t.category === category)
    : TEMPLATE_DEFINITIONS;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="font-heading text-4xl font-semibold text-charcoal sm:text-5xl">
          Aradhana
        </p>
        <h1 className="mt-3 font-heading text-3xl text-charcoal/90">
          Explore designs
        </h1>
        <p className="mt-3 text-charcoal/70">
          Choose a template that feels like your celebration. You can customise
          colours and details in the guided wizard.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/explore"
          className={cn(
            buttonVariants({ size: "sm", variant: category ? "outline" : "default" }),
            !category && "bg-champagne text-white hover:bg-champagne/90",
          )}
        >
          All
        </Link>
        {TEMPLATE_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/explore?category=${encodeURIComponent(cat)}`}
            className={cn(
              buttonVariants({
                size: "sm",
                variant: category === cat ? "default" : "outline",
              }),
              category === cat && "bg-champagne text-white hover:bg-champagne/90",
            )}
          >
            {cat}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <TemplateCard
            key={template.slug}
            template={template}
            href={`/register?template=${template.slug}`}
          />
        ))}
      </div>

      {templates.length === 0 && (
        <p className="mt-12 text-center text-charcoal/60">
          No templates in this category yet.
        </p>
      )}
    </div>
  );
}
