"use client";

import Link from "next/link";
import { useCarrinho } from "./ProvedorCarrinho";

export function Cabecalho() {
  const { totalUnidades, abrirDrawer, pronto } = useCarrinho();
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          {/* Logo provisório em texto — substituir pelo logo real quando chegar */}
          nemu
        </Link>
        <button
          type="button"
          onClick={abrirDrawer}
          className="flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
          aria-label={pronto ? `Abrir carrinho com ${totalUnidades} itens` : "Abrir carrinho"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M3 4h2l2.4 12.3a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.77L20 8H6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1.6" />
            <circle cx="17.5" cy="20" r="1.6" />
          </svg>
          Carrinho ({pronto ? totalUnidades : 0})
        </button>
      </div>
    </header>
  );
}