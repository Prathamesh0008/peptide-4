export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface VolumeTier {
  minQty: number;
  discountPercent: number;
  label: string;
}

export const siteConfig = {
  slug: "benchstock",
  cookiePrefix: process.env.COOKIE_PREFIX || "benchstock",
  storagePrefix: "benchstock_v1",
  name: "Benchstock",
  wordmark: "BENCHSTOCK",
  legalLabel: "Benchstock Lab Catalogue (Fictional Demo Storefront)",
  tagline: "Fast search-led inventory catalogue with inline multi-variant ordering.",
  description:
    "Benchstock is an independent fictional fast-inventory peptide catalogue demo for India with INR pricing and live stock indicators.",
  port: 3003,
  baseUrl: process.env.SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://127.0.0.1:3003"),
  locale: "en-IN",
  currency: "INR" as const,
  demoBadge: "PREVIEW CATALOGUE · SAMPLE DATA · INR",
  demoDisclaimer:
    "Local inventory demo only. All stock counts, SKUs, sample PDFs, payments and dispatches are synthetic test data. Not for human or veterinary use.",
  noticeGate: {
    enabled: process.env.ENABLE_AGE_GATE !== "false",
    storageKey: "benchstock_notice_v1",
    cookieName: "benchstock_notice_v1",
    eyebrow: "21+ ACCESS NOTICE",
    title: "Confirm you are 21+ to inspect this demo catalogue",
    body: "Benchstock is a local storefront prototype displaying fictional research-only SKUs. No real goods are sold. Confirm you are 21 or older to continue.",
    confirmLabel: "I am 21+ · Enter catalogue",
    declineLabel: "Decline",
    declineHeading: "Catalogue hidden",
    declineBody:
      "You declined the 21+ access notice for Benchstock. Policy drafts remain available below.",
    requireAge21: true,
  },
  features: {
    demoPayment: process.env.APP_MODE !== "live" && process.env.ENABLE_DEMO_PAYMENT !== "false",
    cod: process.env.APP_MODE !== "live" && process.env.ENABLE_COD !== "false",
    showWhatsApp: Boolean(process.env.WHATSAPP_URL),
    showInstagram: Boolean(process.env.INSTAGRAM_URL),
    savedItems: false,
    livePaymentConfigured: Boolean(process.env.PAYMENT_KEY_ID && process.env.PAYMENT_KEY_SECRET),
    mailProvider: "outbox" as const,
    deliveryProvider: "local_timeline" as const,
  },
  contact: {
    emailLabel: "Demo Order Desk (Local Outbox)",
    emailValue: "orders@benchstock.example",
    phoneLabel: "Unconfigured in local demo",
    hours: "Mon–Sat, 09:00–19:00 IST (simulated SLA)",
    city: "Hyderabad, Telangana (demo address)",
    whatsappUrl: process.env.WHATSAPP_URL || undefined,
    instagramUrl: process.env.INSTAGRAM_URL || undefined,
  },
  pricing: {
    gstRatePercent: 18,
    gstInclusive: true,
    freeShippingThresholdPaise: 800000, // ₹8,000
    standardShippingPaise: 14900, // ₹149
    codFeePaise: 5000, // ₹50
    volumeTiers: [
      { minQty: 1, discountPercent: 0, label: "Single" },
      { minQty: 3, discountPercent: 5, label: "3+ (-5%)" },
      { minQty: 5, discountPercent: 10, label: "5+ (-10%)" },
      { minQty: 10, discountPercent: 15, label: "10+ (-15%)" },
    ] satisfies VolumeTier[],
  },
  brandPaths: {
    logo: "/brand/benchstock-mark.svg",
    favicon: "/brand/favicon.svg",
    ogImage: "/images/prod-bs-101.webp",
  },
  nav: [
    { label: "Catalogue", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: "Documents", href: "/documents" },
    { label: "Shipping", href: "/shipping" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footerColumns: [
    {
      heading: "Catalogue",
      links: [
        { label: "Fast workbench", href: "/" },
        { label: "Full shop view", href: "/shop" },
        { label: "Collections", href: "/collections" },
        { label: "Batch documents", href: "/documents" },
      ],
    },
    {
      heading: "Orders & Help",
      links: [
        { label: "Track order", href: "/track-order" },
        { label: "Shipping SLA", href: "/shipping" },
        { label: "Returns draft", href: "/returns" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact desk", href: "/contact" },
      ],
    },
    {
      heading: "Demo Info",
      links: [
        { label: "About Benchstock", href: "/about" },
        { label: "Journal", href: "/journal" },
        { label: "Research-use notice", href: "/research-use" },
        { label: "Privacy draft", href: "/privacy" },
        { label: "Terms draft", href: "/terms" },
      ],
    },
  ] satisfies FooterColumn[],
};
