import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogueBrowser } from "@/features/catalogue/CatalogueBrowser";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Products",
  description: "Browse Benchstock analytical reference packs in INR.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const category = typeof sp.category === "string" ? sp.category : "";
  const inStockOnly = sp.inStock === "true";
  const sortParam = typeof sp.sort === "string" ? sp.sort : "featured";
  const sort =
    sortParam === "price_asc" ||
    sortParam === "price_desc" ||
    sortParam === "name_asc"
      ? sortParam
      : "featured";

  const products = getProducts({
    search: q,
    categorySlug: category || undefined,
    inStockOnly,
    sort,
  });
  const categories = getCategories();

  return (
    <div className="relative overflow-hidden">
      <div className="ambient-violet pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full opacity-35" aria-hidden="true" />
      <div className="ambient-royal pointer-events-none absolute -right-24 top-32 h-80 w-80 rounded-full opacity-35" aria-hidden="true" />

      <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center space-y-2 text-center">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <p className="pt-4 font-mono text-xs font-semibold uppercase tracking-widest text-muted">
            Explore
          </p>
          <h1 className="font-serif text-5xl font-bold text-charcoal">
            Products
          </h1>
          <p className="font-mono text-xs text-muted tabular-nums">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
        </div>

        <Suspense fallback={<p className="text-center text-base text-muted">Loading catalogue…</p>}>
          <CatalogueBrowser products={products} categories={categories} />
        </Suspense>
      </section>

      {/* Full-width edge-to-edge vial showcase banner matching propeptide.in */}
      <section className="relative mt-8 overflow-hidden border-t border-line py-20">
        <Image
          src="/images/hero-lineup.webp?v=3"
          unoptimized
          alt="Benchstock full analytical vial lineup showcase"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/45" aria-hidden="true" />
        <div className="relative flex justify-center px-4">
          <Link
            href="/collections"
            className="rounded-md border border-white/60 bg-white/95 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-surface shadow-2xl backdrop-blur-md transition-colors hover:bg-cobalt hover:border-cobalt hover:text-white"
          >
            Explore the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
