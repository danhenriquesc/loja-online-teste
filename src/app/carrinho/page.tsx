"use client";

import Link from "next/link";
import { useState } from "react";
import { useCarrinho } from "@/components/ProvedorCarrinho";
import { produtoPorSlug } from "@/lib/catalogo";
import { formatarBRL } from "@/lib/format";
import { calcularFrete } from "@/lib/carrinho";
import { carrinhoLimites, frete } from "@/lib/marca";
import { ImagemProduto } from "@/components/ImagemProduto";
import { rastrear } from "@/lib/analytics";

export default function PaginaCarrinho() {
  const { itens, pronto, definirQuantidade, remover } = useCarrinho();
  const [cupom, setCupom] = useState("");
  const [cupomAviso, setCupomAviso] = useState<string | null>(null);
  const [idCupomAviso, setIdCupomAviso] = useState("");

  const subtotal = itens.reduce((t, i) => {
    const p = produtoPorSlug(i.slug);
    return t + (p ? p.preco * i.quantidade : 0);
  }, 0);
  const valorFrete = calcularFrete(subtotal);
  const total = subtotal + valorFrete;

  const tentarCupom = (e: React.FormEvent) => {
    e.preventDefault();
    const codigo = cupom.trim();
    rastrear("cupom_tentado", { cupom: codigo }); // sem dados pessoais
    setCupomAviso("Cupom inválido.");
    setIdCupomAviso(`aviso-cupom-${Date.now()}`);
  };

  if (!pronto) {
    return <p className="py-20 text-center text-muted">Carregando carrinho…</p>;
  }

  if (itens.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Seu carrinho está vazio.
        </h1>
        <p className="mt-2 text-muted">
          Que tal começar pelos destaques? Tem coisa fofa esperando.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block bg-foreground px-8 py-3 text-sm font-semibold text-[#eae9e5] transition-colors hover:bg-accent-hover"
        >
          Ver o catálogo
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">Seu carrinho</h1>

      <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
        {itens.map((item) => {
          const p = produtoPorSlug(item.slug);
          if (!p) return null;
          return (
            <li key={item.slug} className="flex flex-col gap-3 py-5 first:pt-2 sm:flex-row sm:items-center">
              <ImagemProduto
                slug={p.slug}
                alt={p.imagens[0]?.alt ?? p.nome}
                src={p.imagens[0]?.src}
                className="h-20 w-20 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/produto/${p.slug}`}
                  className="font-semibold text-foreground underline-offset-4 hover:underline"
                >
                  {p.nome}
                </Link>
                <p className="text-sm text-muted">{formatarBRL(p.preco)} cada</p>
              </div>
              <div className="flex items-center gap-4">
                <label htmlFor={`qtd-${p.slug}`} className="sr-only">
                  Quantidade de {p.nome}
                </label>
                <select
                  id={`qtd-${p.slug}`}
                  value={item.quantidade}
                  onChange={(e) => definirQuantidade(p.slug, Number(e.target.value))}
                  className="border border-black/20 bg-[#f4f3ef] px-3 py-2 text-sm"
                >
                  {Array.from({ length: carrinhoLimites.maximo }, (_, k) => k + 1).map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
                <p className="w-20 text-right font-semibold text-foreground">
                  {formatarBRL(p.preco * item.quantidade)}
                </p>
                <button
                  type="button"
                  onClick={() => remover(p.slug)}
                  className="p-1 text-muted hover:text-[#a5001b]"
                  aria-label={`Remover ${p.nome} do carrinho`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="resumo" className="mt-8 max-w-md">
        <form onSubmit={tentarCupom} className="mb-6 flex gap-2">
          <div className="flex-1">
            <label htmlFor="cupom" className="mb-1 block text-sm font-medium text-foreground">
              Cupom de desconto
            </label>
            <input
              id="cupom"
              value={cupom}
              onChange={(e) => setCupom(e.target.value)}
              className="w-full border border-black/20 bg-[#f4f3ef] px-3 py-2 text-sm"
              placeholder="Se tiver um cupom, é aqui"
              aria-describedby={cupomAviso ? idCupomAviso : undefined}
            />
          </div>
          <button
            type="submit"
            className="mt-auto border border-black/30 px-4 py-2 text-sm font-medium text-foreground hover:bg-[#e2e0da]"
          >
            Aplicar
          </button>
        </form>
        <div aria-live="polite">
          {cupomAviso && (
            <p id={idCupomAviso} className="mb-4 text-sm text-[#a5001b]">
              {cupomAviso}
            </p>
          )}
        </div>

        <h2 id="resumo" className="text-lg font-semibold text-foreground">
          Resumo
        </h2>
        <dl className="mt-3 space-y-1 text-sm text-muted">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="font-medium text-foreground">{formatarBRL(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Frete ({frete.prazo})</dt>
            <dd className="font-medium text-foreground">
              {valorFrete === 0 ? "grátis" : formatarBRL(valorFrete)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-black/10 pt-2 text-base">
            <dt className="font-semibold text-foreground">Total</dt>
            <dd className="font-semibold text-foreground">{formatarBRL(total)}</dd>
          </div>
        </dl>
        <Link
          href="/checkout"
          onClick={() => rastrear("iniciar_checkout", { valor_total: total })}
          className="mt-6 block bg-foreground px-8 py-3 text-center text-sm font-semibold text-[#eae9e5] transition-colors hover:bg-accent-hover"
        >
          Finalizar compra
        </Link>
      </section>
    </div>
  );
}