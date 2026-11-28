import type { MetadataRoute } from "next";
import { loja } from "@/lib/marca";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${loja.siteUrl}/sitemap.xml`,
  };
}