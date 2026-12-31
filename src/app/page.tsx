import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, Clock, FileText, ShieldCheck } from "lucide-react";
import { InventoryWorkbench } from "@/features/catalogue/InventoryWorkbench";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

const MARQUEE_ITEMS = [
  "14 REFERENCE SKUS IN STOCK",
  "PER-BATCH PDF RECORDS",
  "LIVE INVENTORY TRACKING",
  "TRANSPARENT INR PRICING",
  "EXPRESS DISPATCH WORKFLOW",
  "RESTOCK ALERT DESK",
];

const METRICS = [
  { icon: Boxes, value: "14+", label: "Catalogued reference SKUs" },
  { icon: FileText, value: "PDF", label: "Sample batch documentation" },
  { icon: Clock, value: "12h", label: "Target dispatch window" },
  { icon: ShieldCheck, value: "INR", label: "GST-inclusive pricing" },
];

export default function HomePage() {
  const products = getProducts();
  const categories = getCategories();

  return (
    <div>
      {/* Full-bleed dark-studio vial lineup hero matching propeptide.in */}
      <section className="relative overflow-hidden border-b border-line">
        <Image
          src="/images/hero-lineup.webp?v=3"
          unoptimized
          alt="Lineup of five sleek analytical glass vials on obsidian glass with royal-blue ambient glow"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/65 to-surface/25" aria-hidden="true" />
        <div className="ambient-royal pointer-events-none absolute left-1/3 top-0 h-96 w-96 rounded-full opacity-55" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex rounded-full border border-cobalt/50 bg-cobalt/15 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-300 backdrop-blur-md">
              Direct Inventory · India · INR
            </span>
            <h1 className="font-serif text-5xl font-bold text-charcoal">
              Precision stock, built for rapid ordering.
            </h1>
            <p className="text-base text-muted">
              Filter live stock availability, switch between compact list and gallery grid, add multiple pack variants in seconds, and subscribe to restock alerts.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 rounded-lg bg-cobalt px-8 py-4 text-base font-semibold text-white hover:bg-cobalt-dark"
              >
                <span>Open live workbench</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link href="/documents" className="glass-surface inline-flex items-center rounded-lg px-6 py-4 text-base font-semibold text-charcoal hover:border-cobalt">
                Batch PDFs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Continuous marquee ribbon matching propeptide.in */}
      <div className="overflow-hidden border-b border-line bg-panel py-4">
        <div className="marquee-track gap-12 px-6 font-mono text-xs uppercase tracking-widest text-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, idx) => (
            <span key={`${txt}-${idx}`} className="inline-flex items-center gap-4 whitespace-nowrap">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              {txt}
            </span>
          ))}
        </div>
      </div>

      {/* 4-column gradient-bordered layered-glass metric cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {METRICS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass-card-gradient space-y-2 rounded-2xl p-6">
              <Icon className="h-6 w-6 text-cobalt" aria-hidden="true" />
              <p className="font-serif text-5xl font-bold text-charcoal tabular-nums">{value}</p>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Inventory Workbench */}
      <section id="workbench" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-ink">
            Live Inventory · INR
          </p>
          <h2 className="font-serif text-2xl font-bold text-charcoal">
            Filter, switch variants, and add without leaving the list
          </h2>
        </div>

        <Suspense fallback={<p className="py-12 text-base text-muted">Loading inventory…</p>}>
          <InventoryWorkbench products={products} categories={categories} />
        </Suspense>
      </section>
    </div>
  );
}
