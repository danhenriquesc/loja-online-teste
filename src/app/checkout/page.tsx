"use client";

import { useSyncExternalStore, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCarrinho } from "@/components/ProvedorCarrinho";
import { produtoPorSlug } from "@/lib/catalogo";
import { formatarBRL } from "@/lib/format";
import { calcularFrete } from "@/lib/carrinho";
import { capturarEmail } from "@/lib/analytics";

/* Etapa 1 do checkout: dados da pessoa e endereço de entrega.
 * Os dados NÃO vão para servidor nenhum: ficam no sessionStorage do
 * navegador (some ao fechar a aba) para sobreviver entre as etapas.
 * Exceção: o e-mail é enviado ao PostHog para o aviso de abertura da
 * loja (finalidade declarada na política de privacidade).
 */

const CHAVE = "nemu:checkout";

export interface DadosCheckout {
  nome: string;
  email: string;
  telefone: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
}

const vazio: DadosCheckout = {
  nome: "",
  email: "",
  telefone: "",
  cep: "",
  rua: "",
  numero: "",
  complemento: "",
  bairro: "",
  cidade: "",
  estado: "",
};

function validarCep(cep: string): boolean {
  return /^\d{5}-?\d{3}$/.test(cep.trim());
}

/** Assina mudanças do sessionStorage (aba atual só lê na montagem). */
function inscreverSession(notificar: () => void) {
  window.addEventListener("storage", notificar);
  return () => window.removeEventListener("storage", notificar);
}

const lerArmazenado = () => window.sessionStorage.getItem(CHAVE);

export default function PaginaCheckout() {
  const { itens, pronto } = useCarrinho();
  const router = useRouter();
  const [erros, setErros] = useState<Record<string, string>>({});
  const [edicoes, setEdicoes] = useState<Partial<DadosCheckout>>({});

  // snapshot do sessionStorage: null no servidor, dados reais só no cliente
  const bruto = useSyncExternalStore(
    inscreverSession,
    lerArmazenado,
    () => null as string | null,
  );

  const base: DadosCheckout = (() => {
    try {
      return bruto ? { ...vazio, ...(JSON.parse(bruto) as DadosCheckout) } : vazio;
    } catch {
      return vazio;
    }
  })();
  const dados: DadosCheckout = { ...base, ...edicoes };

  const subtotal = itens.reduce((t, i) => {
    const p = produtoPorSlug(i.slug);
    return t + (p ? p.preco * i.quantidade : 0);
  }, 0);
  const valorFrete = calcularFrete(subtotal);
  const total = subtotal + valorFrete;

  const setCampo = (campo: keyof DadosCheckout) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setEdicoes((atuais) => {
      const novo = { ...atuais, [campo]: e.target.value };
      sessionStorage.setItem(CHAVE, JSON.stringify({ ...base, ...novo }));
      return novo;
    });
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const novosErros: Record<string, string> = {};
    if (!dados.nome.trim()) novosErros.nome = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim()))
      novosErros.email = "Informe um e-mail válido.";
    if (!dados.telefone.trim()) novosErros.telefone = "Informe seu telefone.";
    if (!validarCep(dados.cep)) novosErros.cep = "CEP inválido (use 00000-000).";
    if (!dados.rua.trim()) novosErros.rua = "Informe a rua.";
    if (!dados.numero.trim()) novosErros.numero = "Informe o número.";
    if (!dados.bairro.trim()) novosErros.bairro = "Informe o bairro.";
    if (!dados.cidade.trim()) novosErros.cidade = "Informe a cidade.";
    if (!dados.estado.trim()) novosErros.estado = "Informe a UF.";
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    sessionStorage.setItem(CHAVE, JSON.stringify(dados));
    // E-mail capturado (decisão do responsável): só o e-mail, só para o
    // aviso de abertura. Risco LGPD declarado na política de privacidade.
    capturarEmail(dados.email.trim());
    router.push("/pagamento");
  };

  if (pronto && itens.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Seu carrinho está vazio.</h1>
        <Link href="/" className="mt-4 inline-block font-medium text-foreground underline underline-offset-4">
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const campo = (
    id: keyof DadosCheckout,
    rotulo: string,
    obrigatorio = true,
    tipo = "text",
  ) => {
    const idErro = `erro-${id}`;
    return (
      <div>
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-foreground">
          {rotulo}
          {obrigatorio ? <span aria-hidden className="text-[#a5001b]"> *</span> : null}
        </label>
        <input
          id={id}
          type={tipo}
          value={dados[id]}
          onChange={setCampo(id)}
          aria-invalid={erros[id] ? "true" : undefined}
          aria-describedby={erros[id] ? idErro : undefined}
          className={`w-full border bg-[#f4f3ef] px-3 py-2 text-sm ${
            erros[id] ? "border-[#a5001b]" : "border-black/20"
          }`}
        />
        {erros[id] && (
          <p id={idErro} className="mt-1 text-sm text-[#a5001b]">
            {erros[id]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={enviar} noValidate className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">Seus dados</h1>
      <p className="mt-1 text-sm text-muted">
        Etapa 1 de 2 — depois disso, só falta o pagamento.
      </p>

      <fieldset className="mt-6 grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Dados de contato</legend>
        <div className="sm:col-span-2">{campo("nome", "Nome completo")}</div>
        <div>{campo("email", "E-mail", true, "email")}</div>
        <div>{campo("telefone", "Telefone", true, "tel")}</div>
      </fieldset>

      <h2 className="mt-10 text-lg font-semibold text-foreground">Endereço de entrega</h2>
      <fieldset className="mt-4 grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Endereço de entrega</legend>
        <div>{campo("cep", "CEP")}</div>
        <div />
        <div className="sm:col-span-2">{campo("rua", "Rua, avenida ou travessa")}</div>
        <div>{campo("numero", "Número")}</div>
        <div>{campo("complemento", "Complemento (opcional)", false)}</div>
        <div>{campo("bairro", "Bairro")}</div>
        <div>
          {campo("cidade", "Cidade")}
        </div>
        <div>{campo("estado", "UF")}</div>
      </fieldset>

      <section aria-labelledby="resumo-checkout" className="mt-10 border-y border-black/10 py-5">
        <h2 id="resumo-checkout" className="text-lg font-semibold text-foreground">
          Resumo do pedido
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {itens.map((i) => {
            const p = produtoPorSlug(i.slug);
            if (!p) return null;
            return (
              <li key={i.slug} className="flex justify-between gap-4">
                <span>
                  {i.quantidade}x {p.nome}
                </span>
                <span className="font-medium text-foreground">
                  {formatarBRL(p.preco * i.quantidade)}
                </span>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-black/10 pt-4 text-sm text-muted">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="font-medium text-foreground">{formatarBRL(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Frete (1 a 3 dias úteis)</dt>
            <dd className="font-medium text-foreground">
              {valorFrete === 0 ? "grátis" : formatarBRL(valorFrete)}
            </dd>
          </div>
          <div className="flex justify-between text-base">
            <dt className="font-semibold text-foreground">Total</dt>
            <dd className="font-semibold text-foreground">{formatarBRL(total)}</dd>
          </div>
        </dl>
      </section>

      <p className="mt-4 text-xs text-muted">
        Seus dados ficam só no seu navegador durante a compra. O e-mail é
        usado apenas para confirmar o pedido novidades da loja. Veja{" "}
        <Link href="/politicas/privacidade" className="underline underline-offset-2">
          saiba mais na política de privacidade
        </Link>
        .
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <Link
          href="/carrinho"
          className="border border-black/30 px-6 py-3 text-center text-sm font-medium text-foreground hover:bg-[#e2e0da]"
        >
          Voltar ao carrinho
        </Link>
        <button
          type="submit"
          className="bg-foreground px-8 py-3 text-sm font-semibold text-[#eae9e5] transition-colors hover:bg-accent-hover"
        >
          Ir para o pagamento
        </button>
      </div>
    </form>
  );
}