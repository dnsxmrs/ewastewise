import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import ConsentBanner from "@/components/ConsentBanner";
// import DevelopmentNotice from "@/components/DevelopmentNotice";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});
const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});
const spaceMono = Space_Mono({
  variable: "--font-tech",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const DESCRIPTION =
  "Learn how to dispose of e-waste responsibly in the Philippines. Find DENR-EMB accredited drop-off points, calculate your environmental impact, and take the e-waste pledge.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "E-WasteWise | E-Waste Recycling Guide and Drop-Off Locator (Philippines)",
    template: "%s | E-WasteWise",
  },
  description: DESCRIPTION,
  keywords: [
    "e-waste",
    "e-waste Philippines",
    "electronic waste recycling",
    "e-waste drop-off Metro Manila",
    "DENR-EMB accredited recyclers",
    "how to dispose old phones and laptops",
    "ewastewise",
    "e-wastewise",
  ],
  applicationName: "E-WasteWise",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Public token from Search Console (HTML tag method). Keep it so the property stays verified.
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "qA2IY2_tl-OPqrXz_Zhfelo8kH0cN9oyTNz-2GHWzUk",
  },
  openGraph: {
    title: "E-WasteWise | E-Waste Recycling Guide and Drop-Off Locator",
    description: DESCRIPTION,
    url: "/",
    siteName: "E-WasteWise",
    images: [
      {
        url: "/ewastewise.png",
        width: 1200,
        height: 630,
        alt: "E-WasteWise: e-waste recycling guide and drop-off locator",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-WasteWise | E-Waste Recycling Guide and Drop-Off Locator",
    description: DESCRIPTION,
    images: ["/ewastewise.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "E-WasteWise",
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: "en-PH",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${bebasNeue.variable} ${spaceMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* <DevelopmentNotice /> */}
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
