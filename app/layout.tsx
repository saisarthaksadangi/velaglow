import "@fontsource/cormorant-garamond/latin-300.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource-variable/jost/index.css";
import "./globals.css";
import "@/styles/shared.css";
import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/lib/cart";
import { WishlistProvider } from "@/lib/wishlist";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Toast from "@/components/Toast";
import { wa } from "@/data/config";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "VELA GLOW — Light of Love", template: "%s — VELA GLOW" },
  description: "VELA GLOW — scented candles and thoughtful gifting. Explore the Scent Archive and find a fragrance that feels like you. Light of love.",
  openGraph: { type: "website", siteName: "VELA GLOW", title: "VELA GLOW — Light of Love", description: "Scented candles and thoughtful gifting.", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "VELA GLOW — light of love" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#F3EEE3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            <a href="#main" className="skip">Skip to content</a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <CartDrawer />
            <Toast />
            <aside aria-label="Chat">
              <a className="wa" href={wa("Hi VELA GLOW!")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                  <path d="M16.02 3C8.84 3 3 8.72 3 15.77c0 2.28.63 4.5 1.82 6.43L3.2 29l7.02-1.82c1.86 1 3.96 1.53 6.1 1.53 7.18 0 13.02-5.72 13.02-12.77C29.34 8.72 23.2 3 16.02 3Zm0 23.45c-1.93 0-3.82-.51-5.48-1.47l-.39-.23-4.16 1.08 1.11-4.05-.25-.42a10.17 10.17 0 0 1-1.55-5.39c0-5.72 4.82-10.38 10.72-10.38 5.91 0 10.72 4.66 10.72 10.38 0 5.72-4.81 10.48-10.72 10.48Zm5.88-7.86c-.32-.16-1.9-.92-2.19-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.36-.49-2.59-1.58-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.15-.15.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.68-.97-2.3-.26-.6-.52-.52-.71-.53h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.06-1.1 2.59 0 1.53 1.13 3.01 1.29 3.22.16.21 2.23 3.55 5.54 4.98.77.32 1.38.51 1.85.65.78.24 1.49.21 2.05.13.62-.09 1.9-.77 2.17-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" fill="currentColor" />
                </svg>
              </a>
            </aside>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
