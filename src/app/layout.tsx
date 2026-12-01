import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/config/business";
import { AnalyticsAndConsent } from "@/components/AnalyticsAndConsent";
import { MotionProvider } from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = BUSINESS_CONFIG.siteUrl;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1324",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Apurva Computers & Laptops (ACL) | Laptop & Computer Repair in Katraj, Pune",
    template: "%s | Apurva Computers & Laptops (ACL)",
  },
  description:
    "Trusted laptop repair, desktop & All-in-One PC servicing, chip-level motherboard solutions, laptop body fabrication, and accessories in Dattanagar, Katraj, Pune.",
  keywords: [...BUSINESS_CONFIG.seoKeywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BUSINESS_CONFIG.fullBrandName,
    title:
      "Apurva Computers & Laptops (ACL) | Expert Laptop & PC Repair in Katraj, Pune",
    description:
      "From everyday laptop repairs to advanced chip-level IC solutions in Katraj, Pune. Book a repair appointment with ACL at Tathe Complex, Dattanagar.",
    images: [
      {
        url: "/images/hero-workbench.jpg",
        width: 1200,
        height: 900,
        alt: "Precision laptop repair workbench at Apurva Computers & Laptops in Katraj, Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Apurva Computers & Laptops (ACL) | Laptop & Computer Repair in Katraj, Pune",
    description:
      "Reliable laptop repair, desktop & All-in-One PC service, chip-level solutions, and laptop accessories in Katraj, Pune.",
    images: ["/images/hero-workbench.jpg"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-sky-100 selection:text-sky-950">
        <MotionProvider>
          {children}
          <AnalyticsAndConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
