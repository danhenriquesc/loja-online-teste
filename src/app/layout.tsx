import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { ProvedorCarrinho } from "@/components/ProvedorCarrinho";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { loja } from "@/lib/marca";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(loja.siteUrl),
  title: {
    default: "Nemu — Papelaria criativa",
    template: "%s | Nemu",
  },
  description: loja.descricao,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Nemu",
    title: "Nemu — Papelaria criativa",
    description: loja.descricao,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AnalyticsProvider>
          <ProvedorCarrinho>
            <Cabecalho />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
              {children}
            </main>
            <Rodape />
          </ProvedorCarrinho>
        </AnalyticsProvider>
      </body>
    </html>
  );
}