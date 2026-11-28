"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useRef } from "react";
import { categorias, produtosOrdenados, produtosPorCategoria, type CategoriaSlug } from "@/lib/catalogo";
import { CartaoProduto } from "@/components/CartaoProduto";

/* Filtro por categoria via query string (?categoria=...), compartilhável e
 * preservado ao voltar da página de produto (uso de useSearchParams dentro
 * de <Suspense> na page, para não bloquear o prerender da rota).
 *
 * Ao trocar de categoria: navegação client-side SEM resetar o scroll e,
 * em seguida, rolagem suave até o topo da grade de produtos — o filtro
 * fixo (sticky) permanece grudado no topo, visível.
 */

const TOPO_FILTRO = 64; // altura do header, para o sticky não cobrir o alvo

export function CatalogoComFiltro() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const refProdutos = useRef<HTMLDivElement>(null);

  const categoria = searchParams.get("categoria");
  const slugValido = categorias.find((c) => c.slug === categoria)?.slug as CategoriaSlug | undefined;
  const lista = slugValido ? produtosPorCategoria(slugValido) : produtosOrdenados();

  const irParaCategoria = useCallback(
    (href: string) => {
      // navega sem resetar o scroll…
      router.push(href, { scroll: false });
      // …e alinha a vista no topo dos produtos, logo abaixo do filtro fixo
      requestAnimationFrame(() => {
        refProdutos.current?.scrollIntoView({ block: "start" });
        window.scrollBy(0, -TOPO_FILTRO);
      });
    },
    [router],
  );

  const classeFiltro = (ativo: boolean) =>
    `text-sm ${
      ativo
        ? "font-semibold text-foreground underline underline-offset-4"
        : "text-muted hover:text-foreground hover:underline hover:underline-offset-4"
    }`;

  return (
    <>
      <nav aria-label="Filtrar por categoria" className="sticky top-[64px] z-30 -mx-4 mb-10 bg-background/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          <li>
            <Link
              href="/"
              aria-current={!slugValido ? "true" : undefined}
              className={classeFiltro(!slugValido)}
              onClick={(e) => {
                e.preventDefault();
                irParaCategoria("/");
              }}
            >
              Tudo
            </Link>
          </li>
          {categorias.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/?categoria=${c.slug}`}
                aria-current={slugValido === c.slug ? "true" : undefined}
                className={classeFiltro(slugValido === c.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  irParaCategoria(`/?categoria=${c.slug}`);
                }}
              >
                {c.nome}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={refProdutos} aria-live="polite">
        {lista.length === 0 ? (
          <p className="py-12 text-center text-muted">
            Ainda não temos produtos nessa categoria — volte logo, tem coisa chegando.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((p) => (
              <li key={p.slug}>
                <CartaoProduto produto={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}