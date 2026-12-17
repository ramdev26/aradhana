import Link from "next/link";
import { siteConfig } from "@/config/site";
import { WizardProgress } from "@/features/wizard/wizard-progress";

export default async function WizardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-full bg-stationery">
      <header className="border-b border-beige bg-ivory/95">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <Link
            href="/dashboard"
            className="font-heading text-xl font-semibold text-charcoal"
          >
            {siteConfig.name}
          </Link>
          <Link
            href="/dashboard"
            className="text-sm text-charcoal/65 hover:text-champagne"
          >
            Save & exit
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <WizardProgress weddingId={id} />
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
