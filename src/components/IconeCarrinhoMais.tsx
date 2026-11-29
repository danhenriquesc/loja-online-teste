/** Ícone carrinho com "+" — padrão de "adicionar ao carrinho" em lojas
 * de e-commerce (Amazon, Mercado Livre, Shopee etc). */
export function IconeCarrinhoMais({ tamanho = 18 }: { tamanho?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* corpo do carrinho */}
      <path d="M2.5 3.5h2.2l2.4 12.3a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.77L19.5 7.5H5.5" />
      <circle cx="9.5" cy="20" r="1.6" />
      <circle cx="17" cy="20" r="1.6" />
      {/* "+" indicando adicionar */}
      <path d="M18.5 2v4M16.5 4h4" />
    </svg>
  );
}