"use client";

import { useState } from "react";
import { useCarrinho } from "./ProvedorCarrinho";
import { carrinhoLimites } from "@/lib/marca";
import type { Produto } from "@/lib/catalogo";

export function BotaoAdicionar({ produto }: { produto: Produto }) {
  const { adicionar } = useCarrinho();
  const [quantidade, setQuantidade] = useState(1);

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
      <div>
        <label htmlFor="quantidade" className="mb-1 block text-sm font-medium text-foreground">
          Quantidade
        </label>
        <select
          id="quantidade"
          value={quantidade}
          onChange={(e) => setQuantidade(Number(e.target.value))}
          className="w-24 border border-black/20 bg-[#f4f3ef] px-3 py-2.5 text-sm"
        >
          {Array.from({ length: carrinhoLimites.maximo }, (_, k) => k + 1).map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        onClick={() => adicionar(produto.slug, quantidade)}
        className="bg-foreground px-8 py-3 text-sm font-semibold text-[#eae9e5] transition-colors hover:bg-accent-hover sm:mb-0.5"
      >
        Adicionar ao carrinho
      </button>
    </div>
  );
}