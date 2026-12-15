import type { MetadataRoute } from "next";
import { brands } from "@/lib/content";
import { publishedEvents } from "@/lib/events";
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
    page("/localizacao", 0.9),
    page("/eventos", 0.8, "weekly"),
    ...publishedEvents().map((e) => page(`/eventos/${e.slug}`, 0.6)),
    page("/calculadora-de-chopp", 0.8),
    page("/chopp", 0.8),
    ...brands.map((b) => page(`/chopp/${b.slug}`, 0.8)),
    page("/perguntas-frequentes", 0.6),
    page("/contato", 0.6),
    page("/sobre", 0.5, "yearly"),
  ];
}
