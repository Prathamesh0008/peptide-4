"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, CreditCard, Truck } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import { INDIAN_STATES } from "@/lib/validation";

interface CreatedOrder {
  id: string;
  orderNumber: string;
  guestTrackingToken: string | null;
  duplicate: boolean;
  paymentMethod: "demo_online" | "cod";
  paymentStatus: string;
  fulfilmentStatus: string;
  totals: {
    unitCount: number;
    subtotalPaise: number;
    discountPaise: number;
    shippingPaise: number;
    codFeePaise: number;
    taxIncludedPaise: number;
    totalPaise: number;
    lines: Array<{
      variantId: string;
      productName: string;
      variantLabel: string;
      sku: string;
      qty: number;
      unitPricePaise: number;
      lineTotalPaise: number;
    }>;
  };
}

function makeKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `bs-${crypto.randomUUID()}`;
  }
  return `bs-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function CheckoutClient({
  demoEnabled,
  codEnabled,
}: {
  demoEnabled: boolean;
  codEnabled: boolean;
}) {
  const { items, clearCart, user, hydrated } = useStore();
  const idempotencyRef = useRef<string>(makeKey());
  const [paymentMethod, setPaymentMethod] = useState<"demo_online" | "cod">(
    demoEnabled ? "demo_online" : "cod"
  );
  const [address, setAddress] = useState({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    institution: user?.institution ?? "",
    line1: "",
    line2: "",
    city: "",
    state: "Karnataka",
    pinCode: "",
  });
  const [notes, setNotes] = useState("");
  const [acknowledge, setAcknowledge] = useState(false);

  const [totals, setTotals] = useState<{
    unitCount: number;
    subtotalPaise: number;
    discountPaise: number;
    shippingPaise: number;
    codFeePaise: number;
    taxIncludedPaise: number;
    totalPaise: number;
  } | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<CreatedOrder | null>(null);
  const [simBusy, setSimBusy] = useState(false);
  const [simMessage, setSimMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated || items.length === 0 || order) return;
    fetch("/api/cart/reprice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lines: items.map((i) => ({ variantId: i.variantId, qty: i.qty })),
        paymentMethod,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.totals) setTotals(d.totals);
      })
      .catch(() => {});
  }, [items, hydrated, paymentMethod, order]);

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: idempotencyRef.current,
          paymentMethod,
          address,
          notes,
          acknowledgeResearchUse: acknowledge,
          lines: items.map((i) => ({ variantId: i.variantId, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create order.");
        return;
      }
      const created = data.order as CreatedOrder;
      setOrder(created);
      if (created.paymentMethod === "cod" || created.paymentStatus === "paid") {
        clearCart();
      }
    } catch {
      setError("Network error while saving order. Your cart is still intact.");
    } finally {
      setBusy(false);
    }
  }

  async function simulatePayment(outcome: "succeeded" | "failed" | "cancelled") {
    if (!order || simBusy) return;
    setSimBusy(true);
    setSimMessage(null);
    try {
      const res = await fetch("/api/payments/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.id,
          outcome,
          guestTrackingToken: order.guestTrackingToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSimMessage(data.error || "Simulation failed.");
        return;
      }
      setOrder((prev) =>
        prev
          ? {
              ...prev,
              paymentStatus: data.paymentStatus,
              fulfilmentStatus:
                data.order?.fulfilmentStatus ?? prev.fulfilmentStatus,
            }
          : prev
      );
      if (data.paymentStatus === "paid") {
        clearCart();
        setSimMessage("Demo payment marked PAID. Cart cleared and order confirmed.");
      } else if (data.paymentStatus === "cancelled") {
        setSimMessage("Demo payment CANCELLED. Your cart remains recoverable so you can retry or edit.");
      } else {
        setSimMessage("Demo payment FAILED. Your cart remains recoverable — click Retry Success or switch to COD.");
      }
    } catch {
      setSimMessage("Network error calling local simulator.");
    } finally {
      setSimBusy(false);
    }
  }

  if (order) {
    const trackHref = order.guestTrackingToken
      ? `/track-order?order=${encodeURIComponent(order.orderNumber)}&token=${encodeURIComponent(order.guestTrackingToken)}`
      : `/track-order?order=${encodeURIComponent(order.orderNumber)}`;

    return (
      <div className="space-y-6 border border-line bg-panel p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">
              <CheckCircle2 className="h-4 w-4" />
              {order.duplicate ? "Existing order returned (idempotent)" : "Demo Order Recorded"}
            </p>
            <h2 className="mt-2 font-bold text-2xl font-semibold text-charcoal tabular-nums">
              {order.orderNumber}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="border border-line bg-surface px-4 py-1 font-mono text-xs font-semibold uppercase">
              Payment: {order.paymentStatus}
            </span>
            <span className="bg-cobalt px-4 py-1 font-mono text-xs font-semibold uppercase text-white">
              Fulfilment: {order.fulfilmentStatus}
            </span>
          </div>
        </div>

        {order.guestTrackingToken ? (
          <div className="border border-cobalt/30 bg-cobalt/20 p-4 text-xs">
            <p className="font-semibold text-charcoal">
              Save your guest tracking token (shown once on creation):
            </p>
            <p className="mt-1 break-all font-mono text-base font-semibold text-cobalt">
              {order.guestTrackingToken}
            </p>
          </div>
        ) : null}

        {order.paymentMethod === "demo_online" && order.paymentStatus !== "paid" ? (
          <div className="border border-amber-700/30 bg-amber-950/60 p-6">
            <h3 className="font-bold text-base font-semibold text-amber-950">
              Local Payment Simulator (no real money or card data)
            </h3>
            <p className="mt-1 text-xs text-amber-200/80">
              Choose an outcome to exercise payment state transitions, retry behaviour and cart recovery against SQLite.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={simBusy}
                onClick={() => simulatePayment("succeeded")}
                className="bg-cobalt px-4 py-2 text-xs font-semibold text-white hover:bg-cobalt-dark disabled:opacity-60"
              >
                Simulate Success (Pay {formatInr(order.totals.totalPaise)})
              </button>
              <button
                type="button"
                disabled={simBusy}
                onClick={() => simulatePayment("failed")}
                className="border border-red-700 bg-panel px-4 py-2 text-xs font-semibold text-red-300 hover:bg-red-950/60 disabled:opacity-60"
              >
                Simulate Failure
              </button>
              <button
                type="button"
                disabled={simBusy}
                onClick={() => simulatePayment("cancelled")}
                className="border border-line bg-panel px-4 py-2 text-xs font-semibold text-charcoal hover:border-cobalt disabled:opacity-60"
              >
                Simulate Cancellation
              </button>
            </div>
            {simMessage ? (
              <p role="status" className="mt-4 text-base font-medium text-charcoal">
                {simMessage}
              </p>
            ) : null}
          </div>
        ) : null}

        <ul className="divide-y divide-line text-base">
          {order.totals.lines.map((line) => (
            <li key={line.variantId} className="flex justify-between gap-4 py-2">
              <span>
                {line.productName} ({line.variantLabel}) × {line.qty}
              </span>
              <span className="font-semibold tabular-nums">
                {formatInr(line.lineTotalPaise)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="space-y-1.5 border-t border-line pt-4 text-base">
          <div className="flex justify-between text-muted">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatInr(order.totals.subtotalPaise)}</dd>
          </div>
          {order.totals.discountPaise > 0 ? (
            <div className="flex justify-between text-cobalt">
              <dt>Volume discount</dt>
              <dd className="tabular-nums">-{formatInr(order.totals.discountPaise)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between text-muted">
            <dt>Shipping</dt>
            <dd className="tabular-nums">{formatInr(order.totals.shippingPaise)}</dd>
          </div>
          {order.totals.codFeePaise > 0 ? (
            <div className="flex justify-between text-muted">
              <dt>COD fee (demo)</dt>
              <dd className="tabular-nums">{formatInr(order.totals.codFeePaise)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between pt-2 text-base font-semibold text-charcoal">
            <dt>Authoritative Total</dt>
            <dd className="font-bold text-2xl tabular-nums">
              {formatInr(order.totals.totalPaise)}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href={trackHref}
            className="bg-cobalt px-6 py-2 text-base font-semibold text-white hover:bg-cobalt-dark"
          >
            Track this order
          </Link>
          <Link
            href="/shop"
            className="border border-line bg-surface px-6 py-2 text-base font-medium text-charcoal hover:border-cobalt"
          >
            Continue browsing
          </Link>
        </div>
      </div>
    );
  }

  if (!hydrated) return <p className="py-10 text-base text-muted">Loading checkout…</p>;

  if (items.length === 0) {
    return (
      <div className="border border-line bg-panel p-12 text-center">
        <h2 className="font-bold text-2xl font-semibold text-charcoal">
          No items ready for checkout
        </h2>
        <p className="mt-2 text-base text-muted">
          Add at least one pack variant to your cart before opening checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block bg-cobalt px-6 py-4 text-base font-semibold text-white"
        >
          Browse catalogue
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={placeOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="glass-surface rounded-2xl p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-charcoal">
            Delivery
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="co-name" className="block text-xs font-semibold text-charcoal">
                Full name
              </label>
              <input
                id="co-name"
                required
                value={address.fullName}
                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div>
              <label htmlFor="co-email" className="block text-xs font-semibold text-charcoal">
                Email
              </label>
              <input
                id="co-email"
                type="email"
                required
                value={address.email}
                onChange={(e) => setAddress({ ...address, email: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div>
              <label htmlFor="co-phone" className="block text-xs font-semibold text-charcoal">
                Mobile (+91 or 10 digits)
              </label>
              <input
                id="co-phone"
                required
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                placeholder="9876543210"
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div>
              <label htmlFor="co-inst" className="block text-xs font-semibold text-charcoal">
                Lab / organisation (optional)
              </label>
              <input
                id="co-inst"
                value={address.institution}
                onChange={(e) => setAddress({ ...address, institution: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-line1" className="block text-xs font-semibold text-charcoal">
                Street address / building
              </label>
              <input
                id="co-line1"
                required
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-line2" className="block text-xs font-semibold text-charcoal">
                Landmark / suite (optional)
              </label>
              <input
                id="co-line2"
                value={address.line2}
                onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div>
              <label htmlFor="co-city" className="block text-xs font-semibold text-charcoal">
                City
              </label>
              <input
                id="co-city"
                required
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
            <div>
              <label htmlFor="co-state" className="block text-xs font-semibold text-charcoal">
                State / UT
              </label>
              <select
                id="co-state"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="co-pin" className="block text-xs font-semibold text-charcoal">
                6-digit PIN code
              </label>
              <input
                id="co-pin"
                required
                inputMode="numeric"
                maxLength={6}
                value={address.pinCode}
                onChange={(e) => setAddress({ ...address, pinCode: e.target.value })}
                placeholder="560001"
                className="mt-2 w-full border border-line bg-surface px-4 py-2 font-mono text-base"
              />
            </div>
            <div>
              <label htmlFor="co-notes" className="block text-xs font-semibold text-charcoal">
                Order note (optional)
              </label>
              <input
                id="co-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2 w-full border border-line bg-surface px-4 py-2 text-base"
              />
            </div>
          </div>
        </div>

        <div className="border border-line bg-panel p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
            2. Payment Mode (No card details collected)
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {demoEnabled ? (
              <label
                className={`flex cursor-pointer items-start gap-4 border p-4 ${
                  paymentMethod === "demo_online"
                    ? "border-cobalt bg-surface"
                    : "border-line bg-panel"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "demo_online"}
                  onChange={() => setPaymentMethod("demo_online")}
                  className="mt-1 accent-cobalt"
                />
                <span>
                  <span className="flex items-center gap-2 text-base font-semibold text-charcoal">
                    <CreditCard className="h-4 w-4 text-cobalt" />
                    Local payment simulator
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    Test Success, Failure, Cancel & Retry on next step.
                  </span>
                </span>
              </label>
            ) : null}

            {codEnabled ? (
              <label
                className={`flex cursor-pointer items-start gap-4 border p-4 ${
                  paymentMethod === "cod"
                    ? "border-cobalt bg-surface"
                    : "border-line bg-panel"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="mt-1 accent-cobalt"
                />
                <span>
                  <span className="flex items-center gap-2 text-base font-semibold text-charcoal">
                    <Truck className="h-4 w-4 text-cobalt" />
                    Test Cash on Delivery
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    Saves order with separate <code className="font-mono">cod_due</code> state.
                  </span>
                </span>
              </label>
            ) : null}
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-2 text-xs text-muted">
            <input
              type="checkbox"
              required
              checked={acknowledge}
              onChange={(e) => setAcknowledge(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-cobalt"
            />
            <span>
              I understand this is a fictional local demonstration order with no real shipment or charge, scoped to laboratory research-use UI testing.
            </span>
          </label>
        </div>

        {error ? (
          <div role="alert" className="border border-red-700/35 bg-red-950/60 p-4 text-base text-red-200">
            {error}
          </div>
        ) : null}
      </div>

      <aside className="lg:col-span-5">
        <div className="glass-surface sticky top-24 rounded-2xl p-6 sm:p-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
            Order Summary ({items.reduce((s, i) => s + i.qty, 0)})
          </h2>
          <ul className="mt-6 space-y-4 text-base">
            {items.map((item) => (
              <li key={item.variantId} className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 rounded-lg border border-line bg-black">
                  <Image
                    src={`${item.imageUrl}?v=3`}
                    unoptimized
                    alt={item.productName}
                    fill
                    sizes="64px"
                    className="rounded-lg object-cover"
                  />
                  <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-cobalt px-1 font-mono text-xs font-bold text-white shadow tabular-nums">
                    {item.qty}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-charcoal">{item.productName}</p>
                  <p className="text-xs text-muted">{item.variantLabel}</p>
                </div>
                <span className="font-semibold tabular-nums text-white">
                  {formatInr(item.unitPricePaise * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          {totals ? (
            <dl className="mt-6 space-y-2 border-t border-line pt-4 text-base">
              <div className="flex justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-charcoal">{formatInr(totals.subtotalPaise)}</dd>
              </div>
              {totals.discountPaise > 0 ? (
                <div className="flex justify-between text-emerald-300">
                  <dt>Volume discount</dt>
                  <dd className="tabular-nums">-{formatInr(totals.discountPaise)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between text-muted">
                <dt>Shipping</dt>
                <dd className="tabular-nums text-charcoal">
                  {totals.shippingPaise === 0 ? "Free" : formatInr(totals.shippingPaise)}
                </dd>
              </div>
              {totals.codFeePaise > 0 ? (
                <div className="flex justify-between text-muted">
                  <dt>COD handling</dt>
                  <dd className="tabular-nums text-charcoal">{formatInr(totals.codFeePaise)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between text-xs text-muted">
                <dt>Included GST (18% sample)</dt>
                <dd className="tabular-nums">{formatInr(totals.taxIncludedPaise)}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-4">
                <dt className="font-bold text-base text-white">Total</dt>
                <dd className="font-sans text-2xl font-bold tabular-nums text-white">
                  <span className="mr-2 font-mono text-xs font-normal text-muted">INR</span>
                  {formatInr(totals.totalPaise)}
                </dd>
              </div>
            </dl>
          ) : null}

          <button
            type="submit"
            disabled={busy || (!demoEnabled && !codEnabled)}
            className="mt-6 h-12 w-full rounded-md bg-cobalt px-6 text-base font-semibold text-white transition-colors hover:bg-cobalt-dark disabled:opacity-60"
          >
            {busy
              ? "Saving order…"
              : paymentMethod === "cod"
                ? "Complete order (COD)"
                : "Complete order"}
          </button>
        </div>
      </aside>
    </form>
  );
}
