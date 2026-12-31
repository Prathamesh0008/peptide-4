"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";

export function CartDrawer() {
  const { items, itemCount, subtotalPaise, cartOpen, setCartOpen, updateQty, removeItem } = useStore();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!cartOpen) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [cartOpen, setCartOpen]);
  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="flex-1" onClick={() => setCartOpen(false)} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-label="Cart drawer" className="flex h-full w-full max-w-md flex-col border-l border-line bg-panel shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-surface px-6 py-4 text-charcoal">
          <div>
            <h2 className="text-base font-bold uppercase tracking-wider">Cart ({itemCount} units)</h2>
            <p className="font-mono text-xs text-amber-ink">SAMPLE CATALOGUE · INR</p>
          </div>
          <button ref={closeRef} type="button" onClick={() => setCartOpen(false)} aria-label="Close cart drawer" className="p-2 hover:text-amber-ink"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-charcoal">Cart is empty</p>
              <p className="mt-1 text-xs text-muted">Use any row or card in the workbench to add SKUs.</p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4 py-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded border border-line bg-panel">
                    <Image src={item.imageUrl} alt={item.productName} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/products/${item.productSlug}`} onClick={() => setCartOpen(false)} className="truncate text-base font-semibold text-charcoal hover:text-cobalt">{item.productName}</Link>
                      <button type="button" onClick={() => removeItem(item.variantId)} aria-label={`Remove ${item.sku}`} className="text-muted hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <p className="font-mono text-xs text-muted">{item.sku} · {item.variantLabel}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-line bg-surface">
                        <button type="button" onClick={() => updateQty(item.variantId, item.qty - 1)} aria-label="Decrease qty" className="p-1 hover:bg-panel"><Minus className="h-3 w-3" /></button>
                        <span className="min-w-[1.8rem] text-center text-xs font-bold tabular-nums">{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.variantId, item.qty + 1)} aria-label="Increase qty" className="p-1 hover:bg-panel"><Plus className="h-3 w-3" /></button>
                      </div>
                      <span className="text-base font-bold tabular-nums text-charcoal">{formatInr(item.unitPricePaise * item.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 ? (
          <div className="border-t border-line bg-surface p-4">
            <div className="flex items-center justify-between text-base">
              <span className="text-muted">Subtotal (pre-discount)</span>
              <span className="text-base font-bold tabular-nums text-charcoal">{formatInr(subtotalPaise)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link href="/cart" onClick={() => setCartOpen(false)} className="rounded border border-line bg-panel py-2 text-center text-xs font-semibold text-charcoal hover:border-charcoal">Open cart</Link>
              <Link href="/checkout" onClick={() => setCartOpen(false)} className="rounded bg-cobalt py-2 text-center text-xs font-semibold text-white hover:bg-cobalt-dark">Checkout</Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
