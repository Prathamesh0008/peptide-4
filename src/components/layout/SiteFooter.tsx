import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface text-charcoal">
      <div className="ambient-royal pointer-events-none absolute -bottom-24 right-8 h-80 w-80 rounded-full opacity-35" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="font-serif text-2xl font-bold tracking-widest">{siteConfig.wordmark}</p>
            <p className="max-w-xs text-base text-muted">{siteConfig.demoDisclaimer}</p>
            <p className="text-xs text-muted">{siteConfig.contact.emailValue} · {siteConfig.contact.city}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {siteConfig.footerColumns.map((c) => (
              <div key={c.heading} className="space-y-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-ink">{c.heading}</h2>
                <ul className="space-y-2 text-base">
                  {c.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-muted hover:text-charcoal">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-8 text-xs text-muted">
          <span>{siteConfig.legalLabel} · Port 3003</span>
          <div className="flex gap-6">
            <Link href="/account" className="hover:text-charcoal">Account</Link>
            <Link href="/admin" className="hover:text-charcoal">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
