import { CanalLink } from "@/components/CanalLink";

export const metadata = { title: "WhatsApp" };

export default function PaginaCanalWhatsapp() {
  return (
    <div className="mx-auto max-w-md py-12 text-center">
      <h1 className="text-2xl font-semibold text-foreground">WhatsApp 📱</h1>
      <p className="mt-3 text-muted">
        Nosso atendimento por WhatsApp está momentaneamente fora do ar
        para manutenção. Voltamos a responder por aqui em instantes.
      </p>
      <p className="mt-6">
        <CanalLink canal="instagram" className="font-medium text-foreground underline underline-offset-4">
          Enquanto isso, você pode nos acompanhar pelo Instagram
        </CanalLink>
      </p>
    </div>
  );
}