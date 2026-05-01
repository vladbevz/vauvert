import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Le 438 — Restaurant à Vauvert",
  description:
    "Le 438, restaurant à Vauvert. Burgers, pâtes, pokébowls et plats du jour cuisinés avec des produits frais. Menu du jour à 10€. Ouvert du lundi au vendredi de 11h à 15h.",
  keywords: ["restaurant", "vauvert", "le 438", "burger", "pâtes", "pokébowl", "déjeuner"],
  openGraph: {
    title: "Le 438 — Restaurant à Vauvert",
    description: "Cuisine généreuse, produits frais, ambiance chaleureuse. Menu du jour à 10€.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
