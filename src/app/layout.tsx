import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WePet — Cuidado que acompanha",
  description: "Cartão digital de saúde e vacinação para o seu pet.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
