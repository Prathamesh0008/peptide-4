"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Download, Minus, Plus } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr, getTierForQty } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

export function ProductDetailView({ product, related }: { product: ProductRecord; related: ProductRecord[] }) {
  const { addItem } = useStore();
  const initial = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0]!;
  const [selectedId, setSelectedId] = useState(initial.id);
  const [qty, setQty] = useState(1);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const variant = product.variants.find((v) => v.id === selectedId) ?? initial;
  const oos = variant.stockQty === 0;
  const tier = getTierForQty(qty);
  const lineSub = variant.pricePaise * qty;
  const lineTotal = lineSub - Math.round((lineSub * tier.discountPercent) / 100);

  async function notifyRestock(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "restock", email, variantId: variant.id, subject: `Restock ${variant.sku}` }),
    });
    const d = await res.json();
    setMsg(res.ok ? d.message : d.error || "Error");
    if (res.ok) setEmail("");
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-square overflow-hidden rounded border border-line bg-panel">
            <Image src={product.imageUrl} alt={product.name} fill priority sizes="480px" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-bold text-cobalt">{product.shortCode} · {product.categoryName}</p>
          <h1 className="mt-1 text-2xl font-bold text-charcoal">{product.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{product.description}</p>

          <div className="mt-6 rounded border border-line bg-panel p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-2xl font-bold tabular-nums text-charcoal">{formatInr(variant.pricePaise)}</span>
              <span className={`rounded px-2 py-0.5 font-mono text-xs font-bold uppercase ${oos ? "bg-red-950/70 text-red-300" : variant.stockQty <= variant.lowStockThreshold ? "bg-amber-bg text-amber-ink" : "bg-cobalt/20 text-cobalt"}`}>
                {oos ? "Sold out" : `${variant.stockQty} in stock`}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button key={v.id} type="button" aria-pressed={v.id === variant.id} onClick={() => { setSelectedId(v.id); setQty(1); setMsg(null); }} className={`rounded border px-4 py-2 text-xs font-semibold ${v.id === variant.id ? "border-cobalt bg-cobalt text-white" : v.stockQty === 0 ? "border-line bg-panel text-muted line-through" : "border-line bg-surface text-charcoal"}`}>
                  {v.label} · {v.stockQty === 0 ? "OOS" : formatInr(v.pricePaise)}
                </button>
              ))}
            </div>
            {oos ? (
              <form onSubmit={notifyRestock} className="mt-4 rounded border border-amber-ink/30 bg-amber-bg/40 p-4">
                <p className="text-xs font-bold text-amber-ink">Sold out — purchase disabled. Log a restock alert:</p>
                <div className="mt-2 flex gap-2">
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ops@example.com" className="flex-1 rounded border border-line bg-panel px-4 py-2 text-base" />
                  <button type="submit" className="rounded bg-cobalt px-4 py-2 text-xs font-semibold text-white hover:bg-cobalt-dark">Notify me</button>
                </div>
                {msg ? <p role="status" className="mt-2 text-xs text-cobalt">{msg}</p> : null}
              </form>
            ) : (
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="inline-flex items-center rounded border border-line bg-surface">
                  <button type="button" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Decrease qty" className="p-2"><Minus className="h-4 w-4" /></button>
                  <span className="min-w-[2.4rem] text-center text-base font-bold tabular-nums">{qty}</span>
                  <button type="button" onClick={() => setQty((n) => Math.min(variant.stockQty, n + 1))} aria-label="Increase qty" className="p-2"><Plus className="h-4 w-4" /></button>
                </div>
                <button type="button" onClick={() => addItem({ variantId: variant.id, productId: product.id, productSlug: product.slug, productName: product.name, variantLabel: variant.label, sku: variant.sku, imageUrl: product.imageUrl, unitPricePaise: variant.pricePaise }, qty, true)} className="flex-1 rounded bg-cobalt px-6 py-2 text-base font-bold text-white hover:bg-cobalt-dark">
                  Add {qty} · {formatInr(lineTotal)}
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded border border-line bg-panel p-4 text-xs">
            <span>Batch doc: <strong className="font-mono">{product.document?.batchCode || "None attached"}</strong></span>
            {product.document?.status === "available" ? (
              <a href={`/api/documents/${product.document.id}/pdf`} className="inline-flex items-center gap-2 rounded bg-cobalt px-4 py-2 font-semibold text-white hover:bg-cobalt-dark">
                <Download className="h-3.5 w-3.5" /> Sample PDF
              </a>
            ) : (
              <Link href="/documents" className="font-semibold text-cobalt underline">Request missing PDF</Link>
            )}
          </div>
        </div>
      </div>

      <section className="border-t border-line pt-8">
        <h2 className="text-base font-bold text-charcoal">More SKUs in Benchstock</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <Link key={r.id} href={`/products/${r.slug}`} className="rounded border border-line bg-panel p-4 hover:border-cobalt">
              <p className="font-mono text-xs font-bold text-cobalt">{r.shortCode}</p>
              <p className="mt-0.5 text-base font-semibold text-charcoal">{r.name}</p>
              <p className="mt-1 text-xs font-bold tabular-nums text-muted">From {formatInr(r.minPricePaise)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
