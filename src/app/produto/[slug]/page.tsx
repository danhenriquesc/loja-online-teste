import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  nomeCategoria,
  notaMedia,
  notaMediaFormatada,
  produtoPorSlug,
  produtos,
  urlProduto,
} from "@/lib/catalogo";
import { formatarBRL, formatarData } from "@/lib/format";
import { loja } from "@/lib/marca";
import { Estrelas } from "@/components/Estrelas";
import { ImagemProduto } from "@/components/ImagemProduto";
import { BotaoAdicionar } from "@/components/BotaoAdicionar";
import { RastrearProduto } from "@/components/RastrearProduto";

/* Página de produto — JSON-LD de Product SEM aggregateRating/review:
 * as avaliações são dados de exemplo simulados, e markup de avaliação
 * sem usuários reais viola as diretrizes do Google (e o CDC art. 37).
 */

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return produtos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const produto = produtoPorSlug(slug);
  if (!produto) return {};
  return {
    title: `${produto.nome} — ${formatarBRL(produto.preco)}`,
    description: produto.descricaoCurta,
    alternates: { canonical: `/produto/${produto.slug}` },
    openGraph: {
      type: "website",
      title: `${produto.nome} | Nemu`,
      description: produto.descricaoCurta,
      locale: "pt_BR",
    },
  };
}

export default async function PaginaProduto({ params }: Props) {
  const { slug } = await params;
  const produto = produtoPorSlug(slug);
  if (!produto) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produto.nome,
    description: produto.descricaoLonga,
    image: `${loja.siteUrl}/produto/${produto.slug}`,
    sku: produto.slug,
    brand: { "@type": "Brand", name: "Nemu" },
    offers: {
      "@type": "Offer",
      url: urlProduto(produto),
      priceCurrency: "BRL",
      price: produto.preco.toFixed(2),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Nemu" },
    },
    // Nota: aggregateRating/review omitidos de propósito — avaliações
    // simuladas não podem virar markup de avaliação (diretrizes Google/CDC).
  };

  return (
    <div>
      <script
        type="application/ld+json"
        // dados do catálogo local, sem input do usuário
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RastrearProduto slug={produto.slug} nome={produto.nome} />

      <nav aria-label="Voltar ao catálogo" className="mb-6">
        <Link
          href={`/?categoria=${produto.categoria}`}
          className="text-sm text-muted underline underline-offset-4 hover:text-foreground"
        >
          ← voltar para {nomeCategoria(produto.categoria)}
        </Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <ImagemProduto
          slug={produto.slug}
          alt={produto.imagens[0]?.alt ?? produto.nome}
          src={produto.imagens[0]?.src}
          className="mx-auto w-full max-w-xl"
          prioridade
        />

        <div>
          <p className="text-xs text-muted">
            {nomeCategoria(produto.categoria)}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
            {produto.nome}
          </h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted">
            <Estrelas nota={notaMedia(produto)} />
            <span>{notaMediaFormatada(produto)}</span>
            <span aria-hidden>·</span>
            <span>{produto.avaliacoes.length} avaliações</span>
          </div>
          <p className="mt-4 text-2xl font-semibold text-foreground">{formatarBRL(produto.preco)}</p>
          <p className="mt-4 text-muted">{produto.descricaoLonga}</p>

          <section aria-labelledby="ficha-tecnica" className="mt-6 max-w-md">
            <h2 id="ficha-tecnica" className="text-sm font-semibold text-foreground">
              Ficha técnica
            </h2>
            <dl className="mt-2 divide-y divide-black/10 text-sm">
              {produto.especificacoes.map((e) => (
                <div key={e.rotulo} className="flex justify-between gap-4 py-1.5">
                  <dt className="text-muted">{e.rotulo}</dt>
                  <dd className="text-right font-medium text-foreground">{e.valor}</dd>
                </div>
              ))}
            </dl>
          </section>

          <BotaoAdicionar produto={produto} />

          <p className="mt-4 text-sm text-muted">
            Frete a partir de {formatarBRL(10)}, grátis acima de {formatarBRL(99)}.
            Entrega em 1 a 3 dias úteis.
          </p>
        </div>
      </div>

      <section aria-labelledby="avaliacoes" className="mt-14">
        <h2 id="avaliacoes" className="text-xl font-semibold text-foreground">
          Avaliações
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {produto.avaliacoes.map((a, i) => (
            <li key={i} className="border border-black/10 bg-[#f4f3ef] p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium text-foreground">{a.autor}</p>
                <Estrelas nota={a.nota} tamanho="text-sm" />
              </div>
              <p className="mt-2 text-sm text-muted">{a.texto}</p>
              <p className="mt-2 text-xs text-muted">{formatarData(a.data)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}