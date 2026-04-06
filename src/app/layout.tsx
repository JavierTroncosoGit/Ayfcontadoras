import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AYFCONTADORAS | Asesoría y Auditoría Financiera en Santiago",
  description: "Somos expertas en auditoría y coaching financiero en Santiago de Chile. Ordenamos tus finanzas para que puedas escalar tu emprendimiento de segura.",
  keywords: ["contabilidad", "auditoría financiera", "coaching financiero", "santiago de chile", "contadoras", "pymes", "emprendedores"],
  metadataBase: new URL("https://ayfcontadorasanonima.cl"),
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://ayfcontadorasanonima.cl",
    title: "AYFCONTADORAS | Asesoría y Auditoría Financiera",
    description: "Expertas en auditoría y coaching financiero en Santiago de Chile. Ordenamos tus finanzas para escalar rápido.",
    siteName: "AYFCONTADORAS",
  },
  twitter: {
    card: "summary_large_image",
    title: "AYFCONTADORAS",
    description: "Expertas en auditoría financiera y contable en Santiago de Chile.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "AYFCONTADORAS",
    "url": "https://ayfcontadorasanonima.cl",
    "telephone": "+56926341222",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Santiago",
      "addressCountry": "CL"
    }
  };

  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScroll>
          {children}
          <WhatsAppButton />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
