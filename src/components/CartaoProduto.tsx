import Link from "next/link";
import { formatarBRL } from "@/lib/format";
import { notaMedia, notaMediaFormatada, type Produto } from "@/lib/catalogo";
import { Estrelas } from "./Estrelas";
import { ImagemProduto } from "./ImagemProduto";

/* Card flat, sem bordas/sombras/radius (referência Woset): a imagem
 * quase funde com o fundo areia e o texto vem logo abaixo, à esquerda. */
export function CartaoProduto({ produto }: { produto: Produto }) {
  return (
    <Link
      href={`/produto/${produto.slug}`}
      className="group block"
    >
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
        <p className="mt-1 font-medium text-foreground">{formatarBRL(produto.preco)}</p>
      </div>
    </Link>
  );
}