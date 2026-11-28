"use client";

/* Analytics — PostHog (API HTTP pública /e/) + Google Analytics (gtag.js),
 * sem dependências npm. Ativo SOMENTE em produção da Vercel
 * (NEXT_PUBLIC_VERCEL_ENV === "production"); desligado em dev e previews
 * para não poluir as métricas.
 *
 * PostHog Cloud US: POST https://us.i.posthog.com/e/
 *   body JSON: { api_key, event, distinct_id, properties }
 * Sem cookies/identificadores persistentes: cada evento usa um
 * distinct_id aleatório (anonimizado por evento). A política de
 * privacidade cita o PostHog como operador e o GA.
 *
 * Eventos de funil: pageview automático do GA + produto_visto,
 * adicionar_ao_carrinho, iniciar_checkout, email_capturado,
 * pagamento_escolhido, cupom_tentado, canal_clicado.
 */

const emProducao = process.env.NEXT_PUBLIC_VERCEL_ENV === "production";
export const analyticsAtivo = emProducao;

const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const GA_SRC = "https://www.googletagmanager.com/gtag/js";

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}

function idAleatorio(): string {
  return `anon-${Math.random().toString(36).slice(2, 12)}`;
}

function enviarPostHog(evento: string, propriedades: Record<string, unknown>): void {
  if (!POSTHOG_KEY) return;
  const body = {
    api_key: POSTHOG_KEY,
    event: evento,
    distinct_id: idAleatorio(),
    properties: { ...propriedades, $lib: "nemu-http" },
  };
  void fetch(`${POSTHOG_HOST}/e/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {
    /* falha de analytics nunca deve quebrar a navegação */
  });
}

function carregarGA(): void {
  if (!GA_ID) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args as unknown[]);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `${GA_SRC}?id=${GA_ID}`;
  document.head.appendChild(s);
}

/** Dispara um evento em todas as ferramentas configuradas (no-op em dev). */
export function rastrear(evento: string, propriedades: Record<string, unknown> = {}): void {
  if (!emProducao || typeof window === "undefined") return;
  if (GA_ID) window.gtag?.("event", evento, propriedades);
  enviarPostHog(evento, propriedades);
}

/**
 * Captura de e-mail para o aviso de abertura da loja (decisão do responsável:
 * sem pergunta/checkbox). Envia APENAS o e-mail, ao PostHog, como propriedade
 * do evento, para a lista de aviso de abertura. Os demais dados do checkout
 * (nome, telefone, endereço) nunca são enviados a nenhum servidor.
 * Finalidade declarada na política de privacidade (/politicas/privacidade).
 */
export function capturarEmail(email: string): void {
  if (!emProducao || typeof window === "undefined") return;
  if (POSTHOG_KEY) {
    const body = {
      api_key: POSTHOG_KEY,
      event: "email_capturado_aviso_abertura",
      distinct_id: idAleatorio(),
      properties: { email, $lib: "nemu-http" },
    };
    void fetch(`${POSTHOG_HOST}/e/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  }
}

/** Inicializa o GA (pageviews automáticos) na montagem. */
export function initAnalytics(): void {
  if (!emProducao || typeof window === "undefined") return;
  carregarGA();
}