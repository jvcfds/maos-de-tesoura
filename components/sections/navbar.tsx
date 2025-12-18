import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="text-xl font-extrabold tracking-tight">
            mãos<span className="text-grad">de</span>tesoura
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
          <a className="hover:text-white/90" href="#como-funciona">Como Funciona</a>
          <a className="hover:text-white/90" href="#precos">Preços</a>
        </nav>

        <div className="flex items-center gap-3">
          <a className="hidden text-sm text-zinc-300 hover:text-white md:block" href="#entrar">
            Entrar
          </a>
          <Button className="h-9 px-4 text-sm">
  Começar Grátis
</Button>
        </div>
      </div>
    </header>
  );
}