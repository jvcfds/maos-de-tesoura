import "./globals.css";
import { Header } from "@/components/header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="text-zinc-100 antialiased bg-transparent">
        <Header />

        {/* Espaço para compensar header fixo */}
        <main>
  {children}
</main>
      </body>
    </html>
  );
}