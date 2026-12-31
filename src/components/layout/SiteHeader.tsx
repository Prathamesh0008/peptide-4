"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { siteConfig } from "@/config/site";
import { formatInr } from "@/lib/money";
import { CartDrawer } from "./CartDrawer";

/* Two-tier dark glass header matching propeptide.in */
export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, subtotalPaise, setCartOpen, user } = useStore();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;

  return (
    <>
      <header className="glass-nav sticky top-0 z-50">
        {/* Tier 1: Left utility icons | Centered wordmark | Right account/cart */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 border-b border-line px-4 sm:px-6 lg:grid lg:grid-cols-3 lg:gap-4 lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              onClick={() => setOpenAtPath((c) => (c === pathname ? null : pathname))}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-charcoal lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Link href="/search" aria-label="Search catalogue" className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-charcoal hover:border-cobalt">
              <Search className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart: ${itemCount} items`}
              className="hidden h-10 items-center gap-2 rounded-lg bg-cobalt px-4 text-xs font-semibold text-white hover:bg-cobalt-dark sm:inline-flex"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{itemCount}</span>
              <span className="border-l border-white/30 pl-2 tabular-nums">{formatInr(subtotalPaise)}</span>
            </button>
          </div>

          <Link href="/" className="min-w-0 truncate text-center whitespace-nowrap">
            <span className="font-serif text-base font-bold tracking-widest text-charcoal sm:text-2xl">
              {siteConfig.wordmark}
            </span>
          </Link>

          <div className="flex items-center justify-end gap-2">
            <Link href={user ? "/account" : "/account/login"} className="hidden h-10 items-center gap-2 rounded-lg border border-line px-4 text-xs font-semibold text-charcoal hover:border-cobalt sm:inline-flex">
              <User className="h-4 w-4" />
              <span>{user ? "Account" : "Sign in"}</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart (${itemCount})`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-cobalt px-4 text-xs font-semibold text-white sm:hidden"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="tabular-nums">{itemCount}</span>
            </button>
          </div>
        </div>

        {/* Tier 2: Centered horizontal navigation row */}
        <nav aria-label="Primary" className="hidden h-12 items-center justify-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-base font-medium transition-colors ${
                pathname === item.href ? "text-cobalt" : "text-muted hover:text-charcoal"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {mobileOpen ? (
          <nav aria-label="Mobile" className="absolute inset-x-0 top-full z-50 border-b border-line bg-surface p-6 shadow-2xl lg:hidden">
            <ul className="divide-y divide-line">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-charcoal hover:text-cobalt">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li><Link href="/account" onClick={() => setOpenAtPath(null)} className="block py-4 text-base text-muted">Account</Link></li>
              <li><Link href="/track-order" onClick={() => setOpenAtPath(null)} className="block py-4 text-base text-muted">Track Order</Link></li>
            </ul>
          </nav>
        ) : null}
      </header>
      <CartDrawer />
    </>
  );
}
