import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Boxes, Clock, FileText, ShieldCheck } from "lucide-react";
import { InventoryWorkbench } from "@/features/catalogue/InventoryWorkbench";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

const MARQUEE_ITEMS = [
  "14 REFERENCE SKUS IN STOCK",
  "SAMPLE PDF FOR EVERY BATCH",
  "12-HOUR DISPATCH WORKFLOW",
  "TRANSPARENT INR PRICING",
  "LIVE INVENTORY TRACKING",
  "RESTOCK ALERT DESK",
];

const METRICS = [
  {
    icon: Boxes,
    value: "14+",
    title: "ACTIVE COMPOUNDS",
    desc: "Reference packs and analytical standards organized for rapid in-vitro catalogue ordering.",
    cardClass: "glass-metric-violet",
    iconClass: "border-violet-400/40 bg-violet-500/15 text-violet-300",
  },
  {
    icon: ShieldCheck,
    value: "PDF",
    title: "SAMPLE RECORDS",
    desc: "Watermarked downloadable batch summaries linked clearly against every available entry.",
    cardClass: "glass-metric-emerald",
    iconClass: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  },
  {
    icon: Clock,
    value: "12h",
    title: "DISPATCH WINDOW",
    desc: "Structured dispatch tracking with status progression from Placed through Delivered.",
    cardClass: "glass-metric-cyan",
    iconClass: "border-sky-400/40 bg-sky-500/15 text-sky-300",
  },
  {
    icon: FileText,
    value: "INR",
    title: "TRANSPARENT PRICING",
    desc: "GST-inclusive line totals verified consistently across workbench, cart and checkout.",
    cardClass: "glass-metric-amber",
    iconClass: "border-amber-400/40 bg-amber-500/15 text-amber-300",
  },
];

export default function HomePage() {
  const products = getProducts();
  const categories = getCategories();

  return (
    <div className="relative overflow-hidden">
      <div className="ambient-violet pointer-events-none absolute -left-32 top-[34rem] h-96 w-96 rounded-full opacity-45" aria-hidden="true" />
      <div className="ambient-royal pointer-events-none absolute -right-32 top-[48rem] h-96 w-96 rounded-full opacity-45" aria-hidden="true" />

      {/* Full-bleed dark studio vial lineup hero with frosted dark glass card matching propeptide.in */}
      <section className="relative overflow-hidden border-b border-line">
        <Image
          src="/images/hero-lineup.webp?v=3"
          unoptimized
          alt="Lineup of sleek analytical glass vials on obsidian glass with royal-blue ambient lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface/55 via-surface/35 to-surface/85" aria-hidden="true" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="glass-surface w-full max-w-2xl space-y-6 rounded-3xl p-8 sm:p-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
              Analytical Reference Catalogue · India
            </p>
            <h1 className="font-serif text-5xl font-bold tracking-tight text-white">
              Precision Stock, Ready for Rapid Ordering.
            </h1>
            <p className="mx-auto max-w-xl text-base text-charcoal/85">
              Inspect batch documentation availability, monitor live pack stock levels, and add multiple variants cleanly in one view.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#workbench"
                className="inline-flex items-center justify-center rounded-md bg-cobalt px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white shadow-lg transition-colors hover:bg-cobalt-dark"
              >
                View Compounds
              </a>
              <Link
                href="/documents"
                className="glass-pill inline-flex items-center justify-center rounded-md px-6 py-4 text-xs font-semibold uppercase tracking-widest text-charcoal hover:border-cobalt"
              >
                Batch PDFs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Thin obsidian marquee ribbon matching propeptide.in */}
      <div className="overflow-hidden border-b border-line bg-black/90 py-4">
        <div className="marquee-track gap-12 px-6 font-mono text-xs font-semibold uppercase tracking-widest text-charcoal/85">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, idx) => (
            <span key={`${txt}-${idx}`} className="inline-flex items-center gap-4 whitespace-nowrap">
              <span className="h-1 w-4 bg-white/30" aria-hidden="true" />
              {txt}
            </span>
          ))}
        </div>
      </div>

      {/* 4 DISTINCT colored-aura frosted-glass metric cards matching propeptide.in */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map(({ icon: Icon, value, title, desc, cardClass, iconClass }) => (
            <div key={title} className={`${cardClass} space-y-4 rounded-2xl p-6`}>
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${iconClass}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <p className="font-sans text-5xl font-bold tabular-nums text-white">{value}</p>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-charcoal/85">{title}</p>
              </div>
              <p className="text-xs leading-relaxed text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Centered catalog heading + live InventoryWorkbench matching propeptide.in */}
      <section id="workbench" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-2 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
            Curated Reference Compounds
          </p>
          <h2 className="font-serif text-5xl font-bold text-charcoal">
            Analytical Research Catalog
          </h2>
        </div>

        <Suspense fallback={<div className="glass-card rounded-2xl p-8 text-base text-muted">Loading inventory…</div>}>
          <InventoryWorkbench products={products} categories={categories} />
        </Suspense>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt underline underline-offset-8 transition-colors hover:text-white"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Amber-bordered frosted dark glass Research Notice box matching propeptide.in */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="glass-notice-amber flex items-start gap-4 rounded-xl p-6">
          <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-amber-ink" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-charcoal/85">
            <strong className="font-mono uppercase tracking-wider text-amber-ink">Strict Laboratory Research Notice: </strong>
            All entries displayed on Benchstock are sample catalogue records provided strictly for in-vitro reference demonstration and software preview. Not intended for human consumption, clinical application, veterinary diagnostics, or therapeutic use.
          </p>
        </div>
      </section>
    </div>
  );
}
