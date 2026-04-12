import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Secretaria de Agropecuária - Viçosa MG",
  description: "Portal de apoio ao produtor rural de Viçosa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="bg-agro-green-dark text-white shadow-md">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 relative overflow-hidden rounded-full border-2 border-agro-green-light bg-white flex items-center justify-center">
                <img
                  src="/Brasao_vicosa.jpg"
                  alt="Logo Prefeitura de Viçosa"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-tight">Secretaria de Agropecuária</h1>
                <p className="text-xs text-agro-green-light">Prefeitura Municipal de Viçosa - MG</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
              <Link href="/" className="hover:text-agro-yellow transition-colors">Início</Link>
              <Link href="/commodities" className="hover:text-agro-yellow transition-colors">Cotações</Link>
              <Link href="/reportar" className="hover:text-agro-yellow transition-colors">Reportar Problemas</Link>
              <Link href="/agendar" className="hover:text-agro-yellow transition-colors">Agendar Visita</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-agro-earth text-white py-8 px-4 text-center">
          <p className="text-sm">© {new Date().getFullYear()} Prefeitura Municipal de Viçosa - Secretaria de Agropecuária</p>
          <p className="text-xs mt-2 text-white/70">Apoiando quem produz, fortalecendo nossa terra.</p>
        </footer>
      </body>
    </html>
  );
}
