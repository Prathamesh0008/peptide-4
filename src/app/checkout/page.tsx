import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CheckoutClient } from "@/features/checkout/CheckoutClient";
import { getPaymentAdapterStatus } from "@/server/providers/payment";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Demo Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  const adapter = getPaymentAdapterStatus();
  return (
    <div className="relative overflow-hidden">
      <div className="ambient-royal pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full opacity-35" aria-hidden="true" />
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Cart", href: "/cart" },
            { label: "Checkout" },
          ]}
        />
        <h1 className="mt-2 mb-2 font-serif text-5xl font-bold text-charcoal">
          Checkout
        </h1>
        <p className="mb-8 text-base text-muted">
          Enter delivery details for India. This preview uses a local payment simulator — no real card details are collected.
        </p>
        <CheckoutClient
          demoEnabled={adapter.demoEnabled}
          codEnabled={adapter.codEnabled}
        />
      </section>
    </div>
  );
}
