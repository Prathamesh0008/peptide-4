"use client";

import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
        Application Error
      </p>
      <h1 className="mt-3 font-bold text-3xl font-semibold tracking-tight text-charcoal">
        Something went wrong loading this view
      </h1>
      <p className="mt-3 text-sm text-muted">
        {error.message || "An unexpected error occurred in the local demo server."}{error.digest ? ` (Ref: ${error.digest})` : ""}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-dark"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border border-line bg-white px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-cobalt"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}
