import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SchemaMarkup from "@/components/SchemaMarkup";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07120D",
};

const siteUrl = "https://themellowspa.com";
const ogImage = `${siteUrl}/images/mellow-hero.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mellow Spa — Luxury Spa & Wellness in Jubilee Hills, Hyderabad",
    template: "%s | Mellow Spa Hyderabad",
  },
  description:
    "Mellow Spa in Jubilee Hills, Hyderabad — a sacred luxury wellness sanctuary offering Aromatherapy, Deep Tissue, Balinese, Swedish & Thai massages. Certified therapists, private rooms, premium oils. Book your ritual today.",
  keywords: [
    "luxury spa Jubilee Hills",
    "spa Hyderabad",
    "massage Hyderabad",
    "best spa Hyderabad",
    "body massage Jubilee Hills",
    "Swedish massage Hyderabad",
    "deep tissue massage Hyderabad",
    "aromatherapy Hyderabad",
    "Balinese massage Hyderabad",
    "Thai massage Hyderabad",
    "couple spa Hyderabad",
    "wellness center Hyderabad",
    "spa near me Jubilee Hills",
    "luxury massage Hyderabad",
    "spa Banjara Hills",
    "spa HITEC City",
    "spa Madhapur",
    "spa Gachibowli",
    "premium spa Hyderabad",
    "relaxation spa Hyderabad",
    "Mellow Spa",
  ],
  authors: [{ name: "Mellow Spa", url: siteUrl }],
  creator: "Mellow Spa",
  publisher: "Mellow Spa",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Mellow Spa Hyderabad",
    title: "Mellow Spa — Luxury Spa & Wellness in Jubilee Hills, Hyderabad",
    description:
      "Experience world-class luxury spa treatments in Jubilee Hills, Hyderabad. Aromatherapy, Deep Tissue, Balinese & Swedish massages by certified therapists. Private suites, premium oils, 5-star experience.",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Mellow Luxury Spa — Jubilee Hills, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mellow Spa — Luxury Spa in Jubilee Hills, Hyderabad",
    description:
      "Sacred luxury spa in Jubilee Hills, Hyderabad. Book aromatherapy, deep tissue, Swedish & Balinese massages. Certified therapists, private rooms.",
    images: [ogImage],
    creator: "@mellowspahyd",
  },
  verification: {
    google: "google-site-verification-placeholder",
  },
  category: "Health & Wellness",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="noise">
        <SchemaMarkup />
        {children}
      </body>
    </html>
  );
}
