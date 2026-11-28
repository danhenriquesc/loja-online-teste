// Constantes da loja Nemu.
// ATENÇÃO: paleta e logo provisórios — substituir quando os arquivos oficiais chegarem.
export const loja = {
  nome: "Nemu",
  descricao:
    "Papelaria criativa: adesivos, cartelas, prints, marcadores, ímãs e porta-retratos de cerâmica feitos para dar vida às suas coisas.",
  cnpj: "41.626.903/0001-60",
  razaoSocial: "Dados da empresa em breve", // TODO: pedir razão social ao responsável
  // Canais provisórios (links falsos, apenas contam cliques via analytics):
  instagram: "/canais/instagram",
  whatsapp: "/canais/whatsapp",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nemu.vercel.app",
} as const;

// Frete simulado, fixo para todo o Brasil.
export const frete = {
  valor: 10, // R$ 10,00
  gratisAPartirDe: 99, // R$ 99,00
  prazo: "1 a 3 dias úteis",
} as const;

export const carrinhoLimites = { minimo: 1, maximo: 50 } as const;