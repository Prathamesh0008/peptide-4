# Benchstock — Standalone Fast Inventory Catalogue (Port 3003)

Independent Next.js App Router storefront designed for rapid search-led SKU lookup, compact list / image grid toggling, inline multi-variant adds, and restock requests.

## Commands (Windows PowerShell)

```powershell
npm.cmd ci
npm.cmd run setup
npm.cmd run create-admin
npm.cmd run dev        # http://127.0.0.1:3003
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd start      # http://127.0.0.1:3003
```

## Editing Guide

- Brand, nav, footer, gate & shipping/discount rules: `src/config/site.ts`
- Theme tokens (`cobalt`, `amber`, `charcoal`, `surface`): `src/app/globals.css`, fonts (`IBM Plex Sans`, `IBM Plex Mono`) in `src/app/layout.tsx`
- Workbench (grid/list toggle, GSAP reorder reveal, row flash, Quick View focus restore): `src/features/catalogue/InventoryWorkbench.tsx`
- Seed SKUs & stock states: `src/server/seed-data.ts`; live edits in `/admin` (`data/benchstock.sqlite`)
- Generated SKU tile art: `scripts/generate-assets.ts`
