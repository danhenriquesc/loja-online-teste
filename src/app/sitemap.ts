import type { MetadataRoute } from "next";
import { caminhosProdutos } from "@/lib/catalogo";
import { loja } from "@/lib/marca";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: loja.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...caminhosProdutos(),
    ...[
      "/carrinho",
      "/checkout",
      "/pagamento",
      "/sobre",
      "/faq",
      "/politicas/privacidade",
      "/politicas/trocas",
      "/politicas/frete",
    ].map((caminho) => ({
      url: `${loja.siteUrl}${caminho}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}