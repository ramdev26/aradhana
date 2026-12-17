import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-beige bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-2xl font-semibold">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-sm text-ivory/75">
            Beautiful digital wedding invitations for Sri Lankan celebrations —
            simple to create, lovely to share.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium tracking-wide text-champagne uppercase">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-champagne">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium tracking-wide text-champagne uppercase">
            Account
          </p>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            <li>
              <Link href="/login" className="hover:text-champagne">
                Login
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-champagne">
                Create invitation
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-champagne">
                Dashboard
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-ivory/55">
        © {siteConfig.name}. Made for Sri Lanka · LKR · Asia/Colombo
      </div>
    </footer>
  );
}
