import React from "react"
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";

import "./globals.css";

const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const _montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Xpert Trips | Luxury Travel Designed for You",
  description:
    "Premium, personalized travel experiences to India and worldwide. White-glove concierge service for discerning US travelers. Plan your dream journey today.",
  keywords:
    "luxury travel, India travel, custom itinerary, travel concierge, US travelers, premium vacations",
};

export const viewport: Viewport = {
  themeColor: "#0F1D32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${_cormorant.variable} ${_montserrat.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
