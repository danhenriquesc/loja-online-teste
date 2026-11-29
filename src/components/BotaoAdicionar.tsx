"use client";

import { useState } from "react";
import { useCarrinho } from "./ProvedorCarrinho";
import { carrinhoLimites } from "@/lib/marca";
import type { Produto } from "@/lib/catalogo";
import { IconeCarrinhoMais } from "./IconeCarrinhoMais";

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
        className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-[#eae9e5] transition-colors hover:bg-accent-hover active:scale-[0.98] sm:mb-0.5"
      >
        <IconeCarrinhoMais tamanho={16} />
        Comprar
      </button>
    </div>
  );
}