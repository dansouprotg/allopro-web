import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Allo Rapido — Find Trusted Professionals Near You",
  description:
    "Book verified plumbers, electricians, mechanics, cleaners, and skilled local professionals in seconds with QR-verified job tracking.",
  metadataBase: new URL("https://allo-rapido.com"),
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Allo Rapido — Trusted Local Professionals",
    description:
      "Connect instantly with vetted artisans and service providers near you.",
    url: "https://allo-rapido.com",
    siteName: "Allo Rapido",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plusJakarta.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
