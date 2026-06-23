import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "João Santos | Portfólio de Desenvolvedor",
  description:
    "Portfólio profissional de João Santos, estudante de ADS com foco em Python, automação, back-end, IA generativa e projetos práticos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
