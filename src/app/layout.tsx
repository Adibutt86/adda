import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteScripts from "@/components/SiteScripts";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  icons: { icon: "data:," },
};

export const viewport: Viewport = { themeColor: "#151820" };

// Runs before first paint, exactly as in the approved static pages.
// The .cine part is homepage only: without it (reduced motion, ?motion=off,
// or the animation script not ready in time) the static layout is shown.
const beforePaint = `
document.documentElement.classList.replace('no-js', 'js');
if (location.pathname === '/' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]motion=off(?:&|$)/.test(location.search)) {
  document.documentElement.classList.add('cine');
  setTimeout(function () { if (!window.__hcReady) document.documentElement.classList.remove('cine'); }, 3000);
}`;

const bodyClass = `if (location.pathname === '/build/start/') document.body.classList.add('page-flow');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline scripts and the site scripts change these classes outside React
    <html lang="en-IE" className="no-js" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <link rel="preload" href="/assets/fonts/manrope-latin-var.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: bodyClass }} />
        <Header />
        {children}
        <Footer />
        <SiteScripts />
      </body>
    </html>
  );
}
