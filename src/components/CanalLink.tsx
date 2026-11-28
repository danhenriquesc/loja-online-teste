"use client";

import Link from "next/link";
import { rastrear } from "@/lib/analytics";
import { loja } from "@/lib/marca";

/**
 * Canais de contato (Instagram/WhatsApp). Links de validação: cada clique
 * é registrado como evento de analytics e leva a uma página do canal em
 * vez de um perfil externo. Substituir pelos links reais quando existirem.
 */
const canais = {
  instagram: {
    nome: "Instagram",
    href: loja.instagram,
    rotulo: "Instagram",
  },
  whatsapp: {
    nome: "WhatsApp",
    href: loja.whatsapp,
    rotulo: "WhatsApp",
  },
} as const;

export type Canal = keyof typeof canais;

export function CanalLink({
  canal,
  className = "",
  children,
}: {
  canal: Canal;
  className?: string;
  children?: React.ReactNode;
}) {
  const c = canais[canal];
  return (
    <Link
      href={c.href}
      onClick={() => rastrear("canal_clicado", { canal: c.nome, destino: c.href })}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      {children ?? c.rotulo}
    </Link>
  );
}