import { Suspense } from "react";
import Link from "next/link";
import { Truck, FileText, UserCheck } from "lucide-react";
import { InventoryWorkbench } from "@/features/catalogue/InventoryWorkbench";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const products = getProducts();
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6">
      {/* Ultra-compact intro so actual inventory items render immediately in the first screen */}
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-charcoal sm:text-2xl">
            Live Inventory Workbench (Demo · INR)
          </h1>
          <p className="text-xs text-muted">
            Switch pack variants inline, add multiple SKUs without leaving the list, or click any sold-out option for a restock alert.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
          <span className="inline-flex items-center gap-1 rounded bg-amber-bg px-2 py-0.5 font-semibold text-amber-ink">
            Free ship ≥ ₹8,000
          </span>
          <span className="hidden sm:inline">Simulated stock · SQLite</span>
        </div>
      </div>

      <Suspense fallback={<p className="py-10 text-sm text-muted">Loading inventory…</p>}>
        <InventoryWorkbench products={products} categories={categories} />
      </Suspense>

      {/* Compact shipping help & account strip */}
      <section className="mt-10 grid grid-cols-1 gap-4 border-t border-line pt-8 md:grid-cols-3">
        <Link href="/shipping" className="flex items-start gap-3 rounded border border-line bg-white p-4 hover:border-cobalt">
          <Truck className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
          <div>
            <h2 className="text-sm font-bold text-charcoal">Shipping & Demo SLA</h2>
            <p className="mt-0.5 text-xs text-muted">₹149 flat demo shipping, free at ₹8,000+, test COD available.</p>
          </div>
        </Link>
        <Link href="/documents" className="flex items-start gap-3 rounded border border-line bg-white p-4 hover:border-cobalt">
          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
          <div>
            <h2 className="text-sm font-bold text-charcoal">Watermarked Batch PDFs</h2>
            <p className="mt-0.5 text-xs text-muted">Download sample records or queue requests for missing lots.</p>
          </div>
        </Link>
        <Link href="/account" className="flex items-start gap-3 rounded border border-line bg-white p-4 hover:border-cobalt">
          <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
          <div>
            <h2 className="text-sm font-bold text-charcoal">Account & Order History</h2>
            <p className="mt-0.5 text-xs text-muted">Sign in under the isolated benchstock session or track as guest.</p>
          </div>
        </Link>
      </section>
    </div>
  );
}
