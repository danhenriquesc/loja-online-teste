"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initAnalytics } from "@/lib/analytics";

/** Monta o analytics uma vez, no cliente (só em produção). */
export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const caminho = usePathname();
  useEffect(() => {
    initAnalytics();
  }, []);
  useEffect(() => {
    // página vista (funil: visita)
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "page_view", { page_path: caminho });
    }
  }, [caminho]);
  return <>{children}</>;
}