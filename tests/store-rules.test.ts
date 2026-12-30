import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createIsolatedDb } from "../src/server/db";
import { createOrderAtomic, getAuthorizedOrderByNumber } from "../src/server/orders";
import { seedDatabase } from "../src/server/seed-data";

const addr = {
  fullName: "Ops Buyer", email: "ops@example.com", phone: "9876543210",
  line1: "100 Hitech City Demo", city: "Hyderabad", state: "Telangana", pinCode: "500081",
};

test("two-variant fast order ₹3,250, idempotency, last-item guard & sold-out block", () => {
  const dbPath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bs-test-")), "t.sqlite");
  const db = createIsolatedDb(dbPath);
  seedDatabase(db);

  // Exact ₹3,250 test: 2 x ₹1,250 + 1 x ₹750
  const ok = createOrderAtomic(db, {
    idempotencyKey: "bs-idem-3250",
    paymentMethod: "demo_online",
    address: addr,
    disableFeesAndDiscounts: true,
    lines: [
      { variantId: "var-bs-101-5mg", qty: 2 },
      { variantId: "var-bs-102-2mg", qty: 1 },
    ],
  });
  assert.equal(ok.ok, true);
  if (!ok.ok) return;
  assert.equal(ok.order.totals.lines.length, 2);
  assert.equal(ok.order.totals.unitCount, 3);
  assert.equal(ok.order.totals.totalPaise, 325000);
  const dup = createOrderAtomic(db, {
    idempotencyKey: "bs-idem-3250",
    paymentMethod: "demo_online",
    address: addr,
    disableFeesAndDiscounts: true,
    lines: [{ variantId: "var-bs-101-5mg", qty: 2 }, { variantId: "var-bs-102-2mg", qty: 1 }],
  });
  assert.equal(dup.ok && dup.order.duplicate, true);
  assert.ok(getAuthorizedOrderByNumber(db, ok.order.orderNumber, { guestToken: ok.order.guestTrackingToken }));

  // Sold-out option must reject purchase
  const soldOut = createOrderAtomic(db, {
    idempotencyKey: "bs-oos-1",
    paymentMethod: "cod",
    address: addr,
    lines: [{ variantId: "var-bs-101-20mg", qty: 1 }],
  });
  assert.equal(soldOut.ok, false);

  // Last-unit race
  const r1 = createOrderAtomic(db, { idempotencyKey: "bs-race-1", paymentMethod: "cod", address: addr, lines: [{ variantId: "var-bs-103-5mg", qty: 1 }] });
  const r2 = createOrderAtomic(db, { idempotencyKey: "bs-race-2", paymentMethod: "cod", address: addr, lines: [{ variantId: "var-bs-103-5mg", qty: 1 }] });
  assert.equal(r1.ok, true);
  assert.equal(r2.ok, false);
  db.close();
});
