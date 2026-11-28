import { Suspense } from "react";
import { CatalogoComFiltro } from "./catalogo-cliente";
import { loja } from "@/lib/marca";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nemu — Papelaria criativa",
  description: loja.descricao,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div>
      <section className="mb-12 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
          coisas fofas para dias comuns.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted">
          Adesivos, cartelas, prints, marcadores, ímãs e porta-retratos de
          cerâmica feitos para dar asas ao que você já tem.
        </p>
      </section>

      <Suspense fallback={<p className="py-12 text-center text-muted">Carregando catálogo…</p>}>
        <CatalogoComFiltro />
      </Suspense>
    </div>
  );
}