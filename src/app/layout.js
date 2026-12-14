import { Space_Grotesk, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import JsonLd, {
  buildLocalBusinessSchema,
  buildOrganizationSchema,
} from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Security Services in Bangalore | Kingsmen",
    template: "%s | Kingsmen Security Bangalore",
  },
  description:
    "Professional Security & Facility Management Services in Bangalore. Kingsmen provides PSARA-compliant security guards, housekeeping, CCTV surveillance, and integrated facility management.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.shortName,
    title: "Security Services in Bangalore | Kingsmen",
    description:
      "Professional Security & Facility Management Services in Bangalore. PSARA-compliant security guards, facility management, CCTV, and manpower deployment.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kingsmen Security & Facility Management Services in Bangalore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Services in Bangalore | Kingsmen",
    description:
      "Professional Security & Facility Management Services in Bangalore.",
    images: ["/opengraph-image"],
  },
  ...(siteConfig.gscVerification
    ? { verification: { google: siteConfig.gscVerification } }
    : {}),
};

export default function RootLayout({ children }) {
  const gaId = siteConfig.gaMeasurementId;

  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable}`}>
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildLocalBusinessSchema()} />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}

        <SmoothScrollProvider>
          <div className="bgBlobTopRight"></div>
          <div className="bgBlobBottomLeft"></div>
          <Preloader />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
