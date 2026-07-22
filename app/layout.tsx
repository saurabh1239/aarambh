import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aarambh Realty | Pune Real Estate Advisory",
    template: "%s | Aarambh Realty"
  },
  description:
    "Premium residential and commercial real estate advisory in Pune for buyers, sellers, tenants, investors, and businesses.",
  keywords: [
    "Aarambh Realty",
    "Pune real estate",
    "Kharadi properties",
    "Baner shops",
    "Viman Nagar office lease",
    "commercial property Pune"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
