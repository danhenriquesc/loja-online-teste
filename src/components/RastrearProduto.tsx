"use client";

import { useEffect } from "react";
import { rastrear } from "@/lib/analytics";

/** Dispara o evento de funil "produto_visto" na página de produto. */
export function RastrearProduto({ slug, nome }: { slug: string; nome: string }) {
  useEffect(() => {
    rastrear("produto_visto", { produto: slug, nome_produto: nome });
  }, [slug, nome]);
  return null;
}