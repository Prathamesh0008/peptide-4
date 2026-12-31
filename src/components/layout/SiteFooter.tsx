import Link from "next/link";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "./NewsletterForm";

/* 4-column obsidian glass footer with SHOP, SUPPORT, LEGAL & Stay up to date matching propeptide.in */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface text-charcoal">
      <div className="ambient-violet pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full opacity-35" aria-hidden="true" />
      <div className="ambient-royal pointer-events-none absolute -bottom-24 right-8 h-80 w-80 rounded-full opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.footerColumns.map((c) => (
            <div key={c.heading} className="space-y-4">
              <h2 className="font-serif text-base font-bold uppercase tracking-widest text-charcoal">
                {c.heading}
              </h2>
              <ul className="space-y-2 text-xs">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-cobalt transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-charcoal">Stay up to date</h2>
            <p className="text-xs text-muted">
              Receive batch release notes, restock alerts, and pack availability updates.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-xs text-muted">
          <span>{siteConfig.legalLabel} · INR (₹)</span>
          <div className="flex flex-wrap gap-6">
            <Link href="/account" className="hover:text-charcoal">Account</Link>
            <Link href="/admin" className="hover:text-charcoal">Admin</Link>
            <Link href="/research-use" className="hover:text-charcoal">Research-use notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
