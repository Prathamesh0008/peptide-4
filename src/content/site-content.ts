export const journalArticles = [
  {
    slug: "compact-list-vs-image-grid",
    title: "Switching cleanly between compact SKU rows and image grids",
    category: "Catalogue UX",
    publishedAt: "2026-11-22",
    readMinutes: 3,
    excerpt: "Why high-frequency lab buyers prefer inline variant switches, stable row heights and instant feedback without page reloads.",
    body: [
      "Repeat buyers rarely want full-bleed hero banners between themselves and stock status. Benchstock puts live availability, inline variant selectors and quantity steppers directly on the opening screen.",
      "Compact rows keep multiple SKUs scannable on a single laptop viewport while keeping exact focus restoration when closing Quick View modals.",
    ],
  },
  {
    slug: "sold-out-restock-safeguards",
    title: "Handling sold-out variants without dead buttons",
    category: "Inventory",
    publishedAt: "2026-12-06",
    readMinutes: 3,
    excerpt: "Replacing disabled Add-to-Cart buttons with a working inline restock alert form connected to SQLite and the local outbox.",
    body: [
      "Switching from an in-stock pack size to a sold-out option immediately blocks purchasing on both client and server and reveals a working restock email form linked to that exact variant ID.",
    ],
  },
];

export const faqGroups = [
  {
    id: "ordering",
    label: "Fast Ordering & Stock",
    items: [
      {
        q: "Can I add two different variants without leaving the list?",
        a: "Yes. Select a variant pill on any card or row, adjust the quantity stepper and click Add. Both lines persist across reloads in localStorage and reprice against SQLite at cart/checkout.",
      },
      {
        q: "What happens when I select a sold-out variant?",
        a: "Purchase controls lock automatically and an inline restock request form appears. Submitting saves the alert in SQLite and writes a preview to storage/outbox/.",
      },
    ],
  },
  {
    id: "sla",
    label: "Demo Shipping & Accounts",
    items: [
      {
        q: "Are stock counts updated immediately after checkout?",
        a: "Yes. Atomic IMMEDIATE SQLite transactions decrement variant stock on order creation and prevent overselling the last unit.",
      },
      {
        q: "What are Benchstock's demo shipping thresholds?",
        a: "Demo shipping is ₹149 below ₹8,000 and free at ₹8,000 or more. Test COD adds ₹50 unless disabled for isolated tests.",
      },
    ],
  },
];

export const policyDrafts = {
  about: {
    title: "About Benchstock",
    subtitle: "Editable demo catalogue overview",
    sections: [
      {
        heading: "Utility-first storefront",
        body: "Benchstock demonstrates a fast, near-white/charcoal/cobalt/amber inventory catalogue built for rapid multi-variant selection, stock visibility and inline restock requests.",
      },
    ],
  },
  shipping: {
    title: "Shipping & SLA (Demo Draft)",
    subtitle: "Placeholder shipping table — replace before live launch",
    sections: [
      {
        heading: "Simulated dispatch schedule",
        body: "Orders placed locally record into SQLite and progress through Placed → Confirmed → Packed → Dispatched → Delivered via /admin.",
      },
      {
        heading: "Demo fee rules",
        body: "₹149 flat demo shipping below ₹8,000; free at ₹8,000+; ₹50 test COD fee.",
      },
    ],
  },
  returns: {
    title: "Returns Draft",
    subtitle: "Placeholder policy",
    sections: [{ heading: "Issues", body: "Add your verified live return policy here prior to production." }],
  },
  privacy: {
    title: "Privacy Draft",
    subtitle: "Local demo storage only",
    sections: [{ heading: "Database & cookies", body: "All local data stays inside ./data/benchstock.sqlite and benchstock_session cookies." }],
  },
  terms: {
    title: "Terms Draft",
    subtitle: "Demo scope only",
    sections: [{ heading: "Synthetic catalogue", body: "No real orders or shipments occur in demo mode." }],
  },
  researchUse: {
    title: "Research-Use Notice",
    subtitle: "Scope reminder",
    sections: [{ heading: "Laboratory demonstration", body: "Fictional reference inventory only; excludes dosing, preparation and treatment guidance." }],
  },
};
