import type { Metadata } from "next";
import { JetBrains_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UMBRA | Handmade Acetate Sunglasses — Barberini Mineral Glass Lenses, Jura, France",
  description:
    "UMBRA acetate frames, handcrafted in a 6-person atelier in the French Jura. 8mm Mazzucchelli cellulose acetate, Barberini mineral glass lenses with 9-layer polarization and oleophobic coating. Three sizes. $220.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "UMBRA | Handmade Acetate Frames — Barberini Mineral Glass Lenses",
    description:
      "8mm Mazzucchelli cellulose acetate frames, hand-assembled in 23 steps inside a 6-person atelier in the French Jura.",
    url: "https://umbra.paris",
    siteName: "UMBRA",
    locale: "en_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UMBRA | Handmade Acetate Frames — Barberini Mineral Glass Lenses",
    description:
      "8mm Mazzucchelli acetate frames. 23 assembly steps. 6-person Jura atelier. $220.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jetbrains.variable} ${cormorant.variable}`}>
      <head>
        <link rel="canonical" href="https://umbra.paris/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://umbra.paris/#org",
              name: "UMBRA",
              alternateName: "Atelier UMBRA",
              url: "https://umbra.paris",
              email: "atelier@umbra.paris",
              description:
                "Independent 6-person atelier crafting acetate frames with Barberini mineral glass lenses in the Jura mountains, France.",
              foundingDate: "2023",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Saint-Claude",
                addressRegion: "Jura",
                addressCountry: "FR",
              },
              numberOfEmployees: { "@type": "QuantitativeValue", value: 6 },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
