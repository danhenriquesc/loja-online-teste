"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { carrinhoLimites, frete } from "./marca";

/* Carrinho persistido no localStorage do navegador, sem servidor.
 * Mini-store externo + useSyncExternalStore: o servidor (e a primeira
 * renderização de hidratação) enxerga sacola vazia via getServerSnapshot,
 * e o valor real é lido depois — sem divergência SSR x cliente.
 */

export interface ItemCarrinho {
  slug: string;
  quantidade: number; // 1..50
}

const CHAVE = "nemu:carrinho";
const LIMITE = carrinhoLimites.maximo;

/* ----------------------------- mini-store ----------------------------- */

const ouvintes = new Set<() => void>();

function notificar() {
  for (const f of ouvintes) f();
}

function assinar(cb: () => void) {
  ouvintes.add(cb);
  return () => {
    ouvintes.delete(cb);
  };
}

const lerBruto = (): string | null => window.localStorage.getItem(CHAVE);
const lerServidor = (): null => null;

export function lerCarrinho(): ItemCarrinho[] {
  if (typeof window === "undefined") return [];
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return [];
    const lista = JSON.parse(bruto) as ItemCarrinho[];
    if (!Array.isArray(lista)) return [];
    return lista
      .filter((i) => typeof i?.slug === "string")
      .map((i) => ({
        slug: i.slug,
        quantidade: Math.min(LIMITE, Math.max(carrinhoLimites.minimo, Math.floor(i.quantidade) || 1)),
      }));
  } catch {
    return [];
  }
}

function escreverCarrinho(itens: ItemCarrinho[]) {
  window.localStorage.setItem(CHAVE, JSON.stringify(itens));
  notificar(); // storage não dispara na própria aba
}

/* -------------------------------- hook -------------------------------- */

export function useSacola() {
  const bruto = useSyncExternalStore(assinar, lerBruto, lerServidor);
  const itens = useMemo(() => {
    if (bruto === null) return []; // servidor/hidratação
    try {
      const lista = JSON.parse(bruto) as ItemCarrinho[];
      if (!Array.isArray(lista)) return [];
      return lista
        .filter((i) => typeof i?.slug === "string")
        .map((i) => ({
          slug: i.slug,
          quantidade: Math.min(LIMITE, Math.max(carrinhoLimites.minimo, Math.floor(i.quantidade) || 1)),
        }));
    } catch {
      return [];
    }
  }, [bruto]);

  const adicionar = useCallback((slug: string, quantidade = 1) => {
    const atuais = lerCarrinho();
    const existente = atuais.find((i) => i.slug === slug);
    let novos: ItemCarrinho[];
    if (existente) {
      novos = atuais.map((i) =>
        i.slug === slug
          ? { ...i, quantidade: Math.min(LIMITE, i.quantidade + quantidade) }
          : i,
      );
    } else {
      novos = [...atuais, { slug, quantidade: Math.min(LIMITE, quantidade) }];
    }
    escreverCarrinho(novos);
  }, []);

  const definirQuantidade = useCallback((slug: string, quantidade: number) => {
    const q = Math.min(LIMITE, Math.max(carrinhoLimites.minimo, Math.floor(quantidade)));
    escreverCarrinho(lerCarrinho().map((i) => (i.slug === slug ? { ...i, quantidade: q } : i)));
  }, []);

  const remover = useCallback((slug: string) => {
    escreverCarrinho(lerCarrinho().filter((i) => i.slug !== slug));
  }, []);

  const limpar = useCallback(() => escreverCarrinho([]), []);

  return { itens, pronto: true, adicionar, definirQuantidade, remover, limpar };
}

export function quantidadeTotal(itens: ItemCarrinho[]): number {
  return itens.reduce((t, i) => t + i.quantidade, 0);
}

/** Frete simulado: R$ 10 fixo, grátis a partir de R$ 99. Brasil todo. */
export function calcularFrete(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= frete.gratisAPartirDe ? 0 : frete.valor;
}

export function ehFreteGratis(subtotal: number): boolean {
  return calcularFrete(subtotal) === 0;
}