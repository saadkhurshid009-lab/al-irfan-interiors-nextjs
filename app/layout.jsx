import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, businessInfo } from "@/data/site";
import {
  absoluteUrl,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/seo";

export const viewport = {
  themeColor: "#203a32",
  colorScheme: "light",
};

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Al Irfan Interiors | Interior Furnishing in Islamabad & Rawalpindi",
    template: "%s | Al Irfan Interiors",
  },
  description:
    "Explore quality wallpapers, wall paneling, window blinds, wooden flooring, wall pictures, and artificial grass at Al Irfan Interiors, G-13/2 Islamabad near Tallal Chowk.",
  applicationName: businessInfo.name,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Al Irfan Interiors | Interior Furnishing in Islamabad & Rawalpindi",
    description:
      "Wallpapers, wall paneling, window blinds, wooden flooring, wall pictures, and artificial grass in Islamabad and Rawalpindi.",
    url: SITE_URL,
    siteName: businessInfo.name,
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: absoluteUrl(businessInfo.defaultOgImage),
        alt: "Al Irfan Interiors - Interior Furnishing in Islamabad & Rawalpindi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Irfan Interiors | Interior Furnishing in Islamabad & Rawalpindi",
    description:
      "Wallpapers, wall paneling, window blinds, wooden flooring, wall pictures, and artificial grass in Islamabad and Rawalpindi.",
    images: [absoluteUrl(businessInfo.defaultOgImage)],
  },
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
  ...(gscVerification
    ? {
        verification: {
          google: gscVerification,
        },
      }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap"
        />
      </head>
      <body>
        <JsonLd data={buildLocalBusinessSchema()} />
        <JsonLd data={buildWebsiteSchema()} />
        <JsonLd data={buildOrganizationSchema()} />
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  );
}
