import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const viewport = { themeColor: "#203a32", colorScheme: "light" };

export const metadata = {
 title: { default: "Al Irfan Interiors | Interior Finishing & Furnishing", template: "%s | Al Irfan Interiors" },
 description: "Discover wallpapers, wall paneling, wall pictures, window blinds, wooden flooring and artificial grass by Al Irfan Interiors in Islamabad and Rawalpindi.",
 applicationName: "Al Irfan Interiors",
 openGraph: {
  title: "Al Irfan Interiors | Thoughtful Interior Finishing",
  description: "Interior furnishing solutions for more beautiful everyday spaces.",
  type: "website",
  locale: "en_PK"
 },
 robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
 return <html lang="en"><body><Header />{children}<Footer /><WhatsAppFloat /></body></html>;
}
