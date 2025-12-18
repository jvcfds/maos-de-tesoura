"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-6 z-50 w-full">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="
            flex h-16 items-center justify-between
            rounded-2xl
            border border-white/10
            bg-black/50
            backdrop-blur-xl
            shadow-[0_10px_40px_rgba(0,0,0,0.5)]
          "
        >
          {/* Logo */}
          <Link
            href="/"
            className="ml-5 text-lg font-semibold tracking-tight text-white"
          >
            mãos<span className="text-primary">de</span>tesoura
          </Link>

          {/* Navegação */}
          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <Link href="#como-funciona" className="transition hover:text-white">
              Como funciona
            </Link>
            <Link href="#precos" className="transition hover:text-white">
              Preços
            </Link>
          </nav>

          {/* Ações */}
          <div className="mr-5 flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm text-zinc-300 transition hover:text-white md:block"
            >
              Entrar
            </Link>

            <Link
              href="/signup"
              className="
                rounded-full
                bg-primary px-5 py-2
                text-sm font-semibold text-black
                shadow-glow
                transition
                hover:scale-[1.05]
              "
            >
              Começar grátis
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}