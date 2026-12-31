import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StoreProviders } from "@/components/providers/StoreProviders";
import { NoticeGate } from "@/components/ui/NoticeGate";
import { siteConfig } from "@/config/site";
import { getCurrentUser } from "@/server/auth";
import "./globals.css";

const ibmSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-ibm-sans", display: "swap" });
const ibmMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-ibm-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="en-IN" className={`${ibmSans.variable} ${ibmMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface text-charcoal antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-cobalt focus:text-white focus:px-4 focus:py-2 focus:text-base">
          Skip to inventory
        </a>
        <StoreProviders initialUser={user}>
          <SiteHeader />
          <main id="main-content" className="flex-1">{children}</main>
          <SiteFooter />
          {siteConfig.noticeGate.enabled ? <NoticeGate /> : null}
        </StoreProviders>
      </body>
    </html>
  );
}
