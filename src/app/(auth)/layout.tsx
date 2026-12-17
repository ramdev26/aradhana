import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-stationery">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <Link
          href="/"
          className="mb-8 text-center font-heading text-4xl font-semibold text-charcoal"
        >
          {siteConfig.name}
        </Link>
        {children}
      </div>
    </div>
  );
}
