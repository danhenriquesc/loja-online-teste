import Link from "next/link";
import { loja } from "@/lib/marca";
import { CanalLink } from "./CanalLink";

export function Rodape() {
  return (
    <footer className="mt-16 border-t border-black/10">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8">
        {/* Referência: "big type in footer" — tipografia grande no rodapé */}
        <p className="max-w-3xl text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
          Feito com papel, tinta e carinho no Brasil.
        </p>
        <div className="mt-8 grid gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Páginas" className="flex flex-col gap-2 text-muted">
            <Link href="/sobre" className="underline underline-offset-4 hover:text-foreground">Sobre e contato</Link>
            <Link href="/faq" className="underline underline-offset-4 hover:text-foreground">Perguntas frequentes</Link>
            <Link href="/politicas/privacidade" className="underline underline-offset-4 hover:text-foreground">Política de privacidade</Link>
            <Link href="/politicas/trocas" className="underline underline-offset-4 hover:text-foreground">Trocas e devoluções</Link>
            <Link href="/politicas/frete" className="underline underline-offset-4 hover:text-foreground">Frete e entrega</Link>
          </nav>
          <div className="flex flex-col gap-2 text-muted">
            <p className="font-medium text-foreground">Fale com a gente</p>
            <CanalLink canal="instagram" className="underline underline-offset-4 hover:text-foreground" />
            <CanalLink canal="whatsapp" className="underline underline-offset-4 hover:text-foreground" />
          </div>
          <div className="text-xs leading-relaxed text-muted">
            <p>CNPJ {loja.cnpj}</p>
            <p>{loja.razaoSocial}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}