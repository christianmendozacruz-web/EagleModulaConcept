import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./global.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Eagle Modular Concept | Construcción Modular de Acero en Texas",
  description: "Desarrollo de viviendas modulares de estructura de acero (Steel Framing) en Texas. Reducción del 30% en costos de construcción y doble vida útil. Inversión inmobiliaria rentable y segura.",
  keywords: [
    "construccion modular texas",
    "steel framing texas",
    "vivienda modular acero",
    "inversion inmobiliaria texas",
    "viviendas prefabricadas texas",
    "proyectos habitacionales texas",
    "construccion en acero",
    "casas modulares texas"
  ],
  authors: [{ name: "Eagle Modular Concept" }],
  robots: "index, follow",
  openGraph: {
    title: "Eagle Modular Concept | Vivienda Modular de Acero de Alta Rentabilidad en Texas",
    description: "Construcción modular en acero (Steel Framing) que duplica la vida útil y reduce costos un 30% vs tradicional. Oportunidad inmobiliaria de alto retorno.",
    type: "website",
    locale: "es_US",
    siteName: "Eagle Modular Concept",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Eagle Modular Concept",
    "image": "https://eaglemodular.com/assets/logo.png",
    "telephone": "+1-737-253-1818",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Austin",
      "addressRegion": "TX",
      "addressCountry": "US"
    },
    "description": "Eagle Modular Concept transforma la necesidad de vivienda accesible en Texas en una oportunidad de inversión altamente rentable mediante sistemas constructivos modulares en acero.",
    "priceRange": "$$$",
    "areaServed": "Texas",
    "knowsAbout": ["Construcción Modular", "Steel Framing", "Desarrollo Inmobiliario", "Vivienda Accesible"]
  };

  return (
    <html lang="es" className={`${outfit.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-brand-slate-950 text-brand-slate-100 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
