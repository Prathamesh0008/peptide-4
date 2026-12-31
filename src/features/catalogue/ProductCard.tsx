"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

/* Dark frosted-glass product card with dot status pill, horizontal stock progress bar & full-width blue Add to cart CTA matching propeptide.in */
export function ProductCard({ product }: { product: ProductRecord }) {
  const { addItem } = useStore();
  const initial = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  const [selectedId, setSelectedId] = useState(initial?.id ?? "");
  const active = product.variants.find((v) => v.id === selectedId) ?? initial;
  if (!active) return null;

  const oos = active.stockQty === 0;
  const low = active.stockQty > 0 && active.stockQty <= active.lowStockThreshold;
  const stockPct = oos ? 0 : low ? Math.max(12, Math.min(45, active.stockQty * 10)) : Math.min(100, Math.max(55, active.stockQty * 3));

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-xl transition-all hover:border-cobalt/70">
      <Link href={`/products/${product.slug}`} className="relative aspect-square w-full overflow-hidden bg-black">
        <Image
          src={`${product.imageUrl}?v=3`}
          unoptimized
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c101a] to-transparent" aria-hidden="true" />
        <span
          className={`glass-pill absolute left-2 top-2 inline-flex items-center gap-2 rounded-full px-2 py-1 font-mono text-xs font-semibold ${
            oos ? "border-red-400/40 text-red-300" : low ? "border-amber-400/40 text-amber-300" : "border-emerald-400/40 text-emerald-300"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${oos ? "bg-red-400" : low ? "bg-amber-400" : "bg-emerald-400"}`} aria-hidden="true" />
          {oos ? "Sold out" : low ? "Low stock" : "In stock"}
        </span>
        {product.document?.status === "available" ? (
          <span className="glass-pill absolute right-2 top-2 rounded-full border-emerald-400/40 px-2 py-1 font-mono text-xs font-semibold text-emerald-300">
            PDF
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col items-center gap-2 p-4 text-center">
        <h3 className="font-sans text-base font-bold text-charcoal">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-cobalt">
            {product.name}
          </Link>
        </h3>

        <div className="flex flex-wrap justify-center gap-1">
          {product.variants.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === active.id}
              onClick={() => setSelectedId(v.id)}
              className={`rounded border px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                v.id === active.id
                  ? "border-cobalt bg-cobalt/20 text-white"
                  : v.stockQty === 0
                    ? "border-line bg-transparent text-muted line-through opacity-55"
                    : "border-line bg-white/[0.03] text-muted hover:border-cobalt/60 hover:text-charcoal"
              }`}
            >
              {v.label.replace(/ pack$/i, "")}
            </button>
          ))}
        </div>

        <p className="font-sans text-base font-bold tabular-nums text-white">
          {formatInr(active.pricePaise)}
        </p>

        <div className="mt-auto w-full space-y-2 pt-2">
          <div className="space-y-1 text-left">
            <p className="font-mono text-xs text-charcoal/80">
              {oos ? "Unavailable — alert below" : low ? `Low stock · ${active.stockQty} left` : `${active.stockQty} units in stock`}
            </p>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  oos ? "bg-red-500" : low ? "bg-amber-400" : "bg-emerald-400"
                }`}
                style={{ width: `${stockPct}%` }}
              />
            </div>
          </div>

          {oos ? (
            <Link
              href={`/products/${product.slug}`}
              className="flex h-10 w-full items-center justify-center rounded-md border border-amber-400/40 bg-amber-950/60 text-xs font-semibold text-amber-300 hover:border-amber-300"
            >
              Notify restock
            </Link>
          ) : (
            <button
              type="button"
              onClick={() =>
                addItem(
                  {
                    variantId: active.id,
                    productId: product.id,
                    productSlug: product.slug,
                    productName: product.name,
                    variantLabel: active.label,
                    sku: active.sku,
                    imageUrl: product.imageUrl,
                    unitPricePaise: active.pricePaise,
                  },
                  1,
                  true
                )
              }
              className="flex h-10 w-full items-center justify-center rounded-md bg-cobalt text-xs font-semibold text-white transition-colors hover:bg-cobalt-dark"
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
