import type { Metadata } from "next";
import { CanalLink } from "@/components/CanalLink";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description: "Dúvidas comuns sobre a Nemu: pagamento, frete, trocas e contato.",
};

const perguntas = [
  {
    q: "Como funciona a compra?",
    a: "É simples: escolha seus itens, monte o carrinho, informe seus dados e escolha a forma de pagamento. O pedido chega em 1 a 3 dias úteis em qualquer região do Brasil.",
  },
  {
    q: "Quais serão as formas de pagamento?",
    a: "Aceitamos Pix, cartão de crédito e boleto — você escolhe a forma que preferir na hora de pagar.",
  },
  {
    q: "Quanto custa o frete?",
    a: "O frete é fixo de R$ 10 para todo o Brasil, e grátis em pedidos a partir de R$ 99. A entrega estimada é de 1 a 3 dias úteis.",
  },
  {
    q: "E se eu precisar trocar algo?",
    a: "Você pode se arrepender da compra em até 7 dias após receber, conforme o Código de Defesa do Consumidor. Defeitos são trocados — veja a política completa de trocas.",
  },
  {
    q: "Como falo com vocês?",
    a: "Pelo Instagram ou WhatsApp — os dois canais estão em preparação e já podem ser clicados no rodapé para registrar seu interesse.",
  },
];

export default function PaginaFaq() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Perguntas frequentes
      </h1>
      <dl className="mt-8 space-y-6">
        {perguntas.map((p) => (
          <div key={p.q}>
            <dt className="font-semibold text-foreground">{p.q}</dt>
            <dd className="mt-1 text-muted">{p.a}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-muted">
        Sobrou dúvida? Fala com a gente no{" "}
        <CanalLink canal="whatsapp" className="font-medium text-foreground underline underline-offset-4">
          WhatsApp
        </CanalLink>{" "}
        ou pelo{" "}
        <CanalLink canal="instagram" className="font-medium text-foreground underline underline-offset-4">
          Instagram
        </CanalLink>{" "}
        </p>
    </div>
  );
}