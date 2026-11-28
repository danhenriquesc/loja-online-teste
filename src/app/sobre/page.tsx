import type { Metadata } from "next";
import { loja } from "@/lib/marca";
import { CanalLink } from "@/components/CanalLink";

export const metadata: Metadata = {
  title: "Sobre e contato",
  
};

export default function PaginaSobre() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Prazer, Nemu 🌸
      </h1>
      <p className="mt-4 text-muted">
        A Nemu nasceu de um amor infinitamente criativo: o de transformar
        coisas do dia a dia em coisas do dia a dia mais bonitas. Fazemos
        adesivos, cartelas, prints, marcadores de página, ímãs e
        porta-retratos de cerâmica — tudo pensado para dar asas ao que
        você já tem.
      </p>
      <p className="mt-4 text-muted">
        Cada peça sai do nosso ateliê direto para a sua casa: escolha
        no catálogo, monte seu carrinho e receba em 1 a 3 dias úteis
        em qualquer cantinho do Brasil.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Fale com a gente</h2>
      <ul className="mt-3 space-y-2 text-muted">
        <li>
          <CanalLink canal="instagram" className="font-medium text-foreground underline underline-offset-4">
            Instagram
          </CanalLink>{" "}
        </li>
        <li>
          <CanalLink canal="whatsapp" className="font-medium text-foreground underline underline-offset-4">
            WhatsApp
          </CanalLink>{" "}
        </li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Quem somos</h2>
      <p className="mt-3 text-sm text-muted">
        CNPJ {loja.cnpj} · {loja.razaoSocial}
      </p>
    </div>
  );
}