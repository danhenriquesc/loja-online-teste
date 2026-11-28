import { CanalLink } from "@/components/CanalLink";

export const metadata = { title: "Instagram" };

export default function PaginaCanalInstagram() {
  return (
    <div className="mx-auto max-w-md py-12 text-center">
      <h1 className="text-2xl font-semibold text-foreground">Nosso Instagram está quase lá 👀</h1>
      <p className="mt-3 text-muted">
        Dê uma olhada nas novidades por aqui mesmo no site — sempre tem peça nova chegando no catálogo.
      </p>
      <p className="mt-6">
        <CanalLink canal="whatsapp" className="font-medium text-foreground underline underline-offset-4">
          Prefere bate-papo? Fala com a gente pelo WhatsApp
        </CanalLink>
      </p>
    </div>
  );
}