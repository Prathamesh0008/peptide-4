import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
        404 · Not found
      </p>
      <h1 className="mt-4 font-bold text-5xl font-semibold tracking-tight text-charcoal">
        That record does not exist
      </h1>
      <p className="mt-4 text-base text-muted">
        The pack, collection or batch document URL could not be found in Benchstock.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="bg-cobalt px-6 py-2 text-base font-medium text-white transition-colors hover:bg-cobalt-dark"
        >
          Browse catalogue
        </Link>
        <Link
          href="/documents"
          className="border border-line bg-panel px-6 py-2 text-base font-medium text-charcoal transition-colors hover:border-cobalt"
        >
          Check lab results
        </Link>
      </div>
    </section>
  );
}
