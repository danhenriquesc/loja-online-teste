"use client";

import { formatarNota } from "@/lib/format";

/** Nota em estrelas (0 a 5), acessível, com texto para leitores de tela. */
export function Estrelas({
  nota,
  tamanho = "text-base",
}: {
  nota: number;
  tamanho?: string;
}) {
  const cheia = Math.round(nota);
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${tamanho}`}
      role="img"
      aria-label={`Nota ${formatarNota(nota)} de 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden className={i <= cheia ? "text-[#b9852f]" : "text-black/25"}>
          ★
        </span>
      ))}
    </span>
  );
}