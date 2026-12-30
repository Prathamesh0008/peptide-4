import type Database from "better-sqlite3";

export interface SeedCategory { id: string; slug: string; name: string; code: string; description: string; sortOrder: number; }
export interface SeedVariant { id: string; sku: string; label: string; packSize: string; pricePaise: number; compareAtPaise: number | null; stockQty: number; lowStockThreshold: number; }
export interface SeedProduct {
  id: string; slug: string; categorySlug: string; name: string; shortCode: string;
  shortDescription: string; description: string; specs: Record<string, string>;
  imageUrl: string; gallery: string[]; batchCode: string | null; featured: boolean; sortOrder: number;
  variants: SeedVariant[];
  document?: { id: string; batchCode: string; status: "available" | "missing" | "archived"; purityDemoValue: string; identityMethod: string; issuedDate: string; summary: string; };
}

export const seedCategories: SeedCategory[] = [
  { id: "bs-cat-std", slug: "reference-standards", name: "Reference Standards", code: "RS", description: "Fast-moving demo vial SKUs with clear pack chips and stock counters.", sortOrder: 1 },
  { id: "bs-cat-assay", slug: "assay-controls", name: "Assay Controls", code: "AC", description: "Low-stock, sold-out and missing-doc demonstration SKUs.", sortOrder: 2 },
  { id: "bs-cat-multi", slug: "multi-vial-packs", name: "Multi-Vial Packs", code: "MP", description: "Higher-value boxed packs crossing the ₹8,000 free-shipping mark.", sortOrder: 3 },
  { id: "bs-cat-hw", slug: "lab-hardware", name: "Lab Hardware", code: "LH", description: "Low-cost trays, sleeves and label tags for quick multi-line carts.", sortOrder: 4 },
];

export const seedProducts: SeedProduct[] = [
  {
    id: "prod-bs-101", slug: "bs-101-rapid-std", categorySlug: "reference-standards",
    name: "BS-101 Rapid Reference Vial", shortCode: "BS-101",
    shortDescription: "In-stock 5 mg (₹1,250), low-stock 10 mg, sold-out 20 mg — ideal for fast list testing.",
    description: "Fictional fast-catalogue SKU seeded across all three stock states (healthy, low, sold out) so shoppers can exercise switching and restock flows right in the workbench.",
    specs: { "SKU Group": "Reference Standards", "Demo Purity": "99.2% (placeholder)" },
    imageUrl: "/images/prod-bs-101.webp", gallery: ["/images/prod-bs-101.webp"],
    batchCode: "BSL-2601-A", featured: true, sortOrder: 1,
    variants: [
      { id: "var-bs-101-5mg", sku: "BS101-5", label: "5 mg", packSize: "5 mg", pricePaise: 125000, compareAtPaise: 145000, stockQty: 26, lowStockThreshold: 5 },
      { id: "var-bs-101-10mg", sku: "BS101-10", label: "10 mg", packSize: "10 mg", pricePaise: 219000, compareAtPaise: null, stockQty: 2, lowStockThreshold: 5 },
      { id: "var-bs-101-20mg", sku: "BS101-20", label: "20 mg", packSize: "20 mg", pricePaise: 389000, compareAtPaise: null, stockQty: 0, lowStockThreshold: 4 },
    ],
    document: { id: "doc-bsl-2601-a", batchCode: "BSL-2601-A", status: "available", purityDemoValue: "99.2% (sample)", identityMethod: "Synthetic LC-MS", issuedDate: "2026-10-15", summary: "Sample PDF summary for BS-101." },
  },
  {
    id: "prod-bs-102", slug: "bs-102-control-vial", categorySlug: "reference-standards",
    name: "BS-102 Entry Control Pack", shortCode: "BS-102",
    shortDescription: "₹750 entry pack plus 5 mg and 10 mg options with live stock counts.",
    description: "Designed for verifying two-variant fast adds (e.g., 2 × ₹1,250 + 1 × ₹750 = ₹3,250) directly from the list view.",
    specs: { "SKU Group": "Reference Standards", "Demo Purity": "99.0% (placeholder)" },
    imageUrl: "/images/prod-bs-102.webp", gallery: ["/images/prod-bs-102.webp"],
    batchCode: "BSL-2602-B", featured: true, sortOrder: 2,
    variants: [
      { id: "var-bs-102-2mg", sku: "BS102-2", label: "2 mg", packSize: "2 mg", pricePaise: 75000, compareAtPaise: null, stockQty: 32, lowStockThreshold: 5 },
      { id: "var-bs-102-5mg", sku: "BS102-5", label: "5 mg", packSize: "5 mg", pricePaise: 149000, compareAtPaise: 175000, stockQty: 14, lowStockThreshold: 4 },
      { id: "var-bs-102-10mg", sku: "BS102-10", label: "10 mg", packSize: "10 mg", pricePaise: 279000, compareAtPaise: null, stockQty: 3, lowStockThreshold: 5 },
    ],
    document: { id: "doc-bsl-2602-b", batchCode: "BSL-2602-B", status: "available", purityDemoValue: "99.0% (sample)", identityMethod: "Synthetic HPLC", issuedDate: "2026-10-20", summary: "Sample PDF summary for BS-102." },
  },
  {
    id: "prod-bs-103", slug: "bs-103-single-left", categorySlug: "reference-standards",
    name: "BS-103 Last-Unit Marker", shortCode: "BS-103",
    shortDescription: "Single remaining 5 mg unit demonstrating amber low-stock warning.",
    description: "Seeded at stock = 1 on the 5 mg option for atomic last-item concurrency tests.",
    specs: { "SKU Group": "Reference Standards" },
    imageUrl: "/images/prod-bs-103.webp", gallery: ["/images/prod-bs-103.webp"],
    batchCode: "BSL-2603-C", featured: true, sortOrder: 3,
    variants: [
      { id: "var-bs-103-5mg", sku: "BS103-5", label: "5 mg", packSize: "5 mg", pricePaise: 195000, compareAtPaise: null, stockQty: 1, lowStockThreshold: 4 },
      { id: "var-bs-103-10mg", sku: "BS103-10", label: "10 mg", packSize: "10 mg", pricePaise: 349000, compareAtPaise: null, stockQty: 11, lowStockThreshold: 4 },
    ],
    document: { id: "doc-bsl-2603-c", batchCode: "BSL-2603-C", status: "available", purityDemoValue: "98.9% (sample)", identityMethod: "Synthetic MS", issuedDate: "2026-11-01", summary: "Sample PDF summary for BS-103." },
  },
  {
    id: "prod-bs-104", slug: "bs-104-terminal-ref", categorySlug: "reference-standards",
    name: "BS-104 Terminal Reference", shortCode: "BS-104",
    shortDescription: "Balanced stock reference SKU with two pack formats.",
    description: "Fictional reference pack for sorting by price and stock.",
    specs: { "SKU Group": "Reference Standards" },
    imageUrl: "/images/prod-bs-104.webp", gallery: ["/images/prod-bs-104.webp"],
    batchCode: "BSL-2604-D", featured: true, sortOrder: 4,
    variants: [
      { id: "var-bs-104-5mg", sku: "BS104-5", label: "5 mg", packSize: "5 mg", pricePaise: 175000, compareAtPaise: null, stockQty: 19, lowStockThreshold: 5 },
      { id: "var-bs-104-2x5", sku: "BS104-2X5", label: "2×5 mg", packSize: "10 mg", pricePaise: 315000, compareAtPaise: 350000, stockQty: 8, lowStockThreshold: 3 },
    ],
    document: { id: "doc-bsl-2604-d", batchCode: "BSL-2604-D", status: "available", purityDemoValue: "99.3% (sample)", identityMethod: "Synthetic LC-UV", issuedDate: "2026-11-09", summary: "Sample PDF summary for BS-104." },
  },
  {
    id: "prod-bs-201", slug: "bs-201-assay-matrix", categorySlug: "assay-controls",
    name: "BS-201 Assay Matrix Vial", shortCode: "BS-201",
    shortDescription: "Fast-ordered assay control with amber low-stock 15 mg pack.",
    description: "Demonstrates inline stepper updates and row flash confirmation.",
    specs: { "SKU Group": "Assay Controls" },
    imageUrl: "/images/prod-bs-201.webp", gallery: ["/images/prod-bs-201.webp"],
    batchCode: "BSL-2605-M", featured: true, sortOrder: 5,
    variants: [
      { id: "var-bs-201-5mg", sku: "BS201-5", label: "5 mg", packSize: "5 mg", pricePaise: 265000, compareAtPaise: 299000, stockQty: 15, lowStockThreshold: 4 },
      { id: "var-bs-201-15mg", sku: "BS201-15", label: "15 mg", packSize: "15 mg", pricePaise: 699000, compareAtPaise: null, stockQty: 2, lowStockThreshold: 4 },
    ],
    document: { id: "doc-bsl-2605-m", batchCode: "BSL-2605-M", status: "available", purityDemoValue: "99.4% (sample)", identityMethod: "Synthetic LC-MS", issuedDate: "2026-11-15", summary: "Sample PDF summary for BS-201." },
  },
  {
    id: "prod-bs-202", slug: "bs-202-gradient-std", categorySlug: "assay-controls",
    name: "BS-202 Gradient Control", shortCode: "BS-202",
    shortDescription: "10 mg and 3×10 mg bulk pack options.",
    description: "High-demand control SKU for compact table sorting checks.",
    specs: { "SKU Group": "Assay Controls" },
    imageUrl: "/images/prod-bs-202.webp", gallery: ["/images/prod-bs-202.webp"],
    batchCode: "BSL-2606-G", featured: false, sortOrder: 6,
    variants: [
      { id: "var-bs-202-10", sku: "BS202-10", label: "10 mg", packSize: "10 mg", pricePaise: 315000, compareAtPaise: null, stockQty: 12, lowStockThreshold: 4 },
      { id: "var-bs-202-30", sku: "BS202-30", label: "3×10 mg", packSize: "30 mg", pricePaise: 845000, compareAtPaise: 945000, stockQty: 6, lowStockThreshold: 2 },
    ],
    document: { id: "doc-bsl-2606-g", batchCode: "BSL-2606-G", status: "available", purityDemoValue: "99.1% (sample)", identityMethod: "Synthetic HPLC", issuedDate: "2026-11-22", summary: "Sample PDF summary for BS-202." },
  },
  {
    id: "prod-bs-203", slug: "bs-203-soldout-ctrl", categorySlug: "assay-controls",
    name: "BS-203 Sold-Out Control", shortCode: "BS-203",
    shortDescription: "Out-of-stock SKU — triggers inline restock request right in the list.",
    description: "Intentionally seeded at stock = 0 so in-stock filtering hides it cleanly and direct view offers restock signup.",
    specs: { "SKU Group": "Assay Controls", "State": "Sold out (demo)" },
    imageUrl: "/images/prod-bs-203.webp", gallery: ["/images/prod-bs-203.webp"],
    batchCode: "BSL-2607-R", featured: false, sortOrder: 7,
    variants: [
      { id: "var-bs-203-5", sku: "BS203-5", label: "5 mg", packSize: "5 mg", pricePaise: 205000, compareAtPaise: null, stockQty: 0, lowStockThreshold: 3 },
      { id: "var-bs-203-10", sku: "BS203-10", label: "10 mg", packSize: "10 mg", pricePaise: 369000, compareAtPaise: null, stockQty: 0, lowStockThreshold: 3 },
    ],
    document: { id: "doc-bsl-2607-r", batchCode: "BSL-2607-R", status: "archived", purityDemoValue: "Archived", identityMethod: "Archived placeholder", issuedDate: "2026-08-29", summary: "Archived synthetic record." },
  },
  {
    id: "prod-bs-204", slug: "bs-204-pending-doc", categorySlug: "assay-controls",
    name: "BS-204 Pending Lot Control", shortCode: "BS-204",
    shortDescription: "In-stock pack with missing document state.",
    description: "Honest missing-document case linking directly to /documents request form.",
    specs: { "SKU Group": "Assay Controls" },
    imageUrl: "/images/prod-bs-204.webp", gallery: ["/images/prod-bs-204.webp"],
    batchCode: "BSL-2608-P", featured: true, sortOrder: 8,
    variants: [
      { id: "var-bs-204-5", sku: "BS204-5", label: "5 mg", packSize: "5 mg", pricePaise: 159000, compareAtPaise: null, stockQty: 16, lowStockThreshold: 4 },
    ],
    document: { id: "doc-bsl-2608-p", batchCode: "BSL-2608-P", status: "missing", purityDemoValue: "Pending", identityMethod: "Unavailable (demo)", issuedDate: "2026-12-01", summary: "Intentionally missing document." },
  },
  {
    id: "prod-bs-301", slug: "bs-301-pack-of-3", categorySlug: "multi-vial-packs",
    name: "BS-301 Three-Pack Bundle", shortCode: "BS-301",
    shortDescription: "Three sealed demo vials in one boxed SKU.",
    description: "Bundle pack illustrating discounted multi-pack value.",
    specs: { "Pack": "3 vials" },
    imageUrl: "/images/prod-bs-301.webp", gallery: ["/images/prod-bs-301.webp"],
    batchCode: "BSL-2609-K", featured: false, sortOrder: 9,
    variants: [
      { id: "var-bs-301-3", sku: "BS301-3", label: "3-pack", packSize: "3×5 mg", pricePaise: 499000, compareAtPaise: 549000, stockQty: 9, lowStockThreshold: 3 },
      { id: "var-bs-301-6", sku: "BS301-6", label: "6-pack", packSize: "6×5 mg", pricePaise: 929000, compareAtPaise: 1050000, stockQty: 4, lowStockThreshold: 2 },
    ],
    document: { id: "doc-bsl-2609-k", batchCode: "BSL-2609-K", status: "available", purityDemoValue: "99.3% (sample)", identityMethod: "Composite placeholder", issuedDate: "2026-12-05", summary: "Sample bundle record." },
  },
  {
    id: "prod-bs-302", slug: "bs-302-bench-box-4", categorySlug: "multi-vial-packs",
    name: "BS-302 Bench Box (4-Vial)", shortCode: "BS-302",
    shortDescription: "High-value boxed kit qualifying immediately for free demo shipping.",
    description: "Formatted cleanly in Indian numbering (₹10,200).",
    specs: { "Pack": "4 vials" },
    imageUrl: "/images/prod-bs-302.webp", gallery: ["/images/prod-bs-302.webp"],
    batchCode: "BSL-2610-K", featured: false, sortOrder: 10,
    variants: [
      { id: "var-bs-302-4", sku: "BS302-4", label: "4-vial box", packSize: "4×10 mg", pricePaise: 1020000, compareAtPaise: 1120000, stockQty: 5, lowStockThreshold: 2 },
    ],
    document: { id: "doc-bsl-2610-k", batchCode: "BSL-2610-K", status: "available", purityDemoValue: "99.1% (sample)", identityMethod: "Composite placeholder", issuedDate: "2026-12-07", summary: "Sample box record." },
  },
  {
    id: "prod-bs-303", slug: "bs-303-tray-25", categorySlug: "multi-vial-packs",
    name: "BS-303 Rack Tray (Demo)", shortCode: "BS-303",
    shortDescription: "No attached batch document row — honest hardware listing.",
    description: "Demonstrates clean SKU rendering with no document record.",
    specs: { "Pack": "1 tray" },
    imageUrl: "/images/prod-bs-303.webp", gallery: ["/images/prod-bs-303.webp"],
    batchCode: null, featured: false, sortOrder: 11,
    variants: [
      { id: "var-bs-303-10", sku: "BS303-10", label: "10-slot", packSize: "1 tray", pricePaise: 145000, compareAtPaise: null, stockQty: 22, lowStockThreshold: 5 },
      { id: "var-bs-303-25", sku: "BS303-25", label: "25-slot", packSize: "1 tray", pricePaise: 269000, compareAtPaise: null, stockQty: 3, lowStockThreshold: 4 },
    ],
  },
  {
    id: "prod-bs-401", slug: "bs-401-storage-case", categorySlug: "lab-hardware",
    name: "BS-401 Foam Vial Case", shortCode: "BS-401",
    shortDescription: "Compact 12-vial protective case.",
    description: "Accessory SKU for quick multi-line cart testing.",
    specs: { "Capacity": "12 vials" },
    imageUrl: "/images/prod-bs-401.webp", gallery: ["/images/prod-bs-401.webp"],
    batchCode: "BSL-2611-H", featured: false, sortOrder: 12,
    variants: [
      { id: "var-bs-401-1", sku: "BS401-1", label: "Single", packSize: "1 unit", pricePaise: 85000, compareAtPaise: null, stockQty: 29, lowStockThreshold: 6 },
    ],
  },
  {
    id: "prod-bs-402", slug: "bs-402-lot-tags", categorySlug: "lab-hardware",
    name: "BS-402 Lot Barcode Tags", shortCode: "BS-402",
    shortDescription: "100-pack low-cost lot tagging cards.",
    description: "Fast-add accessory SKU.",
    specs: { "Count": "100 tags" },
    imageUrl: "/images/prod-bs-402.webp", gallery: ["/images/prod-bs-402.webp"],
    batchCode: "BSL-2612-T", featured: false, sortOrder: 13,
    variants: [
      { id: "var-bs-402-100", sku: "BS402-100", label: "100 tags", packSize: "100 pcs", pricePaise: 39000, compareAtPaise: null, stockQty: 45, lowStockThreshold: 8 },
    ],
  },
  {
    id: "prod-bs-403", slug: "bs-403-transit-sleeve", categorySlug: "lab-hardware",
    name: "BS-403 Insulated Sleeve", shortCode: "BS-403",
    shortDescription: "Low-stock 5-pack transit sleeve demo SKU.",
    description: "Amber low-stock badge test case in hardware category.",
    specs: { "Count": "5 sleeves" },
    imageUrl: "/images/prod-bs-403.webp", gallery: ["/images/prod-bs-403.webp"],
    batchCode: "BSL-2613-S", featured: false, sortOrder: 14,
    variants: [
      { id: "var-bs-403-5", sku: "BS403-5", label: "5-pack", packSize: "5 units", pricePaise: 59000, compareAtPaise: null, stockQty: 2, lowStockThreshold: 5 },
      { id: "var-bs-403-20", sku: "BS403-20", label: "20-pack", packSize: "20 units", pricePaise: 199000, compareAtPaise: null, stockQty: 14, lowStockThreshold: 3 },
    ],
  },
];

export function seedDatabase(db: Database.Database): void {
  const insertCat = db.prepare(`INSERT OR IGNORE INTO categories (id, slug, name, code, description, sort_order, active) VALUES (@id, @slug, @name, @code, @description, @sortOrder, 1)`);
  const findCat = db.prepare(`SELECT id FROM categories WHERE slug = ?`);
  const insertProd = db.prepare(`INSERT OR IGNORE INTO products (id, slug, category_id, name, short_code, short_description, description, specs_json, image_url, gallery_json, batch_code, featured, active, sort_order) VALUES (@id, @slug, @categoryId, @name, @shortCode, @shortDescription, @description, @specsJson, @imageUrl, @galleryJson, @batchCode, @featured, 1, @sortOrder)`);
  const insertVariant = db.prepare(`INSERT OR IGNORE INTO product_variants (id, product_id, sku, label, pack_size, price_paise, compare_at_paise, stock_qty, low_stock_threshold, image_url, sort_order, active) VALUES (@id, @productId, @sku, @label, @packSize, @pricePaise, @compareAtPaise, @stockQty, @lowStockThreshold, NULL, @sortOrder, 1)`);
  const insertDoc = db.prepare(`INSERT OR IGNORE INTO batch_documents (id, product_id, batch_code, status, purity_demo_value, identity_method, issued_date, summary) VALUES (@id, @productId, @batchCode, @status, @purityDemoValue, @identityMethod, @issuedDate, @summary)`);

  db.transaction(() => {
    for (const c of seedCategories) insertCat.run(c);
    for (const p of seedProducts) {
      const cat = findCat.get(p.categorySlug) as { id: string } | undefined;
      if (!cat) continue;
      insertProd.run({
        id: p.id, slug: p.slug, categoryId: cat.id, name: p.name, shortCode: p.shortCode,
        shortDescription: p.shortDescription, description: p.description, specsJson: JSON.stringify(p.specs),
        imageUrl: p.imageUrl, galleryJson: JSON.stringify(p.gallery), batchCode: p.batchCode,
        featured: p.featured ? 1 : 0, sortOrder: p.sortOrder,
      });
      p.variants.forEach((v, idx) => insertVariant.run({ ...v, productId: p.id, sortOrder: idx + 1 }));
      if (p.document) insertDoc.run({ ...p.document, productId: p.id });
    }
  })();
}
