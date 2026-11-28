import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trocas e devoluções",
  description: "Condições de troca e devolução da Nemu.",
};

export default function PoliticaTrocas() {
  return (
    <div className="mx-auto max-w-2xl text-muted">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Trocas e devoluções
      </h1>
      <h2 className="mt-8 text-lg font-semibold text-foreground">Direito de arrependimento</h2>
      <p className="mt-2">
        Você pode se arrepender da compra em até 7 dias após receber o
        produto, conforme o Código de Defesa do Consumidor (art. 49). Basta
        falar com a gente pelo nosso atendimento que resolvemos a restituição.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Produto com defeito</h2>
      <p className="mt-2">
        Se algo chegou com problema, trocamos sem custo para você. Guarde o
        produto e a embalagem e fale com a gente assim que perceber.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Estado do produto</h2>
      <p className="mt-2">
        Para devoluções por arrependimento, o produto deve estar sem sinais
        de uso e com a embalagem sempre que possível. Adesivos personalizados
        não podem ser devolvidos se já foram aplicados.
      </p>
    </div>
  );
}