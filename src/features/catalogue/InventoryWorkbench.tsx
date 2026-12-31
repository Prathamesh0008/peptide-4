"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Eye, LayoutGrid, List, Minus, Plus, Search, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { MOTION, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";
import { formatInr } from "@/lib/money";
import type { CategoryRecord, ProductRecord } from "@/server/queries";

export function InventoryWorkbench({
  products,
  categories,
  initialCategory = "",
}: {
  products: ProductRecord[];
  categories: CategoryRecord[];
  initialCategory?: string;
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const { addItem } = useStore();
  const prefersReduced = usePrefersReducedMotion();

  const [view, setView] = useState<"grid" | "list">("list");
  const [query, setQuery] = useState(sp.get("q") ?? "");
  const [catSlug, setCatSlug] = useState(initialCategory || sp.get("category") || "");
  const [stockFilter, setStockFilter] = useState<"all" | "in_stock" | "low_stock">(
    sp.get("inStock") === "true" ? "in_stock" : "all"
  );
  const [sort, setSort] = useState<"featured" | "price_asc" | "price_desc" | "stock_desc">("featured");

  // Track chosen variant & qty per product cleanly inside workbench
  const [variantChoice, setVariantChoice] = useState<Record<string, string>>({});
  const [qtyChoice, setQtyChoice] = useState<Record<string, number>>({});
  const [flashedId, setFlashedId] = useState<string | null>(null);

  // Quick view modal + exact keyboard focus restoration
  const [quickProduct, setQuickProduct] = useState<ProductRecord | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeQuickRef = useRef<HTMLButtonElement | null>(null);

  // Inline restock state
  const [restockEmails, setRestockEmails] = useState<Record<string, string>>({});
  const [restockMsg, setRestockMsg] = useState<Record<string, string>>({});

  const listRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = products.filter((p) => {
      if (catSlug && p.categorySlug !== catSlug) return false;
      if (stockFilter === "in_stock" && !p.inStock) return false;
      if (
        stockFilter === "low_stock" &&
        !p.variants.some((v) => v.stockQty > 0 && v.stockQty <= v.lowStockThreshold)
      )
        return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortCode.toLowerCase().includes(q) ||
        (p.batchCode ?? "").toLowerCase().includes(q) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(q))
      );
    });
    arr = [...arr];
    if (sort === "price_asc") arr.sort((a, b) => a.minPricePaise - b.minPricePaise);
    else if (sort === "price_desc") arr.sort((a, b) => b.minPricePaise - a.minPricePaise);
    else if (sort === "stock_desc") arr.sort((a, b) => b.totalStock - a.totalStock);
    return arr;
  }, [products, catSlug, stockFilter, query, sort]);

  // Signature GSAP list reordering/filter reveal
  useGSAP(
    () => {
      if (prefersReduced || !listRef.current) return;
      const rows = listRef.current.querySelectorAll("[data-wb-item]");
      if (rows.length === 0) return;
      gsap.fromTo(
        rows,
        { opacity: 0.4, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: 0.025,
          ease: MOTION.easeOut,
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: listRef, dependencies: [view, sort, stockFilter, catSlug, prefersReduced] }
  );

  // Quick View focus & Escape management
  useEffect(() => {
    if (!quickProduct) return;
    closeQuickRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuickProduct(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickProduct]);

  function getActiveVariant(p: ProductRecord) {
    const chosenId = variantChoice[p.id];
    return (
      p.variants.find((v) => v.id === chosenId) ??
      p.variants.find((v) => v.stockQty > 0) ??
      p.variants[0]!
    );
  }

  function handleAdd(p: ProductRecord) {
    const v = getActiveVariant(p);
    if (!v || v.stockQty === 0) return;
    const qty = Math.max(1, Math.min(v.stockQty, qtyChoice[v.id] ?? 1));
    addItem(
      {
        variantId: v.id,
        productId: p.id,
        productSlug: p.slug,
        productName: p.name,
        variantLabel: v.label,
        sku: v.sku,
        imageUrl: p.imageUrl,
        unitPricePaise: v.pricePaise,
      },
      qty,
      false // keep shopper in the workbench without leaving the list!
    );
    setFlashedId(p.id);
    window.setTimeout(() => setFlashedId((cur) => (cur === p.id ? null : cur)), 1100);
  }

  async function submitRestock(e: React.FormEvent, p: ProductRecord, variantId: string, sku: string) {
    e.preventDefault();
    const email = (restockEmails[variantId] ?? "").trim();
    if (!email) return;
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "restock",
        email,
        variantId,
        subject: `Restock alert: ${p.name} (${sku})`,
      }),
    });
    const d = await res.json();
    setRestockMsg((prev) => ({ ...prev, [variantId]: res.ok ? d.message : d.error || "Error" }));
    if (res.ok) setRestockEmails((prev) => ({ ...prev, [variantId]: "" }));
  }

  return (
    <div className="space-y-4">
      {/* Compact collection shortcuts + workbench toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => { setCatSlug(""); setStockFilter("in_stock"); }}
          className={`rounded-full px-4 py-1 text-xs font-semibold transition-colors ${
            stockFilter === "in_stock" && !catSlug
              ? "bg-cobalt text-white"
              : "border border-line bg-panel text-charcoal hover:border-cobalt"
          }`}
        >
          In stock now
        </button>
        <button
          type="button"
          onClick={() => { setCatSlug(""); setStockFilter("all"); }}
          className={`rounded-full px-4 py-1 text-xs font-semibold transition-colors ${
            stockFilter === "all" && !catSlug
              ? "bg-charcoal text-surface"
              : "border border-line bg-panel text-charcoal hover:border-charcoal"
          }`}
        >
          All ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setStockFilter("low_stock")}
          className={`rounded-full px-4 py-1 text-xs font-semibold transition-colors ${
            stockFilter === "low_stock"
              ? "bg-amber-ink text-surface"
              : "border border-amber-ink/30 bg-amber-bg text-amber-ink hover:border-amber-ink"
          }`}
        >
          Low stock alerts
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setCatSlug(c.slug === catSlug ? "" : c.slug)}
            className={`rounded-full px-4 py-1 text-xs font-medium transition-colors ${
              catSlug === c.slug
                ? "bg-cobalt text-white"
                : "border border-line bg-panel text-muted hover:border-charcoal hover:text-charcoal"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2 rounded border border-line bg-panel p-4 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-5">
          <label htmlFor="wb-search" className="sr-only">Filter inventory</label>
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            id="wb-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              const url = e.target.value.trim() ? `/?q=${encodeURIComponent(e.target.value.trim())}` : "/";
              router.replace(url, { scroll: false });
            }}
            placeholder="Filter SKU, name, or lot code…"
            className="w-full rounded border border-line bg-surface py-2 pl-9 pr-4 text-base"
          />
        </div>

        <select
          aria-label="Availability filter"
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value as "all" | "in_stock" | "low_stock")}
          className="rounded border border-line bg-surface px-2 py-2 text-xs font-medium md:col-span-2"
        >
          <option value="all">All availability</option>
          <option value="in_stock">In stock only</option>
          <option value="low_stock">Low stock only</option>
        </select>

        <select
          aria-label="Sort inventory"
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="rounded border border-line bg-surface px-2 py-2 text-xs font-medium md:col-span-2"
        >
          <option value="featured">Default order</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="stock_desc">Stock: High → Low</option>
        </select>

        <div className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
          <span className="font-mono text-xs text-muted tabular-nums">
            {filtered.length} SKUs
          </span>
          <div className="inline-flex rounded border border-line bg-surface p-0.5" role="group" aria-label="Layout view">
            <button
              type="button"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold ${
                view === "list" ? "bg-cobalt text-white" : "text-muted hover:text-charcoal"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
            <button
              type="button"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold ${
                view === "grid" ? "bg-cobalt text-white" : "text-muted hover:text-charcoal"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded border border-line bg-panel p-10 text-center">
          <p className="font-semibold text-charcoal">No matching SKUs</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setCatSlug(""); setStockFilter("all"); }}
            className="mt-4 rounded bg-cobalt px-4 py-2 text-xs font-semibold text-white"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div
          ref={listRef}
          className={
            view === "grid"
              ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "divide-y divide-line rounded border border-line bg-panel"
          }
        >
          {filtered.map((p) => {
            const activeVar = getActiveVariant(p);
            const oos = activeVar.stockQty === 0;
            const low = activeVar.stockQty > 0 && activeVar.stockQty <= activeVar.lowStockThreshold;
            const qty = Math.max(1, Math.min(Math.max(1, activeVar.stockQty), qtyChoice[activeVar.id] ?? 1));
            const flashed = flashedId === p.id;

            if (view === "list") {
              return (
                <div
                  key={p.id}
                  data-wb-item
                  className={`grid min-w-0 grid-cols-1 gap-4 p-4 transition-colors duration-300 lg:grid-cols-12 lg:items-center lg:gap-4 ${
                    flashed ? "bg-cobalt/20 ring-1 ring-inset ring-cobalt" : "bg-panel hover:bg-surface/70"
                  }`}
                >
                  <div className="flex items-center gap-4 lg:col-span-4">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-line bg-panel">
                      <Image src={p.imageUrl} alt={p.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <Link href={`/products/${p.slug}`} className="block truncate text-base font-semibold text-charcoal hover:text-cobalt">
                        {p.name}
                      </Link>
                      <p className="font-mono text-xs text-muted">
                        {activeVar.sku} · {p.categoryName}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 lg:col-span-3">
                    {p.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        aria-pressed={v.id === activeVar.id}
                        onClick={() => setVariantChoice((prev) => ({ ...prev, [p.id]: v.id }))}
                        className={`rounded border px-2 py-1 text-xs font-semibold ${
                          v.id === activeVar.id
                            ? "border-cobalt bg-cobalt text-white"
                            : v.stockQty === 0
                              ? "border-line bg-panel text-muted line-through"
                              : "border-line bg-surface text-charcoal hover:border-cobalt"
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 lg:col-span-2">
                    <span className="text-base font-bold tabular-nums text-charcoal">
                      {formatInr(activeVar.pricePaise)}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-xs font-bold uppercase ${
                        oos
                          ? "bg-red-950/70 text-red-300"
                          : low
                            ? "bg-amber-bg text-amber-ink"
                            : "bg-cobalt/20 text-cobalt"
                      }`}
                    >
                      {oos ? "Sold out" : `${activeVar.stockQty} left`}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 min-w-0 lg:col-span-3 lg:flex-nowrap lg:justify-end">
                    {oos ? (
                      <form
                        onSubmit={(e) => void submitRestock(e, p, activeVar.id, activeVar.sku)}
                        className="flex min-w-0 flex-1 gap-2"
                      >
                        <input
                          type="email"
                          required
                          aria-label={`Restock email for ${activeVar.sku}`}
                          value={restockEmails[activeVar.id] ?? ""}
                          onChange={(e) =>
                            setRestockEmails((prev) => ({ ...prev, [activeVar.id]: e.target.value }))
                          }
                          placeholder="Email for restock"
                          className="min-w-0 flex-1 rounded border border-line bg-surface px-2 py-2 text-xs"
                        />
                        <button type="submit" className="shrink-0 rounded bg-cobalt px-2 py-2 text-xs font-semibold text-white hover:bg-cobalt-dark">
                          Notify
                        </button>
                      </form>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded border border-line bg-surface">
                          <button type="button" onClick={() => setQtyChoice((prev) => ({ ...prev, [activeVar.id]: Math.max(1, qty - 1) }))} aria-label="Decrease qty" className="p-2 hover:bg-panel"><Minus className="h-3 w-3" /></button>
                          <span className="min-w-[1.8rem] text-center text-xs font-bold tabular-nums">{qty}</span>
                          <button type="button" onClick={() => setQtyChoice((prev) => ({ ...prev, [activeVar.id]: Math.min(activeVar.stockQty, qty + 1) }))} aria-label="Increase qty" className="p-2 hover:bg-panel"><Plus className="h-3 w-3" /></button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAdd(p)}
                          className="shrink-0 rounded bg-cobalt px-4 py-2 text-xs font-semibold text-white hover:bg-cobalt-dark"
                        >
                          {flashed ? "Added ✓" : "Add"}
                        </button>
                      </div>
                    )}
                    <button
                      type="button"
                      aria-label={`Quick view ${p.name}`}
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setQuickProduct(p);
                      }}
                      className="shrink-0 rounded border border-line p-2 text-muted hover:border-charcoal hover:text-charcoal"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {restockMsg[activeVar.id] ? (
                    <p role="status" className="text-right text-xs text-cobalt lg:col-span-12">
                      {restockMsg[activeVar.id]}
                    </p>
                  ) : null}
                </div>
              );
            }

            // Grid card matching propeptide.in frosted dark-glass cards with stock progress bar
            const stockPct = oos ? 0 : low ? Math.max(12, Math.min(45, activeVar.stockQty * 10)) : Math.min(100, Math.max(55, activeVar.stockQty * 3));
            return (
              <article
                key={p.id}
                data-wb-item
                className={`glass-card group flex h-full flex-col overflow-hidden rounded-xl transition-all ${
                  flashed ? "border-cobalt bg-cobalt/15" : "hover:border-cobalt/70"
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-black">
                  <Image src={`${p.imageUrl}?v=3`} unoptimized alt={p.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c101a] to-transparent" aria-hidden="true" />
                  <span
                    className={`glass-pill absolute left-2 top-2 inline-flex items-center gap-2 rounded-full px-2 py-1 font-mono text-xs font-semibold ${
                      oos ? "border-red-400/40 text-red-300" : low ? "border-amber-400/40 text-amber-300" : "border-emerald-400/40 text-emerald-300"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${oos ? "bg-red-400" : low ? "bg-amber-400" : "bg-emerald-400"}`} aria-hidden="true" />
                    {oos ? "Sold out" : low ? `Low · ${activeVar.stockQty}` : "In stock"}
                  </span>
                  {p.document?.status === "available" ? (
                    <span className="glass-pill absolute right-2 top-2 rounded-full border-emerald-400/40 px-2 py-1 font-mono text-xs font-semibold text-emerald-300">
                      PDF
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col items-center p-4 text-center">
                  <Link href={`/products/${p.slug}`} className="text-base font-bold text-charcoal hover:text-cobalt">
                    {p.name}
                  </Link>
                  <div className="mt-2 flex flex-wrap justify-center gap-1">
                    {p.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        aria-pressed={v.id === activeVar.id}
                        onClick={() => setVariantChoice((prev) => ({ ...prev, [p.id]: v.id }))}
                        className={`rounded border px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap ${
                          v.id === activeVar.id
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
                  <div className="mt-auto w-full space-y-2 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold tabular-nums text-white">{formatInr(activeVar.pricePaise)}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          triggerRef.current = e.currentTarget;
                          setQuickProduct(p);
                        }}
                        className="text-xs font-medium text-cobalt hover:underline"
                      >
                        Quick view
                      </button>
                    </div>
                    <div className="space-y-1 text-left">
                      <p className="font-mono text-xs text-charcoal/80">
                        {oos ? "Unavailable — alert below" : low ? `Low stock · ${activeVar.stockQty} left` : `${activeVar.stockQty} units left`}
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
                      <form onSubmit={(e) => void submitRestock(e, p, activeVar.id, activeVar.sku)} className="flex gap-2">
                        <input
                          type="email"
                          required
                          aria-label={`Restock email for ${activeVar.sku}`}
                          value={restockEmails[activeVar.id] ?? ""}
                          onChange={(e) => setRestockEmails((prev) => ({ ...prev, [activeVar.id]: e.target.value }))}
                          placeholder="Restock email"
                          className="min-w-0 flex-1 rounded border border-line bg-surface px-2 py-2 text-xs"
                        />
                        <button type="submit" className="rounded bg-cobalt px-2 py-2 text-xs font-semibold text-white hover:bg-cobalt-dark">Notify</button>
                      </form>
                    ) : (
                      <div className="flex gap-2">
                        <div className="inline-flex items-center rounded border border-line bg-surface">
                          <button type="button" onClick={() => setQtyChoice((prev) => ({ ...prev, [activeVar.id]: Math.max(1, qty - 1) }))} aria-label="Decrease qty" className="p-2"><Minus className="h-3 w-3" /></button>
                          <span className="min-w-[1.6rem] text-center text-xs font-bold tabular-nums">{qty}</span>
                          <button type="button" onClick={() => setQtyChoice((prev) => ({ ...prev, [activeVar.id]: Math.min(activeVar.stockQty, qty + 1) }))} aria-label="Increase qty" className="p-2"><Plus className="h-3 w-3" /></button>
                        </div>
                        <button type="button" onClick={() => handleAdd(p)} className="flex-1 rounded-md bg-cobalt py-2 text-xs font-semibold text-white hover:bg-cobalt-dark">
                          {flashed ? "Added ✓" : "Add to cart"}
                        </button>
                      </div>
                    )}
                    {restockMsg[activeVar.id] ? <p role="status" className="mt-2 text-xs text-cobalt">{restockMsg[activeVar.id]}</p> : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick View Modal */}
      {quickProduct ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qv-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setQuickProduct(null);
              triggerRef.current?.focus();
            }
          }}
        >
          <div className="w-full max-w-xl rounded-md border border-line bg-panel p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold text-cobalt">{quickProduct.shortCode} · {quickProduct.categoryName}</p>
                <h2 id="qv-title" className="mt-0.5 text-2xl font-bold text-charcoal">{quickProduct.name}</h2>
              </div>
              <button
                ref={closeQuickRef}
                type="button"
                aria-label="Close quick view"
                onClick={() => { setQuickProduct(null); triggerRef.current?.focus(); }}
                className="rounded border border-line p-2 text-muted hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="relative aspect-square overflow-hidden rounded border border-line bg-panel sm:col-span-5">
                <Image src={quickProduct.imageUrl} alt={quickProduct.name} fill sizes="220px" className="object-cover" />
              </div>
              <div className="space-y-4 text-base sm:col-span-7">
                <p className="text-muted">{quickProduct.description}</p>
                <p className="font-mono text-xs text-muted">
                  Batch: <strong className="text-charcoal">{quickProduct.batchCode || "None attached"}</strong>
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Link href={`/products/${quickProduct.slug}`} className="rounded bg-cobalt px-4 py-2 text-xs font-semibold text-white">
                    Open full SKU page
                  </Link>
                  <button
                    type="button"
                    onClick={() => { setQuickProduct(null); triggerRef.current?.focus(); }}
                    className="rounded border border-line px-4 py-2 text-xs font-semibold text-charcoal"
                  >
                    Back to list
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
