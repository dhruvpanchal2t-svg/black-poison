import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Black Poison Tattoo Studio | Premium Tattoo Experience in Ahmedabad",
  description:
    "Ahmedabad's premier luxury tattoo studio. Expert tattoo artists specializing in realism, anime, minimal, geometric, portrait, and sleeve tattoos. Book your premium consultation today.",
  keywords: [
    "Best Tattoo Studio in Ahmedabad",
    "Tattoo Artist Ahmedabad",
    "Premium Tattoo Studio Ahmedabad",
    "Piercing Studio Ahmedabad",
    "Tattoo Consultation Ahmedabad",
    "Realism Tattoo Ahmedabad",
    "Anime Tattoo Ahmedabad",
    "Sleeve Tattoo Ahmedabad",
    "Black Poison Tattoo",
  ],
  openGraph: {
    title: "Black Poison Tattoo Studio | Where Art Becomes Permanent",
    description:
      "Premium tattoo studio in Ahmedabad offering world-class tattoo artistry. Realism, anime, minimal, geometric & more.",
    type: "website",
    locale: "en_IN",
    siteName: "Black Poison Tattoo Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Black Poison Tattoo Studio",
    description: "Ahmedabad's Premium Tattoo Experience",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TattooParlor",
              name: "Black Poison Tattoo Studio",
              image: "/images/studio/interior.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Ahmedabad",
                addressLocality: "Ahmedabad",
                addressRegion: "Gujarat",
                postalCode: "380001",
                addressCountry: "IN",
              },
              description:
                "Premium tattoo studio in Ahmedabad offering world-class tattoo artistry.",
              telephone: "+91-XXXXXXXXXX",
              priceRange: "₹₹₹",
              openingHours: "Mo-Sa 11:00-21:00",
              sameAs: [
                "https://www.instagram.com/blackpoisontattoo",
                "https://www.facebook.com/blackpoisontattoo",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        {children}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
