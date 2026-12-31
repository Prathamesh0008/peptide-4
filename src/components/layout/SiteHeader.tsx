"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Hexagon, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { siteConfig } from "@/config/site";
import { CartDrawer } from "./CartDrawer";

/* Two-tier dark glass header matching propeptide.in with periwinkle blue navigation row */
export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, setCartOpen, user } = useStore();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;

  return (
    <>
      <header className="glass-nav sticky top-0 z-50">
        {/* Tier 1: Left minimal icon cluster | Centered logo mark + wordmark | Right cart counter */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 border-b border-line px-4 sm:px-6 lg:grid lg:grid-cols-3 lg:gap-4 lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              onClick={() => setOpenAtPath((c) => (c === pathname ? null : pathname))}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-charcoal lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Link href="/search" aria-label="Search catalogue" className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-white/10 hover:text-cobalt">
              <Search className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart: ${itemCount} items`}
              className="hidden h-8 w-8 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-white/10 hover:text-cobalt sm:flex"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link href={user ? "/account" : "/account/login"} aria-label={user ? "Account" : "Sign in"} className="hidden h-8 w-8 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-white/10 hover:text-cobalt sm:flex">
              <User className="h-4 w-4" />
            </Link>
          </div>

          <Link href="/" className="flex min-w-0 items-center justify-center gap-2 whitespace-nowrap">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-cobalt text-surface shadow-sm">
              <Hexagon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="truncate font-serif text-base font-bold tracking-wide text-charcoal sm:text-2xl">
              {siteConfig.wordmark}
            </span>
          </Link>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart (${itemCount})`}
              className="glass-pill inline-flex h-8 items-center gap-2 rounded-full px-4 text-xs font-semibold text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <ShoppingBag className="h-4 w-4 text-cobalt" aria-hidden="true" />
              <span className="tabular-nums">{itemCount}</span>
            </button>
          </div>
        </div>

        {/* Tier 2: Centered periwinkle-blue horizontal nav matching propeptide.in */}
        <nav aria-label="Primary" className="hidden h-12 items-center justify-center gap-8 lg:flex">
          <Link
            href="/"
            className={`text-xs font-semibold transition-colors ${
              pathname === "/" ? "text-white underline decoration-cobalt underline-offset-8" : "text-cobalt hover:text-white"
            }`}
          >
            Home
          </Link>
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-semibold transition-colors ${
                  active ? "text-white underline decoration-cobalt underline-offset-8" : "text-cobalt hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {mobileOpen ? (
          <nav aria-label="Mobile" className="absolute inset-x-0 top-full z-50 border-b border-line bg-surface p-6 shadow-2xl lg:hidden">
            <ul className="divide-y divide-line">
              <li>
                <Link href="/" onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-charcoal hover:text-cobalt">
                  Home
                </Link>
              </li>
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-4 text-base font-medium text-cobalt hover:text-white">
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
