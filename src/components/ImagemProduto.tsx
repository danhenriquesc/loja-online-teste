import Image from "next/image";

/**
 * Imagem de produto: preenche o tamanho da célula do grid (container
 * quadrado, recorte central via object-cover) — assim o catálogo fica
 * alinhado independentemente da proporção da foto original.
 *
 * As fotos reais ainda não existem: as atuais são provisórias de banco
 * livre (Pexels) para a loja não parecer vazia. Substituir pelos arquivos
 * reais em /public/fotos/ antes do lançamento. Sem foto, renderiza
 * placeholder NEUTRO e rotulado — nunca algo que pareça foto real.
 */
export function ImagemProduto({
  slug,
  indice = 0,
  alt,
  src,
  prioridade = false,
  className = "",
  proporcao = "1 / 1",
}: {
  slug: string;
  indice?: number;
  alt: string;
  src?: string;
  prioridade?: boolean;
  className?: string;
  /** aspect-ratio do container (padrão quadrado, tamanho da célula do grid) */
  proporcao?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#f4f3ef] ${className}`}
      style={{ aspectRatio: proporcao }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={prioridade}
          className="object-cover"
        />
      ) : (
        // Placeholder neutro com aviso — trocar pelas fotos reais.
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted"
          role="img"
          aria-label={`${alt} (foto do produto)`}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="8.5" cy="9.5" r="1.5" />
            <path d="m21 16-5-5L5 20" />
          </svg>
          <span className="text-xs font-medium uppercase tracking-wide">Foto do produto</span>
          <span className="sr-only">
            {slug} — imagem {indice + 1}: {alt}
          </span>
        </div>
      )}
    </div>
  );
}