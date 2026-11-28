import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { CartProvider } from "@/app/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GOAFFPRO_STORE_KEY } from "@/lib/goaffpro";
import { SITE_NAME, SITE_URL, SITE_EMAIL, SITE_TELEGRAM, createPageMetadata } from "@/lib/site";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...createPageMetadata({
    title: SITE_NAME,
    description: "Australian peptide supplier for laboratory research. Find catalogue specifications, pack sizes, shipping details and test reports from Apex Labs Australia.",
    path: "/",
  }),
  icons: {
    icon: "/favicon.svg",
    apple: "/logos/apex_logo_transparent.png",
  },
};
export const viewport: Viewport = { themeColor: "#111b30" };

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organisation`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logos/apex_logo_transparent.png`,
  email: SITE_EMAIL,
  sameAs: [SITE_TELEGRAM],
  areaServed: { "@type": "Country", name: "Australia" },
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE_EMAIL, url: `${SITE_URL}/contact` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={inter.variable}>
      <body className="font-sans">
        <Script
          id="goaffpro-general-tracking"
          src={`https://api.goaffpro.com/loader.js?shop=${encodeURIComponent(GOAFFPRO_STORE_KEY)}`}
          strategy="afterInteractive"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
