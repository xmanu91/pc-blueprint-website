import type { Metadata } from "next";
import { layoutStyles } from "@/app/styles/layout.css"
import { jetBrainsMono, clashDisplay } from "@/app/styles/fonts.css";
import "./globals.css";
import { css } from "../../styled-system/css";


export const metadata: Metadata = {
  title: "Montage PC sur Mesure & Configuration Gaming | PC Blueprint",
  description: "Besoin d'un PC unique ? PC Blueprint assemble votre ordinateur sur mesure : composants premium, montage expert et performances garanties. Demandez votre devis gratuit.",
  openGraph: {
    title: 'PC Blueprint - Expert en Montage PC sur Mesure',
    description: 'Conception et assemblage de PC Gaming et Workstation haute performance.',
    url: 'https://www.pcblueprint.fr',
    siteName: 'PC Blueprint',
    locale: 'fr_FR',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.pcblueprint.fr',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "PC Blueprint",
  "image": "https://www.pcblueprint.fr/logo.svg", // Lien vers votre logo
  "url": "https://www.pcblueprint.fr",
  "telephone": "+33645264409", 
  "description": "Montage de PC sur mesure, gaming et professionnel.",
  "address": {
    "@type": "78960",
    "addressLocality": "Voisins-le-Bretonneux", // Optionnel : pour le référencement local
    "addressCountry": "FR"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={css({
      scrollBehavior: "smooth",
    })}>
      <body className={`${jetBrainsMono.variable} ${clashDisplay.variable} ${layoutStyles}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
