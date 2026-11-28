"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCarrinho } from "@/components/ProvedorCarrinho";
import { produtoPorSlug } from "@/lib/catalogo";
import { formatarBRL } from "@/lib/format";
import { calcularFrete } from "@/lib/carrinho";
import { rastrear } from "@/lib/analytics";

/* Etapa 2: pagamento. Nada é cobrado: sem campos de cartão, sem QR/PIX,
 * sem boleto. Ao escolher uma forma, registramos o evento e mostramos o
 * aviso de que a loja está em construção. NUNCA confirmamos pedido.
 */

const formas = [
  { id: "pix", nome: "Pix", descricao: "Aprovação na hora, sem esperar." },
  { id: "cartao", nome: "Cartão de crédito", descricao: "Em até 12x, se preferir." },
  { id: "boleto", nome: "Boleto", descricao: "Compensação em até 3 dias úteis." },
] as const;

export default function PaginaPagamento() {
  const { itens, pronto } = useCarrinho();
  const [escolha, setEscolha] = useState<string | null>(null);

  useEffect(() => {
    rastrear("chegar_ao_pagamento", {});
  }, []);

  const subtotal = itens.reduce((t, i) => {
    const p = produtoPorSlug(i.slug);
    return t + (p ? p.preco * i.quantidade : 0);
  }, 0);
  const valorFrete = calcularFrete(subtotal);
  const total = subtotal + valorFrete;

  const escolher = (id: string, nome: string) => {
    setEscolha(id);
    rastrear("pagamento_escolhido", { forma: id, forma_nome: nome });
  };

  if (pronto && itens.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Seu carrinho está vazio.</h1>
        <Link href="/" className="mt-4 inline-block font-medium text-foreground underline underline-offset-4">
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">Pagamento</h1>
      <p className="mt-1 text-sm text-muted">Etapa 2 de 2</p>

      <fieldset className="mt-6">
        <legend className="text-lg font-semibold text-foreground">Como você quer pagar?</legend>
        <ul className="mt-3 space-y-3">
          {formas.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => escolher(f.id, f.nome)}
                aria-pressed={escolha === f.id}
                className={`flex w-full items-center justify-between gap-3 border p-4 text-left transition-colors ${
                  escolha === f.id
                    ? "border-foreground bg-[#e2e0da]"
                    : "border-black/20 hover:bg-[#e2e0da]"
                }`}
              >
                <span>
                  <span className="block font-semibold text-foreground">{f.nome}</span>
                  <span className="block text-sm text-muted">{f.descricao}</span>
                </span>
                <span
                  aria-hidden
                  className={`grid h-5 w-5 place-items-center rounded-full border ${
                    escolha === f.id ? "border-foreground bg-foreground" : "border-black/30"
                  }`}
                >
                  {escolha === f.id ? <span className="h-2 w-2 rounded-full bg-[#eae9e5]" /> : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      <div aria-live="polite">
        {escolha && (
          <p className="mt-6 border-l-2 border-accent bg-[#e2e0da] p-4 text-sm text-foreground">
            <strong>Pedimos só um instante:</strong> a Nemu está começando e
            a venda será liberada logo, logo. Guardamos sua escolha e você
            pode voltar e finalizar o pedido em instantes — o carrinho
            fica guardadinho no seu navegador. 🙂
          </p>
        )}
      </div>

      <section aria-labelledby="resumo-pagamento" className="mt-8 border-y border-black/10 py-5">
        <h2 id="resumo-pagamento" className="text-lg font-semibold text-foreground">
          Resumo do pedido
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {itens.map((i) => {
            const p = produtoPorSlug(i.slug);
            if (!p) return null;
            return (
              <li key={i.slug} className="flex justify-between gap-4">
                <span>
                  {i.quantidade}x {p.nome}
                </span>
                <span className="font-medium text-foreground">
                  {formatarBRL(p.preco * i.quantidade)}
                </span>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-black/10 pt-4 text-sm text-muted">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="font-medium text-foreground">{formatarBRL(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Frete (1 a 3 dias úteis)</dt>
            <dd className="font-medium text-foreground">
              {valorFrete === 0 ? "grátis" : formatarBRL(valorFrete)}
            </dd>
          </div>
          <div className="flex justify-between text-base">
            <dt className="font-semibold text-foreground">Total</dt>
            <dd className="font-semibold text-foreground">{formatarBRL(total)}</dd>
          </div>
        </dl>
      </section>

      <div className="mt-6">
        <Link
          href="/checkout"
          className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
        >
          ← voltar e revisar meus dados
        </Link>
      </div>
    </div>
  );
}