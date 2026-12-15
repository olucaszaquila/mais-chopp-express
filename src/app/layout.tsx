import type { Metadata, Viewport } from "next";
import { Inter, Lilita_One } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppFloat } from "@/components/ui";
import { localBusinessSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const lilita = Lilita_One({ subsets: ["latin"], weight: "400", variable: "--font-lilita", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mais Chopp Express | Distribuidora de Chopp em Itanhaém e Baixada Santista",
    template: "%s | Mais Chopp Express",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "distribuidora de chopp",
    "chopp Itanhaém",
    "distribuidora de chopp Itanhaém",
    "chopp Baixada Santista",
    "chopp litoral sul",
    "chopp Brahma",
    "chopp Heineken",
    "chopp Pabst",
    "chopp para festa",
    "chopp para bares",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "food & drink",
  formatDetection: { telephone: true },
  // canonical e og:url são definidos por página (pageMetadata) para não herdar "/" em todas.
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: "Mais Chopp Express | Chopp gelado com preço de fábrica",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mais Chopp Express | Chopp gelado com preço de fábrica",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // TODO: após cadastrar no Google Search Console / Bing Webmaster, coloque os códigos aqui.
  // verification: { google: "...", other: { "msvalidate.01": "..." } },
};

export const viewport: Viewport = {
  themeColor: "#130911",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${lilita.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-full bg-brand px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o conteúdo
        </a>
        <JsonLd data={[localBusinessSchema(), websiteSchema()]} />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
