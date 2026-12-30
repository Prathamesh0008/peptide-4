import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "public", "brand");
const IMG_DIR = path.join(ROOT, "public", "images");
fs.mkdirSync(BRAND_DIR, { recursive: true });
fs.mkdirSync(IMG_DIR, { recursive: true });

fs.writeFileSync(
  path.join(BRAND_DIR, "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="10" fill="#1D4ED8"/><path d="M16 18H40C45 18 48 21 48 25.5C48 28.5 46 31 43 32C47 33 49 35.5 49 39.5C49 44.5 45 48 39 48H16V18ZM24 24V29H38C40 29 41 28 41 26.5C41 25 40 24 38 24H24ZM24 35V42H39C41 42 42.5 40.5 42.5 38.5C42.5 36.5 41 35 39 35H24Z" fill="#FFFFFF"/></svg>`,
  "utf8"
);
fs.writeFileSync(
  path.join(BRAND_DIR, "benchstock-mark.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 36" width="180" height="36"><rect x="2" y="3" width="30" height="30" rx="5" fill="#1D4ED8"/><text x="17" y="24" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="18" font-weight="800">B</text><text x="40" y="24" fill="#181B22" font-family="system-ui, sans-serif" font-size="16" font-weight="700" letter-spacing="0.08em">BENCHSTOCK</text></svg>`,
  "utf8"
);

function buildSpecTile(opts: { code: string; name: string; tag: string; accent: string; isOos?: boolean; isLow?: boolean }): string {
  const pillBg = opts.isOos ? "#FEE2E2" : opts.isLow ? "#FEF3C7" : "#DBEAFE";
  const pillInk = opts.isOos ? "#991B1B" : opts.isLow ? "#92400E" : "#1E40AF";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
    <rect width="800" height="800" fill="#F2F4F8"/>
    <!-- Subtle technical dot grid -->
    <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="#CBD5E1"/>
    </pattern>
    <rect width="800" height="800" fill="url(#g)"/>
    <!-- Crisp white studio card inset -->
    <rect x="70" y="70" width="660" height="660" rx="12" fill="#FFFFFF" stroke="#D8DEE8" stroke-width="2"/>
    <rect x="70" y="70" width="660" height="10" rx="12" fill="${opts.accent}"/>
    <rect x="70" y="76" width="660" height="4" fill="${opts.accent}"/>
    <rect x="108" y="114" width="136" height="34" rx="6" fill="${pillBg}"/>
    <text x="176" y="137" text-anchor="middle" fill="${pillInk}" font-family="monospace" font-size="15" font-weight="700">${opts.tag}</text>
    <text x="692" y="137" text-anchor="end" fill="#64748B" font-family="monospace" font-size="15">DEMO SKU</text>
    <!-- Utilitarian clean vial silhouette -->
    <ellipse cx="400" cy="566" rx="120" ry="18" fill="#181B22" opacity="0.09"/>
    <rect x="336" y="210" width="128" height="42" rx="6" fill="#181B22"/>
    <rect x="326" y="252" width="148" height="28" rx="4" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.5"/>
    <path d="M342 280 H458 V308 C458 326 492 338 492 362 V536 C492 554 478 566 458 566 H342 C322 566 308 554 308 536 V362 C308 338 342 326 342 308 Z" fill="#F8FAFC" stroke="#181B22" stroke-width="3"/>
    <rect x="308" y="382" width="184" height="128" fill="#181B22"/>
    <rect x="308" y="382" width="14" height="128" fill="${opts.accent}"/>
    <text x="338" y="428" fill="#93C5FD" font-family="monospace" font-size="14" font-weight="700">BENCHSTOCK</text>
    <text x="338" y="476" fill="#FFFFFF" font-family="monospace" font-size="40" font-weight="700">${opts.code}</text>
    <text x="400" y="644" text-anchor="middle" fill="#181B22" font-family="system-ui, sans-serif" font-size="26" font-weight="700">${opts.name}</text>
    <text x="400" y="678" text-anchor="middle" fill="#64748B" font-family="monospace" font-size="14">SYNTHETIC CATALOGUE ILLUSTRATION</text>
  </svg>`;
}

const list = [
  { file: "prod-bs-101.webp", code: "BS-101", name: "Rapid Reference Vial", tag: "IN STOCK", accent: "#1D4ED8" },
  { file: "prod-bs-102.webp", code: "BS-102", name: "Entry Control Pack", tag: "IN STOCK", accent: "#1D4ED8" },
  { file: "prod-bs-103.webp", code: "BS-103", name: "Last-Unit Marker", tag: "LOW STOCK", accent: "#B45309", isLow: true },
  { file: "prod-bs-104.webp", code: "BS-104", name: "Terminal Reference", tag: "IN STOCK", accent: "#1D4ED8" },
  { file: "prod-bs-201.webp", code: "BS-201", name: "Assay Matrix Vial", tag: "LOW VAR", accent: "#B45309", isLow: true },
  { file: "prod-bs-202.webp", code: "BS-202", name: "Gradient Control", tag: "IN STOCK", accent: "#1D4ED8" },
  { file: "prod-bs-203.webp", code: "BS-203", name: "Sold-Out Control", tag: "SOLD OUT", accent: "#991B1B", isOos: true },
  { file: "prod-bs-204.webp", code: "BS-204", name: "Pending Lot Control", tag: "DOC PEND", accent: "#475569" },
  { file: "prod-bs-301.webp", code: "BS-301", name: "Three-Pack Bundle", tag: "BUNDLE", accent: "#1D4ED8" },
  { file: "prod-bs-302.webp", code: "BS-302", name: "Bench Box (4-Vial)", tag: "FREE SHIP", accent: "#1E40AF" },
  { file: "prod-bs-303.webp", code: "BS-303", name: "Rack Tray (Demo)", tag: "HARDWARE", accent: "#334155" },
  { file: "prod-bs-401.webp", code: "BS-401", name: "Foam Vial Case", tag: "IN STOCK", accent: "#334155" },
  { file: "prod-bs-402.webp", code: "BS-402", name: "Lot Barcode Tags", tag: "IN STOCK", accent: "#1D4ED8" },
  { file: "prod-bs-403.webp", code: "BS-403", name: "Insulated Sleeve", tag: "LOW STOCK", accent: "#B45309", isLow: true },
];

async function main() {
  for (const item of list) {
    await sharp(Buffer.from(buildSpecTile(item))).resize(800, 800).webp({ quality: 88 }).toFile(path.join(IMG_DIR, item.file));
  }
  console.log(`Generated ${list.length} Benchstock WebP SKU cards.`);
}
main().catch((e) => { console.error(e); process.exit(1); });
