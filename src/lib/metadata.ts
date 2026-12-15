import type { Metadata } from "next";
import { site } from "./site";

/** Imagem gerada por src/app/opengraph-image.tsx; páginas filhas perdem a herança ao definir openGraph. */
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Mais Chopp Express — Distribuidora de chopp em Itanhaém e Baixada Santista",
};

/**
 * Metadata padrão de cada página: title, description, canonical e Open Graph.
 * Open Graph em páginas filhas substitui (não mescla) o do layout, por isso
 * repetimos siteName/locale/type aqui.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** true = não aplica o sufixo "| Mais Chopp Express" */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}
