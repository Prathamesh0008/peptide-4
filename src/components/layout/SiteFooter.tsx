import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-charcoal text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-bold tracking-[0.12em]">{siteConfig.wordmark}</p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/70">{siteConfig.demoDisclaimer}</p>
            <p className="mt-3 text-xs text-white/60">{siteConfig.contact.emailValue} · {siteConfig.contact.city}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-8">
            {siteConfig.footerColumns.map((c) => (
              <div key={c.heading}>
                <h2 className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-bg">{c.heading}</h2>
                <ul className="mt-3 space-y-2 text-xs">
                  {c.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-white/75 hover:text-white">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 text-[11px] text-white/60">
          <span>{siteConfig.legalLabel} · Port 3003</span>
          <div className="flex gap-4">
            <Link href="/account" className="hover:text-white">Account</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
