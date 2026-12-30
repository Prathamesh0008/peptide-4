"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { siteConfig } from "@/config/site";
import { formatInr } from "@/lib/money";
import { CartDrawer } from "./CartDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, subtotalPaise, setCartOpen, user } = useStore();
  const [searchText, setSearchText] = useState("");
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-4 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded bg-cobalt text-xs font-extrabold text-white">B</span>
            <span className="text-sm font-bold tracking-[0.08em] text-charcoal">{siteConfig.wordmark}</span>
          </Link>

          {/* Search-led compact command bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const q = searchText.trim();
              router.push(q ? `/?q=${encodeURIComponent(q)}` : "/");
            }}
            className="hidden flex-1 max-w-md md:flex"
          >
            <label htmlFor="hdr-search" className="sr-only">Search SKU or product</label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                id="hdr-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Jump to SKU, name or batch…"
                className="w-full rounded-l border border-line bg-surface py-1.5 pl-8 pr-2 text-xs text-charcoal"
              />
            </div>
            <button type="submit" className="rounded-r bg-charcoal px-3 text-xs font-semibold text-white hover:bg-cobalt">Go</button>
          </form>

          <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex ml-auto">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-semibold transition-colors ${pathname === item.href ? "text-cobalt" : "text-muted hover:text-charcoal"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Link href={user ? "/account" : "/account/login"} className="hidden h-9 items-center gap-1 rounded border border-line px-2.5 text-xs font-medium text-charcoal hover:border-cobalt sm:inline-flex">
              <User className="h-3.5 w-3.5" />
              <span>{user ? "Account" : "Sign in"}</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart: ${itemCount} items`}
              className="inline-flex h-9 items-center gap-2 rounded bg-cobalt px-3 text-xs font-bold text-white hover:bg-cobalt-dark"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">{itemCount}</span>
              <span className="hidden border-l border-white/30 pl-2 tabular-nums sm:inline">
                {formatInr(subtotalPaise)}
              </span>
            </button>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              onClick={() => setOpenAtPath((c) => (c === pathname ? null : pathname))}
              className="flex h-9 w-9 items-center justify-center rounded border border-line text-charcoal lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav aria-label="Mobile" className="border-t border-line bg-white px-4 py-3 lg:hidden">
            <ul className="space-y-2 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-1.5 font-medium text-charcoal hover:text-cobalt">{item.label}</Link>
                </li>
              ))}
              <li><Link href="/account" onClick={() => setOpenAtPath(null)} className="block py-1.5 text-muted">Account</Link></li>
              <li><Link href="/track-order" onClick={() => setOpenAtPath(null)} className="block py-1.5 text-muted">Track Order</Link></li>
            </ul>
          </nav>
        ) : null}
      </header>
      <CartDrawer />
    </>
  );
}
