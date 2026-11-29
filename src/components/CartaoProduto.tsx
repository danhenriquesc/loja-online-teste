"use client";

import Link from "next/link";
import { formatarBRL } from "@/lib/format";
import { notaMedia, notaMediaFormatada, type Produto } from "@/lib/catalogo";
import { Estrelas } from "./Estrelas";
import { ImagemProduto } from "./ImagemProduto";
import { useCarrinho } from "./ProvedorCarrinho";
import { IconeCarrinhoMais } from "./IconeCarrinhoMais";

/* Card flat, sem bordas/sombras/radius (referência Woset): a imagem
 * quase funde com o fundo areia e o texto vem logo abaixo, à esquerda.
 * "Adicionar" é ação própria do card (não dentro do link do produto). */
export function CartaoProduto({ produto }: { produto: Produto }) {
  const { adicionar } = useCarrinho();

  return (
    <div className="flex h-full flex-col">
      <Link href={`/produto/${produto.slug}`} className="group block">
        <ImagemProduto
          slug={produto.slug}
          alt={produto.imagens[0]?.alt ?? produto.nome}
          src={produto.imagens[0]?.src}
          className="w-full"
          prioridade={produto.destaque && produto.ordem <= 4}
        />
        <div className="mt-3">
          <h3 className="font-semibold text-foreground group-hover:underline group-hover:underline-offset-4">
            {produto.nome}
          </h3>
          <div className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
            <Estrelas nota={notaMedia(produto)} tamanho="text-sm" />
            <span className="sr-only">({produto.avaliacoes.length} avaliações)</span>
            <span aria-hidden>·</span>
            <span>{notaMediaFormatada(produto)}</span>
            <span>({produto.avaliacoes.length})</span>
          </div>
        </div>
      </Link>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-lg font-semibold text-foreground">{formatarBRL(produto.preco)}</p>
        <button
          type="button"
          onClick={() => adicionar(produto.slug, 1)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-[#eae9e5] transition-colors hover:bg-accent-hover active:scale-[0.98]"
        >
          <IconeCarrinhoMais tamanho={14} />
          Comprar
        </button>
      </div>
    </div>
  );
}