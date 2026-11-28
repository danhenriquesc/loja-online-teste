"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { quantidadeTotal, useSacola, type ItemCarrinho } from "@/lib/carrinho";
import { rastrear } from "@/lib/analytics";
import { formatarBRL } from "@/lib/format";
import { produtoPorSlug } from "@/lib/catalogo";
import { ImagemProduto } from "./ImagemProduto";
import { carrinhoLimites, frete } from "@/lib/marca";

/* Contexto que une carrinho (localStorage) + estado do mini-carrinho
 * (drawer lateral que abre ao adicionar um item).
 */

interface ContextoCarrinho {
  itens: ItemCarrinho[];
  pronto: boolean;
  drawerAberto: boolean;
  adicionar: (slug: string, quantidade?: number) => void;
  definirQuantidade: (slug: string, quantidade: number) => void;
  remover: (slug: string) => void;
  limpar: () => void;
  abrirDrawer: () => void;
  fecharDrawer: () => void;
  totalUnidades: number;
}

const Contexto = createContext<ContextoCarrinho | null>(null);

export function ProvedorCarrinho({ children }: { children: React.ReactNode }) {
  const { itens, pronto, adicionar, definirQuantidade, remover, limpar } = useSacola();
  const [drawerAberto, setDrawerAberto] = useState(false);
  const ultimaAdicao = useRef(0);

  const adicionarERastrear = useCallback(
    (slug: string, quantidade = 1) => {
      const produto = produtoPorSlug(slug);
      adicionar(slug, quantidade);
      rastrear("adicionar_ao_carrinho", {
        produto: slug,
        nome_produto: produto?.nome ?? slug,
        quantidade,
      });
      // evita abrir o drawer em rajada quando o mesmo produto é adicionado rápido
      if (Date.now() - ultimaAdicao.current > 200) {
        ultimaAdicao.current = Date.now();
        setDrawerAberto(true);
      }
    },
    [adicionar],
  );

  const fechar = useCallback(() => setDrawerAberto(false), []);

  const valor = useMemo<ContextoCarrinho>(
    () => ({
      itens,
      pronto,
      drawerAberto,
      adicionar: adicionarERastrear,
      definirQuantidade,
      remover,
      limpar,
      abrirDrawer: () => setDrawerAberto(true),
      fecharDrawer: fechar,
      totalUnidades: quantidadeTotal(itens),
    }),
    [itens, pronto, drawerAberto, adicionarERastrear, definirQuantidade, remover, limpar, fechar],
  );

  return (
    <Contexto.Provider value={valor}>
      {children}
      <MiniCarrinho />
    </Contexto.Provider>
  );
}

export function useCarrinho(): ContextoCarrinho {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useCarrinho deve ser usado dentro de <ProvedorCarrinho>");
  return ctx;
}

/* ----------------------------- Drawer ----------------------------- */

function MiniCarrinho() {
  const { itens, drawerAberto, fecharDrawer, definirQuantidade, remover } = useCarrinho();
  const refTitulo = useRef<HTMLHeadingElement>(null);
  const refFundo = useRef<HTMLDivElement>(null);

  // Foco no título ao abrir; fecha com Esc.
  useEffect(() => {
    if (!drawerAberto) return;
    refTitulo.current?.focus();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fecharDrawer();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [drawerAberto, fecharDrawer]);

  const subtotal = itens.reduce((t, i) => {
    const p = produtoPorSlug(i.slug);
    return t + (p ? p.preco * i.quantidade : 0);
  }, 0);
  const valorFrete = subtotal >= frete.gratisAPartirDe ? 0 : frete.valor;
  const faltam = frete.gratisAPartirDe - subtotal;

  if (!drawerAberto) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        ref={refFundo}
        className="absolute inset-0 bg-black/40"
        onClick={fecharDrawer}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mini-carrinho-titulo"
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-[#f4f3ef]"
      >
        <div className="flex items-center justify-between p-4">
          <h2
            id="mini-carrinho-titulo"
            ref={refTitulo}
            tabIndex={-1}
            className="text-lg font-semibold text-foreground"
          >
            Adicionado ao carrinho
          </h2>
          <button
            type="button"
            onClick={fecharDrawer}
            className="p-2 text-muted hover:text-foreground"
            aria-label="Fechar carrinho"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="p-6 text-center text-muted">
            Seu carrinho está vazio.
            <div className="mt-4">
              <Link
                href="/"
                onClick={fecharDrawer}
                className="font-medium text-foreground underline underline-offset-4"
              >
                Ver o catálogo
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-black/10 overflow-y-auto px-4 pb-4">
              {itens.map((item) => {
                const p = produtoPorSlug(item.slug);
                if (!p) return null;
                return (
                  <li key={item.slug} className="flex gap-3 py-3 first:pt-0">
                    <ImagemProduto
                      slug={p.slug}
                      alt={p.imagens[0]?.alt ?? p.nome}
                      src={p.imagens[0]?.src}
                      className="h-16 w-16 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/produto/${p.slug}`}
                        onClick={fecharDrawer}
                        className="line-clamp-2 text-sm font-semibold text-foreground hover:underline hover:underline-offset-4"
                      >
                        {p.nome}
                      </Link>
                      <p className="text-xs text-muted">
                        {formatarBRL(p.preco)} cada
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <label className="sr-only" htmlFor={`mini-qtd-${p.slug}`}>
                          Quantidade de {p.nome}
                        </label>
                        <select
                          id={`mini-qtd-${p.slug}`}
                          value={item.quantidade}
                          onChange={(e) => definirQuantidade(p.slug, Number(e.target.value))}
                          className="border border-black/20 bg-white px-2 py-1 text-sm"
                        >
                          {Array.from({ length: carrinhoLimites.maximo }, (_, k) => k + 1).map((q) => (
                            <option key={q} value={q}>{q}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => remover(p.slug)}
                          className="text-xs text-muted underline underline-offset-2 hover:text-foreground"
                        >
                          remover
                        </button>
                      </div>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-foreground">
                      {formatarBRL(p.preco * item.quantidade)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-black/10 p-4">
              <div className="flex justify-between text-sm text-muted">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">{formatarBRL(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Frete ({frete.prazo})</span>
                <span className="font-medium text-foreground">
                  {valorFrete === 0 ? "grátis" : formatarBRL(valorFrete)}
                </span>
              </div>
              {faltam > 0 && (
                <p className="mt-1 text-xs text-muted">
                  Falta {formatarBRL(faltam)} para frete grátis.
                </p>
              )}
              <Link
                href="/carrinho"
                onClick={() => {
                  rastrear("ver_carrinho", {});
                  fecharDrawer();
                }}
                className="mt-3 flex w-full items-center justify-center bg-foreground px-5 py-3 text-sm font-semibold text-[#eae9e5] transition-colors hover:bg-accent"
              >
                Ver carrinho e finalizar
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}