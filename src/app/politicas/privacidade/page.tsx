import type { Metadata } from "next";
import { loja } from "@/lib/marca";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a Nemu trata os seus dados pessoais.",
};

export default function PoliticaPrivacidade() {
  return (
    <div className="mx-auto max-w-2xl text-muted">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Política de privacidade
      </h1>
      <h2 className="mt-8 text-lg font-semibold text-foreground">Quem é o responsável</h2>
      <p className="mt-2">
        A Nemu é operada pelo CNPJ {loja.cnpj} ({loja.razaoSocial}), controlador
        dos dados tratados neste site.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Quais dados tratamos</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5">
        <li>
          <strong>E-mail informado no checkout:</strong> usamos exclusivamente
          para confirmar seu pedido e avisar das novidades e condições
          de compra. O e-mail é tratado pelo PostHog (ferramenta de análise
          de dados, atuando como operadora). Não enviamos spam e não
          vendemos seus dados.
        </li>
        <li>
          <strong>Dados do checkout (nome, telefone e endereço):</strong>{" "}
          ficam somente no seu navegador (armazenamento de sessão) durante a
          compra. Nunca são enviados a nenhum servidor.
        </li>
        <li>
          <strong>Dados de pagamento:</strong> nunca coletamos. Não há campos
          de cartão e nenhum dado de pagamento é armazenado.
        </li>
      </ul>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Cookies e mensuração</h2>
      <p className="mt-2">
        Usamos ferramentas de análise de público — Google Analytics (cookies
        do Google) e PostHog — para entender o interesse no catálogo (páginas
        vistas, itens adicionados à sacola, escolha de forma de pagamento).
        Cookies e identificadores dessas ferramentas podem ser atribuídos ao
        seu navegador. Não usamos os dados para criar perfis de publicidade.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Seus direitos</h2>
      <p className="mt-2">
        Nos termos da LGPD, você pode solicitar acesso, correção ou exclusão
        dos seus dados
        entrando em contato conosco pelos nossos canais oficiais.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-foreground">Compartilhamento</h2>
      <p className="mt-2">
        Os únicos destinatários dos seus dados são as ferramentas citadas
        acima (PostHog e Google Analytics). Não há outros compartilhamentos.
      </p>
    </div>
  );
}