import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getCategories } from "@/server/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Collections",
};

export default function CollectionsPage() {
  const categories = getCategories();
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Collections" }]} />
      <h1 className="font-bold text-2xl font-semibold tracking-tight text-charcoal sm:text-5xl">
        Catalogue collections
      </h1>
      <p className="mt-2 max-w-xl text-base text-muted">
        Explore the four fictional demo groups seeded inside this storefront&apos;s SQLite database.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/collections/${c.slug}`}
            className="group flex flex-col justify-between border border-line bg-panel p-6 transition-colors hover:border-cobalt sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-semibold text-cobalt">{c.code}</span>
                <span className="text-muted tabular-nums">{c.productCount} pack(s)</span>
              </div>
              <h2 className="mt-4 font-bold text-2xl font-semibold text-charcoal group-hover:text-cobalt">
                {c.name}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                {c.description}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
              Open collection
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
