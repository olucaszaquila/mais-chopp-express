import type { MetadataRoute } from "next";
import { brands, cities } from "@/lib/content";
import { absoluteUrl, CONTENT_UPDATED_AT } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED_AT;
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/produtos", 0.9, "weekly"),
    page("/pedidos", 0.9),
    page("/chopp-para-bares-e-restaurantes", 0.9),
    page("/chopp-para-eventos", 0.9),
    page("/chopp", 0.8),
    ...brands.map((b) => page(`/chopp/${b.slug}`, 0.8)),
    page("/entrega-de-chopp", 0.8),
    ...cities.map((c) => page(`/entrega-de-chopp/${c.slug}`, 0.7)),
    page("/perguntas-frequentes", 0.6),
    page("/contato", 0.6),
    page("/sobre", 0.5, "yearly"),
  ];
}
