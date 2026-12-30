# AGENTS.md — Benchstock (`03-pro-peptide`)

- Standalone Next.js `16.5.3` / React `19.3.1` / TypeScript `5.9.3` / Tailwind `4.3.5` / GSAP `3.15.1` app on port `3003`.
- Cookies: `benchstock_session`; localStorage: `benchstock_v1_*`; database: `./data/benchstock.sqlite`.
- Sold-out variants must block purchasing on both client and server and offer a working restock alert form.
- Verify with `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, and `npm.cmd run build`.
