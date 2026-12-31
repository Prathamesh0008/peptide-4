import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { journalArticles } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Journal",
};

export default function JournalPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Journal" }]} />
      <h1 className="font-bold text-2xl font-semibold text-charcoal sm:text-5xl">
        Notes & engineering journal
      </h1>
      <p className="mt-2 mb-10 max-w-2xl text-base text-muted">
        Short operational notes explaining how Benchstock models lots, pricing, order timelines and sample PDFs.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {journalArticles.map((art) => (
          <Link
            key={art.slug}
            href={`/journal/${art.slug}`}
            className="group flex flex-col border border-line bg-panel p-6 transition-colors hover:border-cobalt"
          >
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-muted">
              <span className="text-cobalt">{art.category}</span>
              <span>{art.publishedAt} · {art.readMinutes} min</span>
            </div>
            <h2 className="mt-4 font-bold text-2xl font-semibold text-charcoal group-hover:text-cobalt">
              {art.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              {art.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
