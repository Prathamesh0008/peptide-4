"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { addItem } = useStore();
  const initial = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  const [selectedId, setSelectedId] = useState(initial?.id ?? "");
  const active = product.variants.find((v) => v.id === selectedId) ?? initial;
  if (!active) return null;
  const oos = active.stockQty === 0;
  const low = active.stockQty > 0 && active.stockQty <= active.lowStockThreshold;

  return (
    <article className="flex h-full flex-col rounded border border-line bg-white hover:border-cobalt transition-colors">
      <Link href={`/products/${product.slug}`} className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-panel">
        <Image src={product.imageUrl} alt={product.name} fill sizes="320px" className="object-cover" />
        <span className={`absolute left-2 top-2 rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${oos ? "bg-red-100 text-red-800" : low ? "bg-amber-bg text-amber-ink" : "bg-cobalt text-white"}`}>
          {oos ? "Sold out" : low ? `Low · ${active.stockQty}` : `In stock · ${active.stockQty}`}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[11px] font-bold text-cobalt">{product.shortCode} · {product.categoryName}</p>
        <h3 className="mt-1 text-base font-bold text-charcoal">
          <Link href={`/products/${product.slug}`} className="hover:text-cobalt">{product.name}</Link>
        </h3>
        <div className="mt-3 flex flex-wrap gap-1">
          {product.variants.map((v) => (
            <button key={v.id} type="button" aria-pressed={v.id === active.id} onClick={() => setSelectedId(v.id)} className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${v.id === active.id ? "border-cobalt bg-cobalt text-white" : v.stockQty === 0 ? "border-line bg-panel text-muted line-through" : "border-line bg-surface text-charcoal"}`}>
              {v.label}
            </button>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold tabular-nums text-charcoal">{formatInr(active.pricePaise)}</span>
          {oos ? (
            <Link href={`/products/${product.slug}`} className="text-xs font-semibold text-amber-ink underline">Restock alert</Link>
          ) : (
            <button type="button" onClick={() => addItem({ variantId: active.id, productId: product.id, productSlug: product.slug, productName: product.name, variantLabel: active.label, sku: active.sku, imageUrl: product.imageUrl, unitPricePaise: active.pricePaise }, 1, true)} className="rounded bg-cobalt px-3 py-1.5 text-xs font-semibold text-white hover:bg-cobalt-dark">Add</button>
          )}
        </div>
      </div>
    </article>
  );
}
