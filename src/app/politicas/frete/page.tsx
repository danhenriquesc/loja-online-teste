import type { Metadata } from "next";
import { formatarBRL } from "@/lib/format";
import { frete } from "@/lib/marca";

export const metadata: Metadata = {
  title: "Frete e entrega",
  description: "Valores e prazos de entrega praticados pela Nemu.",
};

export default function PoliticaFrete() {
  return (
    <div className="mx-auto max-w-2xl text-muted">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Frete e entrega
      </h1>
      <h2 className="mt-8 text-lg font-semibold text-foreground">Valor</h2>
      <p className="mt-2">
        O frete é fixo em {formatarBRL(frete.valor)} para todo o Brasil, e{" "}
        <strong>grátis em pedidos a partir de {formatarBRL(frete.gratisAPartirDe)}</strong>.
        O CEP é usado só para validar o formato do endereço — o valor não muda por região.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Prazo</h2>
      <p className="mt-2">
        A entrega estimada é de {frete.prazo} após a confirmação do pedido,
        para qualquer região do país.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Acompanhamento</h2>
      <p className="mt-2">
        Você recebe o código de rastreio por e-mail assim que o
        pedido é postado.
      </p>
    </div>
  );
}