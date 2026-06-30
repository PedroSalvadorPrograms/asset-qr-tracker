import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Inventario de Equipamentos com QR",
  description: "Rastreamento simples de ativos com etiqueta QR, localizacao, proxima manutencao e status operacional.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
